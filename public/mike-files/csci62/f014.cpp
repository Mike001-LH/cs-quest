#include "socialnetworkwindow.h"
#include "ui_socialnetworkwindow.h"

SocialNetworkWindow::SocialNetworkWindow(QWidget *parent)
    : QMainWindow(parent)
    , ui(new Ui::SocialNetworkWindow)
{
    ui->setupUi(this);

    loggedIn = false;//haven't login at first
    viewingMyProfile = true;

    //the program is just opened, no user login, so the two pointers are empty
    loggedInUser = nullptr;
    currentUser = nullptr;

    network.readUsers((char*)"users.txt");//read data from users.txt
    network.readPosts((char*)"posts.txt");//read data from posts.txt

    connect(ui->loginButton, &QPushButton::clicked,
            this, &SocialNetworkWindow::handleLogin);//when Login bottom clicked, execute handleLogin()

    connect(ui->backButton, &QPushButton::clicked,
            this, &SocialNetworkWindow::handleBackToMyProfile);//when backButton is clicked, execute handleBackToMyProfile()

    connect(ui->friendsTableWidget, &QTableWidget::cellClicked,
            this, &SocialNetworkWindow::handleFriendClicked);//when a cell in friendsTableWidget is clicked, execute handleFriendClicked(...)

    connect(ui->addFriendButton, &QPushButton::clicked,
            this, &SocialNetworkWindow::handleAddFriend);//when addFriendButton is clicked, execute handleAddFriend()

    connect(ui->addPostButton, &QPushButton::clicked,
            this, &SocialNetworkWindow::handleAddPost);//when addPostButton is clicked, execute handleAddPost()

    connect(ui->suggestionsTableWidget, &QTableWidget::cellClicked,
            this, &SocialNetworkWindow::handleSuggestionClicked);//when a cell in suggestionsTableWidget is clicked, execute handleSuggestionClicked(row, column)


    //HW8 contents
    connect(ui->searchButton, &QPushButton::clicked,
            this, &SocialNetworkWindow::handleSearch);

    connect(ui->searchResultsTableWidget, &QTableWidget::cellClicked,
            this, &SocialNetworkWindow::handleSearchResultClicked);

    display();//initialize the page display
}

SocialNetworkWindow::~SocialNetworkWindow()
{
    delete ui;
}

void SocialNetworkWindow::display()//used to refresh the page
{
    if (loggedIn == false) {
        showLoginPage();
    }
    else {
        showProfilePage();
    }
}

void SocialNetworkWindow::showLoginPage()
{
    ui->loginPromptLabel->show();
    ui->nameTextEdit->show();
    ui->loginButton->show();
    ui->errorLabel->show();

    ui->profileTitleLabel->hide();
    ui->friendsTableWidget->hide();
    ui->backButton->hide();
    ui->postsLabel->hide();
    ui->addFriendButton->hide();
    ui->postTextEdit->hide();//post
    ui->addPostButton->hide();//post

    ui->suggestionsTableWidget->hide();
    //HW8 contents
    ui->searchLineEdit->hide();
    ui->searchButton->hide();
    ui->searchResultsTableWidget->hide();
    ui->mutualFriendsLabel->hide();
    ui->mutualFriendsTitleLabel->hide();
    ui->searchTitleLabel->hide();
}

void SocialNetworkWindow::showProfilePage()
{
    ui->loginPromptLabel->hide();
    ui->nameTextEdit->hide();
    ui->loginButton->hide();
    ui->errorLabel->hide();

    ui->profileTitleLabel->show();
    ui->friendsTableWidget->show();

    ui->postsLabel->show();
    ui->postTextEdit->show();
    ui->addPostButton->show();

    //HW8 contents
    ui->searchLineEdit->show();
    ui->searchButton->show();
    ui->searchResultsTableWidget->show();
    ui->mutualFriendsLabel->show();
    ui->mutualFriendsTitleLabel->show();
    ui->searchTitleLabel->show();

    if (viewingMyProfile) {
        ui->backButton->hide();
        ui->addFriendButton->hide();
        ui->profileTitleLabel->setText("My Profile");
        ui->suggestionsTableWidget->show();
    }
    else {
        ui->backButton->show();
        ui->addFriendButton->show();

        QString title = QString::fromStdString(currentUser->getName()) + "'s Profile";
        ui->profileTitleLabel->setText(title);
        ui->suggestionsTableWidget->hide();
    }

    //HW8: display mutual friends between loggedInUser and currentUser
    if (currentUser != loggedInUser) {

        std::vector<int> mutual = network.getMutualFriends(loggedInUser->getId(), currentUser->getId());

        QString text = "";

        for (int i = 0; i < mutual.size(); i++) {

            User* user = network.getUser(mutual[i]);

            text += QString::fromStdString(user->getName());

            if (i < mutual.size() - 1) {
                text += ", ";
            }
        }

        if (text == "") {
            text = "No mutual friends.";
        }

        ui->mutualFriendsLabel->setText(text);
    }
    else {
        ui->mutualFriendsLabel->setText("This is your own profile.");
    }

    //only one coloum
    ui->friendsTableWidget->setColumnCount(1);

    std::set<int>& friends = currentUser->getFriends();

    //number of rows
    ui->friendsTableWidget->setRowCount(friends.size());

    //set title as "Friends"
    ui->friendsTableWidget->setHorizontalHeaderLabels(QStringList() << "Friends");

    currentFriendIds.clear();

    int row = 0;

    for (int friendId : friends) {

        currentFriendIds.push_back(friendId);

        User* friendUser = network.getUser(friendId);//find the corresponding User with friendId

        QString friendName =
            QString::fromStdString(friendUser->getName());//get friend's name

        ui->friendsTableWidget->setItem(row, 0, new QTableWidgetItem(friendName));

        row++;//next row
    }

    bool showOnlyPublic = true;

    if (currentUser == loggedInUser) {
        showOnlyPublic = false;
    }

    std::string posts = currentUser->getPostsString(5, showOnlyPublic);

    ui->postsLabel->setText(QString::fromStdString(posts));

    currentSuggestionIds.clear();

    if (viewingMyProfile) {

        int score = 0;

        std::vector<int> suggestions = network.suggestFriends(loggedInUser->getId(), score);

        ui->suggestionsTableWidget->setColumnCount(1);
        ui->suggestionsTableWidget->setRowCount(suggestions.size());
        ui->suggestionsTableWidget->setHorizontalHeaderLabels(QStringList() << "Suggestions");

        int row = 0;

        for (int suggestionId : suggestions) {

            currentSuggestionIds.push_back(suggestionId);

            User* suggestionUser = network.getUser(suggestionId);

            QString suggestionName = QString::fromStdString(suggestionUser->getName());

            ui->suggestionsTableWidget->setItem(row, 0, new QTableWidgetItem(suggestionName));

            row++;
        }
    }
    else {
        ui->suggestionsTableWidget->setRowCount(0);
    }
}

void SocialNetworkWindow::handleLogin()
{
    //read the text in nameTextEdit
    QString name = ui->nameTextEdit->toPlainText();

    //get the id of name from network
    int id = network.getId(name.toStdString());

    //if the user doesn't exists
    if (id == -1) {
        ui->errorLabel->setText("Invalid user. Please try again.");//show the error information on the errorLabel
    }
    else {
        loggedIn = true;//successfully logged in
        viewingMyProfile = true;//goto my progile

        loggedInUser = network.getUser(id);
        currentUser = loggedInUser;

        ui->errorLabel->clear();
        ui->nameTextEdit->clear();

        display();
    }
}

void SocialNetworkWindow::handleBackToMyProfile() //when user click "Back" bottom, shift back to “My Profile”
{
    currentUser = loggedInUser;
    viewingMyProfile = true;
    display();
}

void SocialNetworkWindow::handleFriendClicked(int row, int column)//when click friend graph
{
    (void)column;//we won't use this

    if (row < 0 || row >= (int)currentFriendIds.size()) {
        return;
    }

    int friendId = currentFriendIds[row];

    currentUser = network.getUser(friendId);//switch current profile user based on friendId
    viewingMyProfile = false;//currently viewing a friend's profile

    display();
}

void SocialNetworkWindow::handleAddFriend()
{
    if (currentUser == loggedInUser) {
        return;
    }

    network.addConnection(
        loggedInUser->getName(),
        currentUser->getName()
        );

    network.writeUsers((char*)"users.txt");

    display();
}

void SocialNetworkWindow::handleAddPost()
{
    QString postText = ui->postTextEdit->toPlainText();

    if (postText == "") {
        return;
    }

    if (currentUser == loggedInUser) {
        network.addPost(currentUser->getId(), postText.toStdString(), 0, false, "", true);
    }
    else {
        network.addPost(currentUser->getId(), postText.toStdString(), 0, true, loggedInUser->getName(), true);
    }

    network.writePosts((char*)"posts.txt");

    ui->postTextEdit->clear();

    display();
}

void SocialNetworkWindow::handleSuggestionClicked(int row, int column)
{
    (void)column;//we won't use this

    if (row < 0 || row >= (int)currentSuggestionIds.size()) {
        return;
    }

    int suggestionId = currentSuggestionIds[row];

    currentUser = network.getUser(suggestionId);
    viewingMyProfile = false;

    display();
}



//HW8 CONTENTS

//Triggered when the Search button is clicked
//Read the keyword from searchLineEdit, and display all matching users in searchResultsTableWidget
void SocialNetworkWindow::handleSearch()
{
    QString keyword = ui->searchLineEdit->text();//read text entered by the user

    currentSearchResultIds.clear();//clear old search results

    std::vector<int> results = network.searchUsers(keyword.toStdString());//search users whose names match keyword

    //search result table has only one column
    ui->searchResultsTableWidget->setColumnCount(1);

    //number of rows = number of matched users
    ui->searchResultsTableWidget->setRowCount(results.size());

    //set table header
    ui->searchResultsTableWidget->setHorizontalHeaderLabels(QStringList() << "Search Results");

    int row = 0;

    for (int userId : results) {//display each matched user

        currentSearchResultIds.push_back(userId);//record which row corresponds to which user id

        User* user = network.getUser(userId);//find the corresponding User object

        QString name = QString::fromStdString(user->getName());

        ui->searchResultsTableWidget->setItem(row, 0, new QTableWidgetItem(name));//put the user name into the table

        row++;
    }
}

//Triggered when a user clicks a row in searchResultsTableWidget
//Open the selected user's profile page
void SocialNetworkWindow::handleSearchResultClicked(int row, int column)
{
    (void)column;

    //prevent invalid row access
    if (row < 0 || row >= (int)currentSearchResultIds.size()) {
        return;
    }

    int userId = currentSearchResultIds[row];//get the corresponding user id

    currentUser = network.getUser(userId);//switch current profile to the selected user
    viewingMyProfile = false;//now viewing another user's profile

    display();//refresh the page
}