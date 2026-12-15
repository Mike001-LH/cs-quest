#ifndef POST_H
#define POST_H

#include <string>
using namespace std;

class Post {
protected:
    int messageId_;
    int ownerId_;
    string message_;
    int likes_;
public:
    //default constructor
    //pre: none
    //post: creates a post with default values
    Post();

    //constructor with parameters
    //pre: messageId, ownerId, message, and likes are valid
    //post: creates a post with the given values
    Post(int messageId, int ownerId, string message, int likes);

    //pre: none
    //post: returns a string representation of the post about messageId, ownerId, message, and likes
    virtual string toString();

    //getter functions
    //pre: none
    //post: returns the post's messageId
    int getMessageId();

    //pre: none
    //post: returns the post's ownerId
    int getOwnerId();

    //pre: none
    //post: returns the post's message
    string getMessage();

    //pre: none
    //post: returns the post's likes
    int getLikes();

    //pre: none
    //post: returns the post's author(actually returns an empty string)
    virtual string getAuthor();

    //pre: none
    //post: returns true if the post is public, false if private(actually returns true for all posts)
    virtual bool getIsPublic();
};

class IncomingPost : public Post {
private:
    string author_;
    bool isPublic_;
public:
    //default constructor
    //pre: none
    //post: creates an incoming post with default values
    IncomingPost();

    //constructor with parameters
    //pre: messageId, ownerId, message, likes, isPublic, and author are valid int and string
    //post: creates an incoming post with the given values
    IncomingPost(int messageId, int ownerId, string message, int likes, 
        bool isPublic, string author);
    
    //pre: none
    //post: returns a string representation of the incoming post about messageId, ownerId, message, likes, isPublic, and author
    string toString();

    //pre: none
    //post: returns the post's author
    string getAuthor();

    //pre: none
    //post: returns true if the post is public, false if private
    bool getIsPublic();
};
#endif // POST_H