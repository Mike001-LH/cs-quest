#include <iostream>
#include <stack>
using namespace std;

class QueueWithStacks {
    stack<int> s1, s2;
public:
    void enqueue(int x); 
    int dequeue();
    int front();
    bool isEmpty();
};
void QueueWithStacks::enqueue(int x) {
    s1.push(x);
}
int QueueWithStacks::dequeue() {
    if (s2.empty()) {
        while (!s1.empty()) {
            s2.push(s1.top());
            s1.pop();
        }
    }
    int frontElement = s2.top();
    s2.pop();
    return frontElement;
}
int QueueWithStacks::front() {
    if (s2.empty()) {
        while (!s1.empty()) {
            s2.push(s1.top());
            s1.pop();
        }
    }
    return s2.top();
}
bool QueueWithStacks::isEmpty() {
    return s1.empty() && s2.empty();
}