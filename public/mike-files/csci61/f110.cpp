#include <iostream>
#include <queue>
using namespace std;

void seperateEvenAndOdd(queue<int>& q) {
    queue<int> evenQueue;
    queue<int> oddQueue;

    while (!q.empty()) {
        int num = q.front();
        q.pop();
        if (num % 2 == 0) {
            evenQueue.push(num);
        } else {
            oddQueue.push(num);
        }
    }
    //now put even numbers at front, odd numbers at back
    while (!evenQueue.empty()) {
        q.push(evenQueue.front());
        evenQueue.pop();
    }
    while (!oddQueue.empty()) {
        q.push(oddQueue.front());
        oddQueue.pop();
    }
}