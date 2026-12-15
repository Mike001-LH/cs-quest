#include "network.h"
#include <fstream>//文件输入输出库，用于从文件中读取数据和向文件中写入数据。
#include <sstream>//字符串流库，用于从字符串中读取数据，类似于从文件或标准输入中读取数据。
#include <iostream>//输入输出库，用于在控制台上输出数据

using namespace std;

Network::Network() {}

void Network::addUser(User* user) {
    users_.push_back(user);
}

int Network::getId(string name) {
    for (int i = 0; i < users_.size(); i++) {
        if (users_[i]->getName() == name){
            return users_[i]->getId();
        }
    }
    return -1;
}

int Network::addConnection(string s1, string s2) {
    int id1 = getId(s1);
    int id2 = getId(s2);
    if (id1 == -1 || id2 == -1) {//如果s1或s2对应的用户不存在，返回-1表示失败。
        return -1;
    }
    //如果s1和s2对应的用户都存在，互相添加对方为朋友，并返回0表示成功。
    users_[id1]->addFriend(id2);//在s1对应的用户的朋友列表中添加s2对应的用户的id。
    users_[id2]->addFriend(id1);//在s2对应的用户的朋友列表中添加s1对应的用户的id。
    return 0;
}

int Network::deleteConnection(string s1, string s2) {
    int id1 = getId(s1);
    int id2 = getId(s2);
    if (id1 == -1 || id2 == -1) {//如果s1或s2对应的用户不存在，返回-1表示失败。
        return -1;
    }

    set<int>& friends1 = users_[id1]->getFriends();//获取s1对应的用户的朋友列表的引用，方便后续修改。
    if (friends1.find(id2) == friends1.end()) {//如果s1和s2对应的用户之间没有连接，返回-1表示失败。
        return -1;
    }

    //如果s1和s2对应的用户都存在，互相删除对方为朋友，并返回0表示成功。
    users_[id1]->deleteFriend(id2);//在s1对应的用户的朋友列表中删除s2对应的用户的id。
    users_[id2]->deleteFriend(id1);//在s2对应的用户的朋友列表中删除s1对应的用户的id。
    return 0;
}

int Network::numUsers() {
    return users_.size();
}

User* Network::getUser(int id) {
    return users_[id];
}

int Network::readUsers(char* fname) {//难
    std::ifstream file(fname);
    if (!file.is_open()) {
        return -1;
    }

    int n;
    file >> n;
    file.ignore(); // 忽略换行

    for (int i = 0; i < n; i++) {
        int id;
        std::string name;
        int year, zip;
        std::string line;

        // 读 id
        file >> id;
        file.ignore();

        // 读 name
        std::getline(file, name);

        // 读 year
        file >> year;
        file.ignore();

        // 读 zip
        file >> zip;
        file.ignore();

        // 读 friends（整行）
        std::getline(file, line);

        std::set<int> friends;
        std::stringstream ss(line);
        int fid;

        while (ss >> fid) {
            friends.insert(fid);
        }

        // 创建 user（用 new！⚠️）
        User* user = new User(id, name, year, zip, friends);
        users_.push_back(user);
    }

    return n;
}

int Network::writeUsers(char* fname) {//难
    std::ofstream file(fname);
    if (!file.is_open()) {
        return -1;
    }

    file << users_.size() << std::endl;

    for (int i = 0; i < users_.size(); i++) {
        User* user = users_[i];

        file << user->getId() << std::endl;
        file << "\t" << user->getName() << std::endl;
        file << "\t" << user->getYear() << std::endl;
        file << "\t" << user->getZip() << std::endl;

        std::set<int>& friends = user->getFriends();
        file << "\t";

        for (int fid : friends) {
            file << fid << " ";
        }

        file << std::endl;
    }

    return users_.size();
}