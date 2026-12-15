#ifndef USER_H
#define USER_H

#include<iostream>
#include<set>
#include<string>

class User {
private:
    int id_;
    std::string name_;
    int year_;
    int zip_;
    std::set<int> friends_;//this set store the id of this user's friends
public:
    //default constructor
    //pre: none
    //post: creates a user with default values
    User();

    //constructor with parameters
    //pre: id, name, year, zip, and friends are valid
    //post: creates a user with the given values
    User(int id, std::string name, int year, int zip, std::set<int> friends);

    //adder functions
    //pre: id is a valid user id
    //post: adds the user with the given id to friends
    void addFriend(int id);

    //pre: id is a valid user id
    //post: removes the user with the given id from friends
    void deleteFriend(int id);

    //pre: none
    //post: returns the user's id
    int getId();

    //pre: none
    //post: returns the user's name
    std::string getName();
    
    //getter functions
    //pre: none
    //post: returns the user's year
    int getYear();

    //getter functions
    //pre: none
    //post: returns the user's zip code
    int getZip();

    //pre: none
    //post: returns a reference to the user's friends set
    std::set<int>& getFriends();//返回这个用户存储朋友id的set的reference，进而修改这个set
};

#endif