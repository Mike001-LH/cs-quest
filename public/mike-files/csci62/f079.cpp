#include "user.h"


User::User() : id_(0), name_(""), year_(0), zip_(0) {}

User::User(int id, std::string name, int year, int zip, std::set<int> friends) {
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

std::string User::getName() {
    return name_;
}

int User::getYear() {
    return year_;
}

int User::getZip() {
    return zip_;
}

std::set<int>& User::getFriends() {
    return friends_;
}

//HW3's addition:
void User::addPost(Post* p) {
    messages_.push_back(p);
}

std::vector<Post*> User::getPosts() {//returns all posts in messages_ vector(return messages_ vector)
    return messages_;
}

//returns a string that represents the recent posts on this user's page.
std::string User::getPostsString(int howMany, bool showOnlyPublic) {
    std::string result = "";
    int count = 0;
    //start from the end of messages_ vector, which is the newest post,
    //add posts to the result string from the newest to the oldest.
    for (int i = messages_.size() - 1; i >= 0 && count < howMany; i--) {
        //if only public posts should be shown, skip the private posts
        if (showOnlyPublic && !messages_[i]->getIsPublic()) {
            continue;
        }
        result += messages_[i]->toString() + "\n\n";
        count++;
    }
    return result;
}