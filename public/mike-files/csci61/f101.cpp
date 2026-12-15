#include <iostream>
#include <stack>
using namespace std;

class MyQueue {
private:
    stack<int> in, out;
public:
    void push(int x) {
        in.push(x);
    }
    int pop() {
        if(out.empty()) {//如果 out 为空
            while(!in.empty()) {
                out.push(in.top());//将in栈的元素倒入out栈
                in.pop();//弹出in栈顶元素
            }
        }
        int topElement = out.top();
        out.pop();//弹出out栈顶元素
        return topElement;
    }
    int front() {
        //这个if语句是将 in 栈的元素倒入 out 栈，这样就可以反转过来以便获取队首元素
        if (out.empty()) {
            while (!in.empty()) {
                out.push(in.top());
                in.pop();
            }
        }
        return out.top();
    }
    bool empty() const {
        return in.empty() && out.empty();
    }
};