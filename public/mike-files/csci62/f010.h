#ifndef NETWORK_H
#define NETWORK_H

#include <iostream>
#include "user.h"
#include <vector>
#include "post.h"

class Network {
private:
    std::vector<User*> users_;//a vector of pointers to User objects, can be reached through users_[id]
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

    //HW2

    //pre: from and to are valid user ids, if not, return an empty vector
    //post: return a vector containing a shortest path of vertices starting at User "from" and ending at user "to."
    std::vector<int> shortestPath(int from, int to); 

    //pre: from is a valid user id, if not, return an empty vector
    //post: return a vector containing a shortest path from "from" to the user that is "distance" away from "from", and store the id of this user in "to"
    std::vector<int> distanceUser(int from, int& to, int distance);

    //pre: who is a valid user id(0 <= who < number of users)
    //post: return a vector of user ids that are suggested friends for "who"
    //the suggested friends are users who: 1, not "who". 2, not already a friend. 3, distance 2
    //set score to that number, If none exist, returns an empty vector and sets score to 0.
    std::vector<int> suggestFriends(int who, int& score);

    //pre: none
    //post: return a vector of vectors, which represents all groups in the network, each group is a small vector in the big vector
    std::vector<std::vector<int>> groups();

    //pre: current is a valid user id, visited is a vector of booleans, group is a vector of user ids
    //post: use DFS to push the users int the same group as a vector into the final result vector, return result vector.
    void DFSHelper(int current, std::vector<bool>& visited, std::vector<int>& group);

    //HW3 addition: 

    //addPost should add the new post to the messages vector of the user whose id is ownerId
    //pre: ownerId is a valid user id, message is a string, likes is a non-negative integer, isIncoming is a boolean value, authorName is a string, isPublic is a boolean value
    //post: creates a new post with the given information and adds the post to the messages vector
    void addPost(int ownerId, std::string message, int likes, bool isIncoming, std::string authorName, bool isPublic);

    //find a user by ownerId, then use the getPostsString function to return the most recent posts on that user's page
    //pre: ownerId is a valid user id, howMany is a non-negative integer, showOnlyPublic is a boolean value
    //post: return a string containing the most recent howMany posts on
    //      the users page; private IncomingPosts are included only if
    //      showOnlyPublic is false.
    std::string getPostsString(int ownerId, int howMany, bool showOnlyPublic);

    //readPosts and writePosts should return -1 if the file cannot be opened.
    //pre: fname is a valid file name representing the name of input file
    //post: reads all the posts' information from the file fname and add posts to the network
    //return the number of posts successfully read from the file, if the file can't be opened, return -1
    int readPosts(char* fname);

    //pre: fname is a valid file name representing the name of output file
    int writePosts(char* fname);




    //HW8 CONTENTS

    //pre: keyword is a string entered by the user
    //post: returns ids of users whose names contain keyword
    std::vector<int> searchUsers(std::string keyword);

    //pre: id1 and id2 are valid user ids
    //post: returns ids of users who are friends with both id1 and id2
    std::vector<int> getMutualFriends(int id1, int id2);
};

#endif