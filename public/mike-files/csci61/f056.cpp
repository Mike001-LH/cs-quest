#include<iostream>
#include<stack>
using namespace std;
// Queue implementation using two stacks:
//思路：使用两个栈s1和s2，s1用于入队操作，s2用于出队操作。当s2为空时，将s1中的元素全部弹出并压入s2中，这样s2的栈顶元素就是队列的队首元素。
//比如：原本入队顺序是1,2,3,4（1最先入队），s1中元素顺序是4,3,2,1<-top，弹出并压入s2后，s2中元素顺序是1,2,3,4<-top，这样就实现了队列的先进先出效果。
class QueueWithStacks {
    stack<int> s1, s2;
public:
    QueueWithStacks() {};
    void enqueue(int x);
    int dequeue();
    int front();
    bool isEmpty();
};

void QueueWithStacks::enqueue(int x) {
    s1.push(x);
}

int QueueWithStacks::dequeue() {
    if(isEmpty()) {//isEmpty函数判断两个栈是否都为空
        throw runtime_error("Queue is empty. Cannot dequeue.");
    }
    if (s2.empty()) {
        while (!s1.empty()) {//将s1中的元素全部弹出并压入s2中，实现顺序反转，比方说s1中元素顺序是1,2,3<-top,则s2中元素顺序是 3,2,1<-top
            s2.push(s1.top());
            s1.pop();
        }
    }
    int frontElement = s2.top();//获取栈顶元素，比如说这里是1
    s2.pop();//弹出栈顶元素
    return frontElement;//返回队首元素
}

int QueueWithStacks::front() {
    if(isEmpty()) {//isEmpty函数判断两个栈是否都为空
        throw runtime_error("Queue is empty. Cannot dequeue.");
    }
    if (s2.empty()) {
        while (!s1.empty()) {
            s2.push(s1.top());
            s1.pop();
        }
    }
    return s2.top();//返回栈顶元素，即队首元素
}

bool QueueWithStacks::isEmpty() {
    return s1.empty() && s2.empty();
}