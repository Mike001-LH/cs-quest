/*
Question 4 (4 points)

You are developing a Library Management System.

Two data structures:

books → stores Book ID and Title

borrowers → stores Book ID and Borrower's Name
(multiple users can borrow the same book)

Write the following functions:

1️⃣
void addBook(int bookID, const string& title)

Adds a new book

Prints the book title

2️⃣
void borrowBook(int bookID, const string& borrowerName)

Checks if book exists

If yes → update borrowers

If no → print "Book Not Found"
*/
#include <iostream>
#include <map>
using namespace std;

map<int, string> book;
multimap<int, string> borrowers;

void addBook(int bookID, const string& title){
    book.insert(make_pair(bookID, title));
    cout << title << endl;
}

void borrowBook(int bookID, const string& borrowerName){
    auto pos1 = book.find(bookID);
    if (pos1 == book.end()) {
        cout << "Book Not Found" << endl;
    }
    else {
        borrowers.insert(make_pair(bookID, borrowerName));
        cout << borrowerName << endl;
    }
}