#ifndef NETWORK_H
#define NETWORK_H

#include <vector>
#include <string>
#include "user.h"

class Network {
private:
    vector<User*> users_; // 存储用户的指针，方便访问和修改用户信息。
public:
    //Default constructor
    //pre: none
    //Post: creates an empty network object
    Network();

    //pre: user is a valid User pointer
    //post: adds user to the network
    void addUser(User* user);

    //pre: s1 and s2 are valid user names
    //post: adds a connection between the users with names s1 and s2 if they exist
    //Returns 0 if success, -1 on failure
    int addConnection(string s1, string s2);

    //pre: s1 and s2 are valid user names
    //post: deletes the connection between the users with names s1 and s2 if they exist
    //Returns 0 if success, -1 on failure
    int deleteConnection(string s1, string s2);

    //pre: none
    //Post: returns the id of the user with the given name, or -1 if not found
    int getId(string name);

    //pre: fname is a valid file name
    //post: reads users from file and stores them in the network.
    //Returns number of users read, or -1 on failure
    int readUsers(char* fname);

    //pre: fname is a valid file name
    //post: writes users to file
    int writeUsers(char* fname);

    //pre: none
    //post: returns the number of users in the network
    int numUsers();

    //Pre: id is a valid user id
    //Post: returns a pointer to the user with this id
    User* getUser(int id);
};

#endif