/********************************************************************************
** Form generated from reading UI file 'socialnetworkwindow.ui'
**
** Created by: Qt User Interface Compiler version 6.11.0
**
** WARNING! All changes made in this file will be lost when recompiling UI file!
********************************************************************************/

#ifndef UI_SOCIALNETWORKWINDOW_H
#define UI_SOCIALNETWORKWINDOW_H

#include <QtCore/QVariant>
#include <QtWidgets/QApplication>
#include <QtWidgets/QHeaderView>
#include <QtWidgets/QLabel>
#include <QtWidgets/QLineEdit>
#include <QtWidgets/QMainWindow>
#include <QtWidgets/QMenuBar>
#include <QtWidgets/QPushButton>
#include <QtWidgets/QStatusBar>
#include <QtWidgets/QTableWidget>
#include <QtWidgets/QTextEdit>
#include <QtWidgets/QWidget>

QT_BEGIN_NAMESPACE

class Ui_SocialNetworkWindow
{
public:
    QWidget *centralwidget;
    QLabel *loginPromptLabel;
    QTextEdit *nameTextEdit;
    QPushButton *loginButton;
    QLabel *errorLabel;
    QLabel *profileTitleLabel;
    QTableWidget *friendsTableWidget;
    QPushButton *backButton;
    QLabel *postsLabel;
    QPushButton *addFriendButton;
    QTextEdit *postTextEdit;
    QPushButton *addPostButton;
    QTableWidget *suggestionsTableWidget;
    QLabel *searchTitleLabel;
    QLineEdit *searchLineEdit;
    QPushButton *searchButton;
    QTableWidget *searchResultsTableWidget;
    QLabel *mutualFriendsTitleLabel;
    QLabel *mutualFriendsLabel;
    QMenuBar *menubar;
    QStatusBar *statusbar;

    void setupUi(QMainWindow *SocialNetworkWindow)
    {
        if (SocialNetworkWindow->objectName().isEmpty())
            SocialNetworkWindow->setObjectName("SocialNetworkWindow");
        SocialNetworkWindow->resize(800, 600);
        centralwidget = new QWidget(SocialNetworkWindow);
        centralwidget->setObjectName("centralwidget");
        loginPromptLabel = new QLabel(centralwidget);
        loginPromptLabel->setObjectName("loginPromptLabel");
        loginPromptLabel->setGeometry(QRect(10, 0, 101, 31));
        nameTextEdit = new QTextEdit(centralwidget);
        nameTextEdit->setObjectName("nameTextEdit");
        nameTextEdit->setGeometry(QRect(110, 0, 104, 31));
        loginButton = new QPushButton(centralwidget);
        loginButton->setObjectName("loginButton");
        loginButton->setGeometry(QRect(220, 0, 100, 32));
        errorLabel = new QLabel(centralwidget);
        errorLabel->setObjectName("errorLabel");
        errorLabel->setGeometry(QRect(40, 150, 221, 31));
        profileTitleLabel = new QLabel(centralwidget);
        profileTitleLabel->setObjectName("profileTitleLabel");
        profileTitleLabel->setGeometry(QRect(10, 30, 171, 16));
        friendsTableWidget = new QTableWidget(centralwidget);
        friendsTableWidget->setObjectName("friendsTableWidget");
        friendsTableWidget->setGeometry(QRect(10, 50, 151, 81));
        backButton = new QPushButton(centralwidget);
        backButton->setObjectName("backButton");
        backButton->setGeometry(QRect(280, 130, 131, 32));
        postsLabel = new QLabel(centralwidget);
        postsLabel->setObjectName("postsLabel");
        postsLabel->setGeometry(QRect(10, 160, 611, 141));
        addFriendButton = new QPushButton(centralwidget);
        addFriendButton->setObjectName("addFriendButton");
        addFriendButton->setGeometry(QRect(170, 130, 100, 32));
        postTextEdit = new QTextEdit(centralwidget);
        postTextEdit->setObjectName("postTextEdit");
        postTextEdit->setGeometry(QRect(430, 50, 104, 74));
        addPostButton = new QPushButton(centralwidget);
        addPostButton->setObjectName("addPostButton");
        addPostButton->setGeometry(QRect(430, 130, 100, 32));
        suggestionsTableWidget = new QTableWidget(centralwidget);
        suggestionsTableWidget->setObjectName("suggestionsTableWidget");
        suggestionsTableWidget->setGeometry(QRect(170, 50, 256, 81));
        searchTitleLabel = new QLabel(centralwidget);
        searchTitleLabel->setObjectName("searchTitleLabel");
        searchTitleLabel->setGeometry(QRect(350, 0, 91, 21));
        searchLineEdit = new QLineEdit(centralwidget);
        searchLineEdit->setObjectName("searchLineEdit");
        searchLineEdit->setGeometry(QRect(440, 0, 201, 41));
        searchButton = new QPushButton(centralwidget);
        searchButton->setObjectName("searchButton");
        searchButton->setGeometry(QRect(650, 0, 100, 32));
        searchResultsTableWidget = new QTableWidget(centralwidget);
        searchResultsTableWidget->setObjectName("searchResultsTableWidget");
        searchResultsTableWidget->setGeometry(QRect(540, 50, 241, 191));
        mutualFriendsTitleLabel = new QLabel(centralwidget);
        mutualFriendsTitleLabel->setObjectName("mutualFriendsTitleLabel");
        mutualFriendsTitleLabel->setGeometry(QRect(20, 300, 231, 16));
        mutualFriendsLabel = new QLabel(centralwidget);
        mutualFriendsLabel->setObjectName("mutualFriendsLabel");
        mutualFriendsLabel->setGeometry(QRect(20, 320, 261, 91));
        SocialNetworkWindow->setCentralWidget(centralwidget);
        menubar = new QMenuBar(SocialNetworkWindow);
        menubar->setObjectName("menubar");
        menubar->setGeometry(QRect(0, 0, 800, 33));
        SocialNetworkWindow->setMenuBar(menubar);
        statusbar = new QStatusBar(SocialNetworkWindow);
        statusbar->setObjectName("statusbar");
        SocialNetworkWindow->setStatusBar(statusbar);

        retranslateUi(SocialNetworkWindow);

        QMetaObject::connectSlotsByName(SocialNetworkWindow);
    } // setupUi

    void retranslateUi(QMainWindow *SocialNetworkWindow)
    {
        SocialNetworkWindow->setWindowTitle(QCoreApplication::translate("SocialNetworkWindow", "SocialNetworkWindow", nullptr));
        loginPromptLabel->setText(QCoreApplication::translate("SocialNetworkWindow", "Enter your name.", nullptr));
        loginButton->setText(QCoreApplication::translate("SocialNetworkWindow", "login", nullptr));
        errorLabel->setText(QString());
        profileTitleLabel->setText(QCoreApplication::translate("SocialNetworkWindow", "My Profile", nullptr));
        backButton->setText(QCoreApplication::translate("SocialNetworkWindow", "Back to My Profile", nullptr));
        postsLabel->setText(QCoreApplication::translate("SocialNetworkWindow", "Posts will appear here.", nullptr));
        addFriendButton->setText(QCoreApplication::translate("SocialNetworkWindow", "Add Friend", nullptr));
        addPostButton->setText(QCoreApplication::translate("SocialNetworkWindow", "Add Post", nullptr));
        searchTitleLabel->setText(QCoreApplication::translate("SocialNetworkWindow", "Search User:", nullptr));
        searchButton->setText(QCoreApplication::translate("SocialNetworkWindow", "Search", nullptr));
        mutualFriendsTitleLabel->setText(QCoreApplication::translate("SocialNetworkWindow", "Mutual Friends with Current Profile:", nullptr));
        mutualFriendsLabel->setText(QCoreApplication::translate("SocialNetworkWindow", "No mutual friends shown.", nullptr));
    } // retranslateUi

};

namespace Ui {
    class SocialNetworkWindow: public Ui_SocialNetworkWindow {};
} // namespace Ui

QT_END_NAMESPACE

#endif // UI_SOCIALNETWORKWINDOW_H
