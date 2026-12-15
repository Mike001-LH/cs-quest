#ifndef SOCIALNETWORKWINDOW_H
#define SOCIALNETWORKWINDOW_H

#include <QMainWindow>
#include "network.h"
#include "user.h"

// Qt 自动生成 UI 类时需要的 namespace
QT_BEGIN_NAMESPACE
namespace Ui {
class SocialNetworkWindow;
}
QT_END_NAMESPACE

// SocialNetworkWindow 继承 QMainWindow
// 也就是说，这个类就是我们整个 Qt 窗口的主类
class SocialNetworkWindow : public QMainWindow
{
    Q_OBJECT

public:
    explicit SocialNetworkWindow(QWidget *parent = nullptr);
    ~SocialNetworkWindow() override;

private:
    Ui::SocialNetworkWindow *ui;

    // 记录用户是否已经登录
    // false 表示还在登录界面
    // true 表示已经进入 profile 页面
    bool loggedIn;


    // 记录当前看的页面是不是“我自己的主页”
    // true：当前是 My Profile
    // false：当前是在看别人的 Profile
    bool viewingMyProfile;

    // 整个社交网络数据库
    // 里面存所有 user、friendship、posts
    Network network;

    // loggedInUser 永远表示“当前登录的人”
    // 比如 Aled 登录了，那么 loggedInUser 永远是 Aled
    User* loggedInUser;

    // currentUser 表示“当前页面正在显示的人”
    // 如果 Aled 正在看 Bob 的主页，那么 currentUser 是 Bob
    User* currentUser;

    // QTableWidget 只知道用户点击了第几行 row
    // 但不知道这一行对应哪个 friendId
    // 所以用 currentFriendIds 记录：
    // row 0 -> friendId
    // row 1 -> friendId
    std::vector<int> currentFriendIds;

    // 和上面类似，这个用来记录 Suggestions 表格中
    // 每一行对应哪个推荐好友的 id
    std::vector<int> currentSuggestionIds;

    // 根据 loggedIn 的状态决定显示登录页还是主页
    void display();

    // 显示登录界面，隐藏主页相关控件
    void showLoginPage();

    // 显示主页界面，隐藏登录相关控件
    // 同时刷新好友列表、帖子列表、推荐好友列表
    void showProfilePage();

    // 点击 Login 按钮后执行
    void handleLogin();

    // 点击 Back 按钮后，回到自己的主页
    void handleBackToMyProfile();

    // 点击好友列表里的某一行后，跳转到那个好友的主页
    void handleFriendClicked(int row, int column);

    // 点击推荐好友列表里的某一行后，跳转到那个人的主页
    void handleSuggestionClicked(int row, int column);

    // 点击 Add Friend 后，把当前页面这个人加为好友
    void handleAddFriend();

    // 点击 Add Post 后，添加帖子
    void handleAddPost();


};
#endif // SOCIALNETWORKWINDOW_H
