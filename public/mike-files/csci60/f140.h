#ifndef BAG_H
#define BAG_H

#include <iostream>
using namespace std;

class Bag {
public:
    // constructors
    Bag();

    // constant member functions
    int size() const;
    int count(int value) const;

    // modification functions
    bool insert(int value);
    bool erase_one(int value);
    int erase(int value);

    // operators
    Bag operator+(const Bag& other) const;
    void operator+=(const Bag& other);

    // friend function for <<
    friend ostream& operator<<(ostream& out, const Bag& b);

private:
    static const int CAPACITY = 100;
    int data[CAPACITY];
    int used;
};

#endif
