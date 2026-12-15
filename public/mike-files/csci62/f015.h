#ifndef SOCIALNETWORKWINDOW_H
#define SOCIALNETWORKWINDOW_H

#include <QMainWindow>
#include "network.h"
#include "user.h"

QT_BEGIN_NAMESPACE
namespace Ui {
class SocialNetworkWindow;
}
QT_END_NAMESPACE

class SocialNetworkWindow : public QMainWindow
{
    Q_OBJECT

public:
    explicit SocialNetworkWindow(QWidget *parent = nullptr);
    ~SocialNetworkWindow() override;

private:
    Ui::SocialNetworkWindow *ui;

    bool loggedIn;
    bool viewingMyProfile;//current status, ture means view my profile, false means view friend's profile

    Network network;//network database,stores all users, all friendships, all posts

    User* loggedInUser;
    User* currentUser;

    std::vector<int> currentFriendIds;//is vector is used to record which line of graph represents which friendId
    std::vector<int> currentSuggestionIds;
    std::vector<int> currentSearchResultIds;//(HW8)

    void display();//which page should be displayed, which component should show(), which component should hide()
    void showLoginPage();//display the components in Login Page
    void showProfilePage();//display all the components on profile page, hide controls on the login page, Update profile information

    void handleLogin();//
    void handleBackToMyProfile();
    void handleFriendClicked(int row, int column);//click friend's name, turn to friend's profile
    void handleSuggestionClicked(int row, int column);// Click a name in Suggestions -> go to that person's Profile -> click Add Friend to add them.
    void handleSearch();//(HW8)
    void handleSearchResultClicked(int row, int column);//(HW8)

    void handleAddFriend();
    void handleAddPost();

};
#endif // SOCIALNETWORKWINDOW_H
