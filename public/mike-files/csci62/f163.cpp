#include "user.h"

User::User(): id_(0), name_(""), year_(0), zip_(0) {}

User::User(int id, string name, int year, int zip, set<int> friends) {
    id_ = id;
    name_ = name;
    year_ = year;
    zip_ = zip;
    friends_ = friends;
}

void User::addFriend(int id) {
    friends_.insert(id);
}

void User::deleteFriend(int id) {
    friends_.erase(id);
}

int User::getId() {
    return id_;
}

string User::getName() {
    return name_;
}

int User::getYear() {
    return year_;
}

int User::getZip() {
    return zip_;
}

set<int>& User::getFriends() {
    return friends_;
}