/*
Simulate the hot potato game using a queue. 
Given n people and a number k, remove every k-th person until one remains.
中文: 使用队列模拟热土豆游戏。给定 n 个人和数字 k，每次移除第 k 个人，直到只剩一个人。
测试用例:
n=5, k=2 → 最后剩下的人的编号
*/
#include <iostream>
#include <queue>
using namespace std;

int hotPotato(int n, int k){//n is number of people, k is the count for elimination
    queue<int> q;
    // Initialize the queue with people numbered from 1 to n
    for(int i = 1; i <= n; i++){
        q.push(i);
    }
    while(q.size() > 1){//while more than one person remains
        // Move the first k-1 people to the back of the queue
        for (int i = 1; i < k; i++) {
            int person = q.front();// Get the person at the front
            q.pop();// Remove them from the front
            q.push(person);// Add them to the back of the queue
        }
        // Remove the k-th person
        q.pop();//pop掉头部元素，也就是第k个人
    }
    return q.front(); // Return the last remaining person's number
}

int main() {
    int n, k;
    cout << "Enter number of people (n): ";
    cin >> n;
    cout << "Enter the count for elimination (k): ";
    cin >> k;
    int winner = hotPotato(n, k);
    cout << "The last remaining person is number: " << winner << endl;
    return 0;
}
//example:
//Input: n=5, k=2
//Output: The last remaining person is number: 3
//Explanation of example:
//Initial queue: [1, 2, 3, 4, 5]

/*
第 1 轮
k = 2 → 移动 1 个，删 1 个

move 1：
pop 1 → push 1
队列: [2, 3, 4, 5, 1]

pop（淘汰）：
pop 2
队列: [3, 4, 5, 1]


第 2 轮
move 1：
pop 3 → push 3
[4, 5, 1, 3]

pop：
pop 4
[5, 1, 3]


第 3 轮
move 1：
pop 5 → push 5
[1, 3, 5]
pop：
pop 1
[3, 5]


第 4 轮
move 1：
pop 3 → push 3
[5, 3]
pop：
pop 5
[3]
最后剩下的人是编号 3
*/