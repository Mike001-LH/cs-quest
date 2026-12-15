#ifndef NETWORK_H
#define NETWORK_H

#include <iostream>
#include "user.h"
#include <vector>

class Network {
private:
    std::vector<User*> users_;//a vector of pointers to User objects, every pointer points to a User object which stores the information of a user in the network, including id, name, year, zip, and friends
public:
    //default constructor
    //pre: none
    //post: creates an empty network
    Network();

    //pre: user is a valid User pointer
    //post: adds the user to the network
    void addUser(User* user);
    
    //pre: none
    //post: if both users exist, add a connection between s1 and s2 by adding each other to their friend list
    //if either s1 or s2 is not found, return -1, if the connection is successfully added, return 0
    int addConnection(std::string s1, std::string s2);

    //pre: none
    //post: if both users exist and there is a connection between s1 and s2, delete the connection by deleting each other from their friend list
    //if either s1 or s2 is not found or there is no connection, return -1, if the connection is successfully deleted, return 0
    int deleteConnection(std::string s1, std::string s2);

    //getter functions
    //pre: name is a valid user name
    //post: returns the id of the user with the given name, if no user is found, returns -1
    int getId(std::string name);//return user's id by name, if no user is found, return -1
    
    //pre: fname is a valid file name representing the name of input file
    //post: reads all the user's information from the file fname and add users to the network
    //users_ will contain n User objects corresponding to the file, 
    //returns the number of users successfully read from the file, if the file can't be opened, return -1
    int readUsers(char* fname);

    //pre: fname is a valid file name representing the name of output file
    //post: writes all the user's information in the network to the file fname
    //return the number of users successfully written to the file
    int writeUsers(char* fname);

    //getter functions
    //pre: none
    //post: returns the number of users in the network
    int numUsers();

    //getter functions
    //pre: id is a valid user id
    //post: returns a pointer to the user object with the given id
    //if id is out of bounds(-1 or >= users_.size()), return nullptr
    User* getUser(int id);
};

#endif