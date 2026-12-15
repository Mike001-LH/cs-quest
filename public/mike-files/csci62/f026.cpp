#include <fstream>
#include <sstream>
#include <iostream>
#include "network.h"

Network::Network() {}

void Network::addUser(User* user) {
    users_.push_back(user);
}

int Network::getId(std::string name) {
    for (int i = 0; i < users_.size(); i++) {
        if (users_[i]->getName() == name) {
            return users_[i]->getId();
        }
    }
    return -1; // User not found
}

int Network::addConnection(std::string s1, std::string s2) {
    int id1 = getId(s1);
    int id2 = getId(s2);
    if (id1 == -1 || id2 == -1) {
        return -1; // One or both users not found
    }
    users_[id1]->addFriend(id2);
    users_[id2]->addFriend(id1);
    return 0; // Connection added successfully
}

int Network::deleteConnection(std::string s1, std::string s2) {
    int id1 = getId(s1);//PS: getId() returns id of the user with the given name, if no user is found, returns -1
    int id2 = getId(s2);
    if (id1 == -1 || id2 == -1) {
        return -1; // One or both users not found
    }
    //get s1's friend list to check if s1 and s2 are friends
    std::set<int>& friends1 = users_[id1]->getFriends();//make a reference to s1's friend list
    if (friends1.find(id2) == friends1.end()) {//check if s2 is in s1's friend list by id2
        return -1; // No connection exists
    }

    //if s1 and s2 are friends, delete the connection
    users_[id1]->deleteFriend(id2);
    users_[id2]->deleteFriend(id1);
    return 0;
}

int Network::numUsers() {
    return users_.size();
}

User* Network::getUser(int id) {
    if (id < 0 || id >= users_.size()) {//if id is out of bounds(-1 or >= users_.size()))
        return nullptr;
    }
    return users_[id];//return a pointer to the user object with the given id
}

int Network::readUsers(char* fname) {//用char是因为在main函数中，argv是char*类型的数组，argv[1]就是char*类型的文件名，所以这里用char*作为参数类型
    std::ifstream file(fname);//read from file fname
    
    if (!file.is_open()) {//is_open() returns true if file is successfully opened
        return -1; // Failed to open file
    }

    int n;//the number of users read from the file
    file >> n;//read the number of users from the file and store it in n
    file.ignore(); // ignore the newline character

    //read each user's information and add the user to the network
    for (int i = 0; i < n; i++){
        int id, year, zip;
        std::string name;
        std::string line;//temporary storing the line of friends read from the file
        std::set<int> friends;//这个set存储这个用户的朋友id

        file >> id;//read id
        file.ignore();

        std::getline(file, name);//read name，getline(file, name) means read a line from file and store it in name
        if (!name.empty() && name[0] == '\t') {//erase(0, 1) removes the first character of the string if it is a tab character
            name.erase(0, 1); // Remove leading tab character if it exists
        }

        file >> year;//read year
        file.ignore();

        file >> zip;//read zip
        file.ignore();

        std::getline(file, line);//read friends
        if (!line.empty() && line[0] == '\t') {
            line.erase(0, 1); // Remove leading tab character if it exists
        }

        std::stringstream ss(line);//change line into a stringstream to read each friend id from the line
        int friendId;

        while (ss >> friendId) {//read each friend id from the line and store it in friendId
            friends.insert(friendId);
        }
        
        //create a new User object with the read information and add the user to the network
        User* user = new User(id, name, year, zip, friends);
        addUser(user);
    }
    return n; //the number of users successfully read from the file
}

int Network::writeUsers(char *fname){
    std::ofstream file(fname);//write to file fname
    if (!file.is_open()) {
        return -1;
    }

    file << users_.size() << std::endl; //input the number of users that will be written to the file

    for (int i = 0; i < users_.size(); i++) {
        User* user = users_[i];
        file << user->getId() << std::endl; 
        file << "\t" << user->getName() << std::endl;
        file << "\t" <<user->getYear() << std::endl;
        file << "\t" << user->getZip() << std::endl;
        //write friend list
        std::set<int>& friends = user->getFriends();//reference to the friends set
        file << "\t";//(\t) means a tab character, here we use it to separate the friend list from the previous user information in the file
        for (int fid : friends) {
            file << fid << " ";//write each friend id into the file.
        }
        file << std::endl;//change the line after writing each user's information in the file
    }
    return users_.size(); //the number of users successfully written to the file
}