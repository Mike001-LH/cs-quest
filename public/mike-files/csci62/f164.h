#ifndef USER_H
#define USER_H

#include <string>
#include <set>
using namespace std;

class User {
private:
    int id_;
    string name_;
    int year_;
    int zip_;
    set<int> friends_; // 存储朋友的id,set的好处是：自动去重，自动排序，提供高效的查找操作。
public:
    //Default constructor
    //pre: none
    //Post: creates a default user object
    User();

    //Parameterized constructor
    // Pre: id, name, year, zip, and friends are valid values
    // Post: creates a user object with the given information
    User(int id, string name, int year, int zip, set<int> friends);

    // Pre: id is a valid user id
    // Post: adds id into this user's friend set
    void addFriend(int id);

    // Pre: none
    // Post: removes id from this user's friend set if it exists
    void deleteFriend(int id);

    // Accessors
    // Pre: none
    // Post: returns the user's id
    int getId();

    // Pre: none
    // Post: returns the user's name
    string getName();

    // Pre: none
    // Post: returns the user's year
    int getYear();

    // Pre: none
    // Post: returns the user's zip code
    int getZip();

    // Pre: none
    // Post: returns a reference to the user's friend set in order to modify it
    set<int>& getFriends();
};

#endif