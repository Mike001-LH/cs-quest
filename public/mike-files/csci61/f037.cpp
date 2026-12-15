#include <iostream>
#include <queue>
using namespace std;
//逻辑是：使用两个队列q1和q2，q1用于存储栈元素，q2作为辅助队列存储临时元素。当进行pop或top操作时，将q1中的前n-1个元素移到q2中，然后对最后一个元素进行相应操作，最后交换q1和q2的名字以保持栈的状态。
//比方说：
//push(1): q1={1}, q2={}
//push(2): q1={1,2}, q2={}
//push(3): q1={1,2,3}, q2={}
//top(): 将1和2移到q2，得到q1={3}, q2={1,2}，top元素是3，然后将3也移到q2，最后交换q1和q2的名字，得到q1={1,2,3}, q2={}
//pop(): 将1和2移到q2，得到q1={3}, q2={1,2}，弹出3，最后交换q1和q2的名字，得到q1={1,2}, q2={}
class StackWithQueues {
    queue<int> q1, q2;//q1用于存储栈元素，q2作为辅助队列存储临时元素
public:
    void push(int x);
    void pop();
    int top();
};

void StackWithQueues::push(int x) {
    q1.push(x);
}

void StackWithQueues::pop() {
    while (q1.size() > 1) {
        q2.push(q1.front());//将q1的前n-1个元素移到q2中
        q1.pop();
    }
    q1.pop();//将q1的最后一个元素移出
    swap(q1, q2); // Swap the names of the two queues
}

int StackWithQueues::top() {
    while (q1.size() > 1) {
        q2.push(q1.front());//将q1的前n-1个元素移到q2中
        q1.pop();//将q1的前n-1个元素移出
    }
    int topElement = q1.front(); // Get the last element which is the "top" of the stack
    q2.push(topElement); // Push it to q2 to maintain stack state
    q1.pop();//将q1的最后一个元素移出
    swap(q1, q2); // Swap the names of the two queues
    return topElement;
}

int main() {
    StackWithQueues myStack;
    myStack.push(10);
    myStack.push(20);
    myStack.push(30);
    cout << "Top element: " << myStack.top() << endl; // Should print 30
    myStack.pop();
    cout << "Top element after pop: " << myStack.top() << endl; // Should print 20
    return 0;
}   