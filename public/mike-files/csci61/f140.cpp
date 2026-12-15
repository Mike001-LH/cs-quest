/*
STACKS + QUEUES
Q1. Stack with Increment Operation

You are given a stack of integers. Your task is to write code that increments the bottom k elements of the stack by a value v.

If the stack contains fewer than k elements, then all elements in the stack should be incremented.

Example:

If the stack contains the elements [1, 2, 3] from bottom to top, and you increment the bottom k = 2 elements by v = 10, the stack should become:

[11, 12, 3]


Subsequent pop operations should return:

3, then 12, then 11


Restrictions:

You are restricted to using only standard stack operations:

push

pop

top

empty

size

You may use at most one temporary data structure to assist your solution.*/
#include <iostream>
#include <stack>
#include <vector>
using namespace std;

void incrementBottomK(stack<int>& s, int k, int v) {//increments bottom k elements of stack s by value v
    int n = s.size();//n是 stack size
    int incCount = min(k, n);//k不能超过 n，所以取 min(k, n)

    vector<int> arr;
    arr.reserve(n);

    // 1) pop all into array: arr[0] is old top, arr[n-1] is old bottom
    while (!s.empty()) {
        arr.push_back(s.top());
        s.pop();
    }//比方说原本 stack 是 [1, 2, 3]，pop 之后 arr = [3, 2, 1]

    // 2) increment bottom k => increment last k elements in arr
    for (int i = n - incCount; i < n; i++) {
        arr[i] += v;
    }//比方说 k = 2, v = 10, arr 变成 [3, 12, 11]

    // 3) push back to stack in reverse to restore original order
    for (int i = n - 1; i >= 0; i--) {
        s.push(arr[i]);
    }//从尾部塞回去，最后 stack 变成 [11, 12, 3]
}

int main() {
    stack<int> s;
    s.push(1);
    s.push(2);
    s.push(3);// Stack is now [1, 2, 3] from bottom to top

    incrementBottomK(s, 2, 10);// Increment bottom 2 elements by 10

    while (!s.empty()) {
        cout << s.top() << " ";// Should print: 3 12 11
        s.pop();
    }
    return 0;
}
