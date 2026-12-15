#include <iostream>
#include <queue>
using namespace std;

void interleaveQueue(queue<int>& q) {
    // Write your code here:
    int n = q.size();
    int halfSize = n / 2;
    queue<int> firstHalf;
    for (int i = 0; i < halfSize; i++) {
        firstHalf.push(q.front());
        q.pop();
    }
    while(!firstHalf.empty()) {
        q.push(firstHalf.front());//将前半部分元素重新加入队列
        firstHalf.pop();
        q.push(q.front());//将后半部分元素交叉前半部分加入队列
        q.pop();
    }
}

int main() {
    queue<int> q;
    for(int i = 1; i <= 6; i++) {
        q.push(i);
    }
    
    interleaveQueue(q);
    
    // Print result (should be 1 4 2 5 3 6)
    while(!q.empty()) {
        cout << q.front() << " ";
        q.pop();
    }
    cout << endl;
    
    return 0;
}
