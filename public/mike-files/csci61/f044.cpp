/*
题目： 把队列向右旋转 k 步。
例：[1 2 3 4 5], k=2 → [4 5 1 2 3]
限制： 只能用 queue 基本操作（允许一个临时变量，不允许额外容器）。
*/
#include <iostream>
#include <queue>
using namespace std;
void rotateRight(queue<int>& q, int k) {//[1 2 3 4 5], k=2
    // TODO
    // 方法：先反转整个队列，再反转前 k 个元素，最后反转后面 n-k 个元素
    //if (q.empty()) return;
    // int cut = q.size() - k % q.size();//cut=5-2=3
    // queue<int> tempQueue;
    // for(int i = 0; i < cut; i++) {//压入1 2 3
    //     tempQueue.push(q.front());
    //     q.pop();
    // }//tempQueue:1 2 3; q:4 5
    // while(!tempQueue.empty()) {//压入4 5 1 2 3
    //     q.push(tempQueue.front());
    //     tempQueue.pop();
    // }
    
    // 优化：直接旋转 k 次
    if (q.empty()) return;
    int cut = q.size() - k % q.size();
    for(int i = 0; i < cut; i++) {
        q.push(q.front());
        q.pop();
    }
}
    
