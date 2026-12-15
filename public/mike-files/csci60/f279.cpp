/*
CSCI 60 Homework 10: Clock Class (15 points)
Overview
On the next page, define a class that represents a digital clock. Your class should keep track of the hour (0-23), minute (0-59), and second (0-59). It should include the following member functions, which may be defined inline:
Requirements
1. Constructor (5 points)
Write a 1-argument constructor that specifies the initial time as a total number of seconds since midnight (parameter). The constructor should initialize the clock to the correct hour, minute, and second based on this parameter.
Example: Clock c(3661) creates a clock showing 1:01:01 (1 hour, 1 minute, 1 second)
2. Accessor Functions (5 points)
Write three accessor functions:

int getHour() const - returns the current hour
int getMinute() const - returns the current minute
int getSecond() const - returns the current second

3. Mutator Function (5 points)
Write a function void tick() that advances the clock by one second. When the second reaches 60, it should wrap to 0 and increment the minute. When the minute reaches 60, it should wrap to 0 and increment the hour. When the hour reaches 24, it should wrap to 0.
4. Comparison Function (Extra Credit - 5 points)
Overload the < operator to compare two clocks by their time since midnight. Return true if the calling object's time is earlier in the day than the right-hand side.
Example: Clock c1(3600); Clock c2(7200); cout << (c1 < c2); outputs 1 (true)
*/

// clockmain.cpp
#include <iostream>
#include "clock.h"
using namespace std;

int main() {
    Clock c(3661);  // 1:01:01
    cout << c.getHour() << ":" << c.getMinute() << ":" << c.getSecond() << endl;

    c.tick();
    cout << c.getHour() << ":" << c.getMinute() << ":" << c.getSecond() << endl;

    // Add more tests
	Clock c2(7200); // 2:00:00
	cout << (c < c2) << endl; // should output 1 (true)


    return 0;
}