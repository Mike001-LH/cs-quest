#include <iostream>
#include <queue>
using namespace std;

int main() {
    queue<int> pidQ;     //process id
    queue<int> timeQ;    //remaining execution time

    pidQ.push(1); timeQ.push(5);
    pidQ.push(2); timeQ.push(3);
    pidQ.push(3); timeQ.push(7); //initially, timeSlice = 2, pidQ = [1, 2, 3], timeQ = [5, 3, 7]

    int timeSlice = 2; // 时间片长度

    while(!timeQ.empty()) {
        int current = timeQ.front();
        int ID = pidQ.front();
        if (current > timeSlice) {
            cout << "Process " << ID << " runs for " << timeSlice << " units. (remaining time = " << current - timeSlice << "and is packed back to the queue)" << endl;
            int remaining = current - timeSlice;
            pidQ.pop(); 
            timeQ.pop();
            pidQ.push(ID); 
            timeQ.push(remaining);
            continue;
        }
        else if (current > 0) {
            cout << "Process " << ID << " runs for " << current << " units and finishes." << endl;
            pidQ.pop(); 
            timeQ.pop();
            continue;
        }
        pidQ.pop(); 
        timeQ.pop();
    }
}
/*
代码执行过程如下：
1. 初始状态：timeSlice = 2, pidQ = [1, 2, 3], timeQ = [5, 3, 7]
2. 进程1运行：Process 1 runs for 2 units. (remaining time = 3 and is packed back to the queue)
   更新后：pidQ = [2, 3, 1], timeQ = [3, 7, 3]
3. 进程2运行：Process 2 runs for 2 units. (remaining time = 1 and is packed back to the queue)
   更新后：pidQ = [3, 1, 2], timeQ = [7, 3, 1]
4. 进程3运行：Process 3 runs for 2 units. (remaining time = 5 and is packed back to the queue)
   更新后：pidQ = [1, 2, 3], timeQ = [3, 1, 5]
5. 进程1运行：Process 1 runs for 2 units. (remaining time = 1 and is packed back to the queue)
   更新后：pidQ = [2, 3, 1], timeQ = [1, 5, 1]
6. 进程2运行：Process 2 runs for 1 units and finishes.
   更新后：pidQ = [3, 1], timeQ = [5, 1]
7. 进程3运行：Process 3 runs for 2 units. (remaining time = 3 and is packed back to the queue)
   更新后：pidQ = [1, 3], timeQ = [1, 3]
8. 进程1运行：Process 1 runs for 1 units and finishes.
   更新后：pidQ = [3], timeQ = [3]
9. 进程3运行：Process 3 runs for 2 units. (remaining time = 1 and is packed back to the queue)
   更新后：pidQ = [3], timeQ = [1]
10. 进程3运行：Process 3 runs for 1 units and finishes.
    更新后：pidQ = [], timeQ = []
最终输出：
Process 1 runs for 2 units. (remaining time = 3 and is packed back to the queue)
Process 2 runs for 2 units. (remaining time = 1 and is packed back to the queue)
Process 3 runs for 2 units. (remaining time = 5 and is packed back to the queue)
Process 1 runs for 2 units. (remaining time = 1 and is packed back to the queue)
Process 2 runs for 1 units and finishes.
Process 3 runs for 2 units. (remaining time = 3 and is packed back to the queue)
Process 1 runs for 1 units and finishes.
Process 3 runs for 2 units. (remaining time = 1 and is packed back to the queue)
Process 3 runs for 1 units and finishes.
*/