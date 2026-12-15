/*
题目： 给一个栈 s 和整数 x，删除栈里所有等于 x 的元素，保持其他元素的相对顺序不变。
限制： 只能用 push/pop/top/empty，允许一个临时栈。
*/
#include <iostream>
#include <stack>
using namespace std;

void removeAllOccurrences(stack<int>& s, int x) {
    stack<int> tempStack;
    while(!s.empty()){
        if(s.top() !=x){
            tempStack.push(s.top());
        }
        s.pop();
    }
    while(!tempStack.empty()){
        s.push(tempStack.top());
        tempStack.pop();
    }
}

int main(){
    stack<int> s;
    s.push(1);
    s.push(2);
    s.push(3);
    s.push(2);
    s.push(4);
    s.push(2); // Stack is now [1, 2, 3, 2, 4, 2] (bottom to top)
    int x = 2;
    removeAllOccurrences(s, x);// Remove all occurrences of 2，now stack should be [1, 3, 4] (bottom to top)
    // Print the modified stack
    while(!s.empty()){
        cout << s.top() << " ";
        s.pop();
    }
    // Expected output: 4 3 1
    cout << endl;
    return 0;
}