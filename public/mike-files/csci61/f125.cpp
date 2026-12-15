/*
Given a stack with elements [1, 2, 3, 4, 5] from bottom to top, write code to increment the bottom 3 elements by 10 using only stack operations.
You may use one temporary stack.
要求 / Requirements:
•	只能使用 push(), pop(), top(), empty()
•	最终栈应该是 [11, 12, 13, 4, 5] (bottom to top)

*/
#include <iostream>
#include <stack>
using namespace std;

void incrementThreeByTen(stack<int>& stk) {
    stack<int> tempStack;
    int n = 5;  // 总元素数
    int k = 3;  // 要增加的底部元素数
    int cutoff = n - k;  // = 2，前2个不加
    
    int cnt = 0;
    while(!stk.empty()) {
        int val = stk.top();
        stk.pop();
        if(cnt >= cutoff) {  // 第3, 4, 5个元素 (从top数)
            val += 10;       // 这些是从bottom数的1, 2, 3
        }
        tempStack.push(val);
        cnt++;
    }
    
    while(!tempStack.empty()) {
        stk.push(tempStack.top());
        tempStack.pop();
    }
}
int main() {
    stack<int> myStack;
    myStack.push(1);
    myStack.push(2);
    myStack.push(3);
    myStack.push(4);
    myStack.push(5); // Stack is now [1, 2, 3, 4, 5] (bottom to top)

    incrementThreeByTen(myStack);// Increment bottom 3 elements by 10

    // Print the modified stack
    stack<int> printStack;
    while(!myStack.empty()) {//
        printStack.push(myStack.top());
        myStack.pop();
    }
    while(!printStack.empty()) {
        cout << printStack.top() << " ";
        printStack.pop();
    }
    // Expected output: 11 12 13 4 5
    cout << endl;

    return 0;

}