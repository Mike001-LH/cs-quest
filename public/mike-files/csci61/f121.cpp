#include <iostream>
#include <queue>
using namespace std;

class StackUsingQueues {
private:
    queue<int> q1;
    queue<int> q2;
    
public:
    void push(int x) {
        // Write your code here:
        q1.push(x);
    }
    
    int pop() {
        // Write your code here:
        if(q1.empty()) {
            return -1; // Stack is empty
        }
        //把前n-1个元素从q1移到q2
        while(q1.size() > 1) {
            q2.push(q1.front());
            q1.pop();
        }
        //现在q1只剩下最后一个元素，就是栈顶元素
        int topVal = q1.front();
        q1.pop(); //弹出栈顶元素
        //交换q1和q2，使得q1总是包含栈元素
        queue<int> temp = q1;
        q1 = q2;
        q2 = temp;
        return topVal;
    }
    
    int top() {
        // Write your code here:
        if(q1.empty()) {
            return -1; // Stack is empty
        }
        //把前n-1个元素从q1移到q2
        while(q1.size() > 1) {
            q2.push(q1.front());
            q1.pop();
        }
        //现在q1只剩下最后一个元素，就是栈顶元素
        int topVal = q1.front();
        q2.push(topVal); //把栈顶元素也放到q2中
        q1.pop(); //弹出栈顶元素
        //交换q1和q2，使得q1总是包含栈元素
        queue<int> temp = q1;
        q1 = q2;
        q2 = temp;
        return topVal;
    }
    
    bool empty() {
        return q1.empty() && q2.empty();
    }
};

int main() {
    StackUsingQueues s;
    s.push(1);
    s.push(2);
    s.push(3);
    
    cout << s.top() << endl;  // 3
    cout << s.pop() << endl;  // 3
    cout << s.top() << endl;  // 2
    
    return 0;
}
