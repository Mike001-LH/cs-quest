#include <iostream>
#include <stack>
using namespace std;

class MinStack {
private:
    stack<int> mainStack;
    stack<int> minStack;  // 存储当前最小值
    
public:
    void push(int val) {
        // Write your code here:
        mainStack.push(val);
        if (minStack.empty() || val <= minStack.top()) {
            minStack.push(val);
        }
    }
    
    void pop() {
        // Write your code here:
        if(mainStack.empty()) {
            return; // Stack is empty, nothing to pop
        }
        int topVal = mainStack.top();
        mainStack.pop();
        if (!minStack.empty() && topVal == minStack.top()) {
            minStack.pop();
        }
    }
    
    int top() {
        // Write your code here:
        if(mainStack.empty()) {return -1;} // Stack is empty
        return mainStack.top();
    }
    
    int getMin() {
        // Write your code here:
        if(minStack.empty()) {return -1;} // Stack is empty
        return minStack.top();
    }
};

int main() {
    MinStack s;
    s.push(5);
    s.push(3);
    s.push(7);
    s.push(1);
    
    cout << "Min: " << s.getMin() << endl;  // 1
    s.pop();
    cout << "Min: " << s.getMin() << endl;  // 3
    s.pop();
    cout << "Min: " << s.getMin() << endl;  // 3
    
    return 0;
}
