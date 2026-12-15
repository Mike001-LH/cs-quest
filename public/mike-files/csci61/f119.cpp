/*
Problem 1: Reverse a Stack (8分)
题目： 写一个函数，使用一个临时栈反转给定栈的元素。
Example:
Input:  [1, 2, 3, 4, 5] (bottom to top)
Output: [5, 4, 3, 2, 1] (bottom to top)
要求 / Requirements:

只能使用 push(), pop(), top(), empty()
可以使用一个临时栈
修改原栈
*/
#include <iostream>
#include <stack>
using namespace std;

void reverseStack(stack<int>& s){
    stack<int> tempStack;
    while (!s.empty()){
        tempStack.push(s.top());
        s.pop();
    }
    s = tempStack;
}
int main() {
    stack<int> s;
    s.push(1);
    s.push(2);
    s.push(3);
    s.push(4);
    s.push(5);
    
    reverseStack(s);
    
    // Print result (should be 5 4 3 2 1 from top to bottom)
    while(!s.empty()) {
        cout << s.top() << " ";
        s.pop();
    }
    cout << endl;
    
    return 0;
}