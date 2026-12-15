#include <iostream>
#include <queue>
#include <stack>
using namespace std;

void reverseFirstK(queue<int>& q, int k) {
    // Write your code here:
    stack<int> tempStack;
    int lastCount = q.size() - k;
    for(int i = 0; i < k; i++) {
        tempStack.push(q.front());
        q.pop();
    }
    while(!tempStack.empty()) {
        q.push(tempStack.top());
        tempStack.pop();
    }
    for(int i = 0; i < lastCount; i++) {
        q.push(q.front());
        q.pop();
    }
}

int main() {
    queue<int> q;
    q.push(1);
    q.push(2);
    q.push(3);
    q.push(4);
    q.push(5);
    
    reverseFirstK(q, 3);
    
    // Print result (should be 3 2 1 4 5)
    while(!q.empty()) {
        cout << q.front() << " ";
        q.pop();
    }
    cout << endl;
    
    return 0;
}