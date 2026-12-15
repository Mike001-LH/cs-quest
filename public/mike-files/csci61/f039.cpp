/*
Q4. Queue – Reverse First K Elements

You are given a queue of integers.
Write a function that reverses the first k elements of the queue.
If the queue contains fewer than k elements, reverse the entire queue.

Example

Queue:
[1, 2, 3, 4, 5]

k = 3
Result:
[3, 2, 1, 4, 5]
Restrictions
Use only queue operations: push, pop, front, empty, size
May use one stack as temporary storage
*/
#include <iostream>
#include <queue>
#include <stack>
using namespace std;
//queue是 FIFO，stack是 LIFO，比方说 queue 是 [1, 2, 3, 4, 5]
void reverseFirstKelements(queue<int>& q, int k) {
    if (q.empty() || k <= 0) return; // No need to process if queue is empty or k is non-positive

    stack<int> tempStack;
    int n = q.size();
    int revCount = min(k, n); // In case k > n, we only reverse n elements

    // Step 1: Dequeue first k elements and push them onto the stack
    for (int i = 0; i < revCount; i++) {
        tempStack.push(q.front());
        q.pop();
    }// Now the stack has the first k elements in reverse order//比方说原本 queue 是 [1, 2, 3, 4, 5]，pop 之后 stack = [3, 2, 1] (top to bottom), queue 变成 [4, 5]

    // Step 2: Pop from stack and enqueue back to the queue
    while (!tempStack.empty()) {
        q.push(tempStack.top());
        tempStack.pop();
    }// Now the first k elements are reversed in the queue //比方说 stack = [3, 2, 1] pop 之后 queue 变成 [4, 5, 3, 2, 1]

    // Step 3: Move the remaining elements to the back of the queue to maintain order
    int remainingElements = n - revCount;//剩下的元素数量，把它们从前面移到后面
    for (int i = 0; i < remainingElements; i++) {
        q.push(q.front());//比方说 queue 是 [4, 5, 3, 2, 1]，push 4 到后面变成 [4, 5, 3, 2, 1, 4]，也就是说队尾在右边，element在队尾入队，队头在左边
        q.pop();//移除队头 4，变成 [5, 3, 2, 1, 4]
    }//从[4, 5, 3, 2, 1]变成[3, 2, 1, 4, 5]
}

int main() {
    queue<int> myQueue;
    myQueue.push(1);
    myQueue.push(2);
    myQueue.push(3);
    myQueue.push(4);
    myQueue.push(5);// Queue is now [1, 2, 3, 4, 5]

    int k = 3;
    cout << "Original Queue: ";
    queue<int> tempQueue = myQueue; // Copy to display
    while (!tempQueue.empty()) {
        cout << tempQueue.front() << " ";
        tempQueue.pop();
    }//输出原本队列
    cout << endl;

    reverseFirstKelements(myQueue, k);// Reverse first k elements

    cout << "Queue after reversing first " << k << " elements: ";
    while (!myQueue.empty()) {
        cout << myQueue.front() << " ";
        myQueue.pop();
    }//输出修改后队列：为[3, 2, 1, 4, 5]
    cout << endl;

    return 0;
}