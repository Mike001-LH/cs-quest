/*
Q1. Stack – Remove Middle Element

You are given a stack of integers.
Write a function that removes the middle element of the stack.
If the stack has odd number of elements, remove the exact middle
If the stack has even number of elements, remove the lower middle
Example
Stack (bottom → top):
[1, 2, 3, 4, 5]
After operation:
[1, 2, 4, 5]
For:
[1, 2, 3, 4]
Remove 2 → result:
[1, 3, 4]
Restrictions
Use only stack operations: push, pop, top, empty, size
May use at most one temporary data structure
*/

#include <iostream>
using namespace std;

void removeMiddle(stack<int>& s) {
    int n = s.size();
    if (n == 0) return; // empty stack, nothing to remove

    int midIndex = (n - 1) / 2; // lower middle for even size

    stack<int> temp;
    // Move elements to temp stack until we reach the middle
    for (int i = 0; i < midIndex; i++) {
        temp.push(s.top());
        s.pop();
    }

    // Remove the middle element
    s.pop();

    // Move elements back from temp stack to original stack
    while (!temp.empty()) {
        s.push(temp.top());
        temp.pop();
    }
}