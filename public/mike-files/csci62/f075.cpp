#include "socialnetworkwindow.h"
#include "ui_socialnetworkwindow.h"

SocialNetworkWindow::SocialNetworkWindow(QWidget *parent)
    : QMainWindow(parent)
    , ui(new Ui::SocialNetworkWindow)
{
    // 初始化 Qt Designer 设计好的界面
    ui->setupUi(this);

    loggedIn = false;// 程序刚打开时，用户还没有登录
    viewingMyProfile = true;// 默认认为当前页面是自己的主页，不过还没登录时其实不会显示主页

    //the program is just opened, no user login, so the two pointers are empty
    loggedInUser = nullptr;
    currentUser = nullptr;

    network.readUsers((char*)"users.txt");//read data from users.txt 读取用户和好友关系
    network.readPosts((char*)"posts.txt");//read data from posts.txt 读取帖子

    connect(ui->loginButton, &QPushButton::clicked,
            this, &SocialNetworkWindow::handleLogin);//当 loginButton 被点击时，自动调用 handleLogin()

    connect(ui->backButton, &QPushButton::clicked,
            this, &SocialNetworkWindow::handleBackToMyProfile);//当 backButton 被点击时，自动调用 handleBackToMyProfile()

    connect(ui->friendsTableWidget, &QTableWidget::cellClicked,
            this, &SocialNetworkWindow::handleFriendClicked);//当朋友表格中的某个 cell 被点击时，自动调用 handleFriendClicked(row, column)

    connect(ui->addFriendButton, &QPushButton::clicked,
            this, &SocialNetworkWindow::handleAddFriend);//当 Add Friend 按钮被点击时，自动调用 handleAddFriend()

    connect(ui->addPostButton, &QPushButton::clicked,
            this, &SocialNetworkWindow::handleAddPost);// 当 Add Post 按钮被点击时，自动调用 handleAddPost()

    connect(ui->suggestionsTableWidget, &QTableWidget::cellClicked,
            this, &SocialNetworkWindow::handleSuggestionClicked);// 当推荐好友表格中的某个 cell 被点击时，自动调用 handleSuggestionClicked(row, column)
    display();//initialize the page display
}

// 析构函数：窗口关闭时释放 ui
SocialNetworkWindow::~SocialNetworkWindow()
{
    delete ui;
}

// display 是整个 UI 刷新的核心函数
// 它根据当前状态决定显示哪个页面
void SocialNetworkWindow::display()//used to refresh the page
{
    // 如果没有登录，就显示登录页面
    if (loggedIn == false) {
        showLoginPage();
    }
    // 如果已经登录，就显示 profile 页面
    else {
        showProfilePage();
    }
}

// 显示登录界面
void SocialNetworkWindow::showLoginPage()
{
    // 显示登录相关控件
    ui->loginPromptLabel->show();
    ui->nameTextEdit->show();
    ui->loginButton->show();
    ui->errorLabel->show();

    // 隐藏主页相关控件
    ui->profileTitleLabel->hide();
    ui->friendsTableWidget->hide();
    ui->backButton->hide();
    ui->postsLabel->hide();
    ui->addFriendButton->hide();
    ui->postTextEdit->hide();//post
    ui->addPostButton->hide();//post

    // 隐藏推荐好友表格
    ui->suggestionsTableWidget->hide();
}

// 显示 profile 页面
void SocialNetworkWindow::showProfilePage()
{
    // 隐藏登录界面控件
    ui->loginPromptLabel->hide();
    ui->nameTextEdit->hide();
    ui->loginButton->hide();
    ui->errorLabel->hide();

    // 显示主页基本控件
    ui->profileTitleLabel->show();
    ui->friendsTableWidget->show();

    // 显示帖子区域
    ui->postsLabel->show();
    ui->postTextEdit->show();
    ui->addPostButton->show();

    // 如果当前看的是自己的主页
    if (viewingMyProfile) {
        ui->backButton->hide();// 自己主页不需要 Back 按钮
        ui->addFriendButton->hide();// 自己不能加自己为好友，所以隐藏 Add Friend
        ui->profileTitleLabel->setText("My Profile");// 标题设置为 My Profile
        ui->suggestionsTableWidget->show();// 自己主页显示推荐好友
    }
    // 如果当前看的是别人的主页
    else {
        ui->backButton->show();// 别人主页需要 Back 按钮，方便回到自己主页
        ui->addFriendButton->show();// 别人主页显示 Add Friend 按钮

        // 标题显示为 “某某's Profile”
        QString title = QString::fromStdString(currentUser->getName()) + "'s Profile";
        ui->profileTitleLabel->setText(title);

        // 看别人主页时不显示推荐好友
        ui->suggestionsTableWidget->hide();
    }

    // 好友表格只需要一列，用来显示好友名字
    ui->friendsTableWidget->setColumnCount(1);

    // 获取当前页面用户的好友列表
    // friends 里面存的是好友的 id，不是名字
    std::set<int>& friends = currentUser->getFriends();

    // 表格行数 = 好友数量
    ui->friendsTableWidget->setRowCount(friends.size());

    //设置表格标题
    ui->friendsTableWidget->setHorizontalHeaderLabels(QStringList() << "Friends");

    // 每次刷新页面前，先清空 row 和 friendId 的对应关系
    currentFriendIds.clear();

    int row = 0;

    // 遍历当前用户的所有好友 id
    for (int friendId : friends) {

        // 记录这一行对应哪个 friendId
        // 之后点击表格时，要靠这个 vector 找回 friendId
        currentFriendIds.push_back(friendId);

        // 根据 friendId 找到对应的 User*
        User* friendUser = network.getUser(friendId);//find the corresponding User with friendId

        // 把 std::string 类型的名字转换成 QString
        QString friendName =
            QString::fromStdString(friendUser->getName());//get friend's name

        // 把好友名字放到表格的第 row 行、第 0 列
        ui->friendsTableWidget->setItem(row, 0, new QTableWidgetItem(friendName));

        row++;//next row
    }

    // 默认情况下，只显示 public posts
    bool showOnlyPublic = true;

    // 如果当前页面是登录用户自己的主页
    // 那么可以看到 private incoming posts
    if (currentUser == loggedInUser) {
        showOnlyPublic = false;
    }

    // 获取当前用户最近 5 条帖子
    std::string posts = currentUser->getPostsString(5, showOnlyPublic);

    // 显示帖子内容
    ui->postsLabel->setText(QString::fromStdString(posts));

    // 每次刷新推荐好友前，先清空旧的推荐 id
    currentSuggestionIds.clear();

    // 只有在自己的主页才显示推荐好友
    if (viewingMyProfile) {

        int score = 0;

        // 调用 network 的 suggestFriends
        // 返回推荐好友 id 的 vector
        std::vector<int> suggestions = network.suggestFriends(loggedInUser->getId(), score);

        ui->suggestionsTableWidget->setColumnCount(1);// 推荐好友表格也只需要一列
        ui->suggestionsTableWidget->setRowCount(suggestions.size());// 行数 = 推荐好友数量
        ui->suggestionsTableWidget->setHorizontalHeaderLabels(QStringList() << "Suggestions");// 设置标题

        int row = 0;

        // 遍历每一个推荐好友 id
        for (int suggestionId : suggestions) {

            // 记录这一行对应哪个 suggestionId
            currentSuggestionIds.push_back(suggestionId);

            // 根据 id 找到 User*
            User* suggestionUser = network.getUser(suggestionId);

            // 获取推荐好友名字
            QString suggestionName = QString::fromStdString(suggestionUser->getName());

            // 放进推荐好友表格
            ui->suggestionsTableWidget->setItem(row, 0, new QTableWidgetItem(suggestionName));

            row++;
        }
    }
    else {
        // 如果不是自己的主页，就清空推荐好友表格
        ui->suggestionsTableWidget->setRowCount(0);
    }
}

// 处理登录按钮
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