#include <iostream>
#include <stack>
#include <string>
using namespace std;

void compressAdjacent(stack<int>& s) {
    // TODO
    stack<int> tempStack;
    if(s.empty()) {
        return;
    }
    else{
        while(!s.empty()) {
            int current = s.top();
            s.pop();
            while(!s.empty() && s.top() == current) {
                s.pop();
            }
            tempStack.push(current);
        }
    }
    while(!tempStack.empty()) {
        s.push(tempStack.top());
        tempStack.pop();
    }
}

int main() {
    stack<int> s;
    s.push(1);
    s.push(1);
    s.push(2);
    s.push(3);
    s.push(3);
    s.push(3);
    s.push(4); // Stack is now [1, 1, 2, 3, 3, 3, 4] (bottom to top)

    compressAdjacent(s);// Now stack should be [1, 2, 3, 4] (bottom to top)

    // Print the modified stack
    stack<int> printStack;
    while(!s.empty()){
        printStack.push(s.top());
        s.pop();
    }
    while(!printStack.empty()){
        cout << printStack.top() << " ";
        printStack.pop();
    }
    // Expected output: 1 2 3 4
    cout << endl;
    return 0;
}