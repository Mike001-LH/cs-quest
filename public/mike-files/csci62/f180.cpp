#include "post.h"

//Post implementation

Post::Post() : messageId_(0), ownerId_(0), message_(""), likes_(0) {}

Post::Post(int messageId, int ownerId, string message, int likes) : 
messageId_(messageId), ownerId_(ownerId), message_(message), likes_(likes) {}

string Post::toString() {
    return message_ + " Liked by " + to_string(likes_) + " people.";
}
//return example: "Hello world! Liked by 5 people."

int Post::getMessageId() {
    return messageId_;
}

int Post::getOwnerId() {
    return ownerId_;
}

string Post::getMessage() {
    return message_;
}

int Post::getLikes() {
    return likes_;
}

string Post::getAuthor() {
    return "";
}

bool Post::getIsPublic() {
    return true;
}

//IncomingPost implementation

IncomingPost::IncomingPost() {}

IncomingPost::IncomingPost(int messageId, int ownerId, string message, 
    int likes, bool isPublic, string author) :
    Post(messageId, ownerId, message, likes),  author_(author), isPublic_(isPublic) {}

string IncomingPost::getAuthor() {
    return author_;
}

bool IncomingPost::getIsPublic() {
    return isPublic_;
}

string IncomingPost::toString() {
    string result = author_ + " wrote";
    if (!isPublic_) {//if the post is private, add "(private)" after the author's name
        result += " (private)";
    }
    result += ": ";
    result += Post::toString();//use Post's toString() to get the message and likes information.
    
    return result;
}
//return example1: "Alice wrote (private): Hello world! Liked by 5 people." this is a private post
//return example2: "Bob wrote: Hello world! Liked by 5 people!" this is a public post