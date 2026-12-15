#include <iostream>
#include <queue>
using namespace std;

int minAssistants(int start[], int end[], int n) {
    for (int i = 0; i < n; i++) {// 冒泡排序会议时间，按照开始时间排序，从小到大
        for (int j = i + 1; j < n-i-1; j++) {
            if (start[j] > start[j+1]) {
                int tempStart = start[j];
                start[j] = start[j+1];
                start[j+1] = tempStart;
                int tempEnd = end[j];
                end[j] = end[j+1];
                end[j+1] = tempEnd;
            }
        }
    }
    priority_queue<int, vector<int>, greater<int>> pq; // 最小堆
    int assistants = 0;
    for (int i = 0; i < n; i++) {
        if(!pq.empty() && pq.top() <= start[i]) {// 如果最早结束的会议时间小于等于当前会议的开始时间，说明可以复用一个助理
            pq.pop(); // 复用一个助理
        } else {
            assistants++; // 需要一个新的助理
        }
        pq.push(end[i]); // 将当前会议的结束时间加入堆中
    }
    return assistants;
}

int main() {
    int start[] = {4, 1, 6, 2};
    int end[] = {7, 5, 8, 4};
    int n = (int)(sizeof(start) / sizeof(start[0]));
    int assistants = minAssistants(start, end, n);
    cout << assistants; // 输出：2
    return 0;
}
/*
代码执行过程如下：
1. 首先对会议的开始时间进行排序，同时保持结束时间的对应关系。
   排序后，会议的开始时间和结束时间分别为：
   start: [1, 2, 4, 6]
   end:   [5, 4, 7, 8]
2. 使用一个最小堆来跟踪当前正在使用的助理的结束时间。
3. 遍历排序后的会议时间：
    - 会议1（开始时间1，结束时间5）：堆为空，分配一个助理，堆中加入结束时间5。
    - 会议2（开始时间2，结束时间4）：堆中最早结束的会议时间是5，2 < 5，说明需要一个新的助理，堆中加入结束时间4。
    - 会议3（开始时间4，结束时间7）：堆中最早结束的会议时间是4，4 <= 4，说明可以复用一个助理，堆中弹出4，加入结束时间7。
    - 会议4（开始时间6，结束时间8）：堆中最早结束的会议时间是5，6 > 5，说明可以复用一个助理，堆中弹出5，加入结束时间8。
4. 最终需要的助理数量为2。
*/