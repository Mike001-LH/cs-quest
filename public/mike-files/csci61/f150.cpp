/*
minimumPlatforms的改进版本，使用priority_queue替代sort函数
实现对火车按到达时间的排序，其他逻辑保持不变

思路的话，简单点就是利用两个minheap，一个是priority_queue自动排序火车到达时间，另一个是数组实现的最小堆存储当前占用平台的火车离开时间
这样就不需要手动sort火车数组了
然后按顺序处理每辆火车，逻辑和之前一样：
1. 移除所有已离开的火车（即最小堆顶的离开时间小于等于当前火车到达时间）
2. 将当前火车的离开时间插入最小堆，表示占用一个平台
3. 更新所需的最大平台数量

*/
#include <iostream>
using namespace std;

struct Train {
    int arrival;
    int departure;
};

// 比较器：用于 priority_queue 按到达时间排序
struct CompareArrival {
    bool operator()(const Train& t1, const Train& t2) {
        // priority_queue 是最大堆，要得到最小堆需要反过来
        return t1.arrival > t2.arrival;  // 到达时间小的优先
    }
};

void minHeapify(int heap[], int size, int i) {
    int smallest = i;
    int left = 2 * i + 1;
    int right = 2 * i + 2;

    if (left < size && heap[left] < heap[smallest])
        smallest = left;
    if (right < size && heap[right] < heap[smallest])
        smallest = right;
    if (smallest != i) {
        swap(heap[i], heap[smallest]);
        minHeapify(heap, size, smallest);
    }
}

void heapifyUp(int heap[], int i) {
    while (i > 0) {
        int parent = (i - 1) / 2;
        if (heap[i] < heap[parent]) {
            swap(heap[i], heap[parent]);//交换当前节点和父节点的值
            i = parent;//将i更新为父节点索引，继续向上检查
        } else {
            break;
        }
    }
}

void insert(int heap[], int& size, int value) {
    heap[size] = value;
    heapifyUp(heap, size);
    size++;
}

void removeMin(int heap[], int& size) {
    if (size <= 0) return;
    heap[0] = heap[size - 1];
    size--;
    minHeapify(heap, size, 0);//从根节点开始恢复堆性质
}

int getMin(int heap[]) {
    return heap[0];
}

/*
minimumPlatforms函数：计算所需的最小平台数量，思路如下：
传入火车的到达和离开时间数组，以及火车数量n
步骤1：使用priority_queue按到达时间排序火车
步骤2：创建一个数组实现的最小堆，用于存储当前占用平台的火车离开时间
步骤3：对每辆火车，按顺序处理：
    步骤3a：移除所有已离开的火车（即最小堆顶的离开时间小于等于当前火车到达时间）
    步骤3b：将当前火车的离开时间插入最小堆，表示占用一个平台
    步骤3c：更新所需的最大平台数量
返回所需的最大平台数量
*/
int minimumPlatforms(int arrival[], int departure[], int n) {//n是火车数量
    // Step 1: 用 priority_queue 自动排序（替代 sort）
    priority_queue<Train, vector<Train>, CompareArrival> trainQueue;
    for (int i = 0; i < n; i++) {
        Train t;
        t.arrival = arrival[i];
        t.departure = departure[i];
        trainQueue.push(t);//将所有火车按到达时间加入优先队列
    }
    // Step 2: 创建数组实现的最小堆（存储离开时间）
    int minHeap[n];       // 最小堆数组,存储火车的离开时间
    int heapSize = 0;     // 当前占用的平台数量
    int maxPlatforms = 0; // 需要的最大平台数量

    // Step 3: 从 priority_queue 按顺序取出火车（已排序）
    while (!trainQueue.empty()) {
        Train currentTrain = trainQueue.top();//取出到达时间最早的火车
        trainQueue.pop();//将该火车从队列中移除

        int arrive = currentTrain.arrival;//当前火车的到达时间
        int depart = currentTrain.departure;//当前火车的离开时间

        // Step 3a: 移除所有已离开的火车
        while (heapSize > 0 && getMin(minHeap) <= arrive) {//如果最小堆顶的离开时间小于等于当前火车的到达时间，说明该平台已空出
            removeMin(minHeap, heapSize);//移除最小堆顶元素，表示该平台空出
        }

        // Step 3b: 当前火车占用一个平台
        insert(minHeap, heapSize, depart);//将当前火车的离开时间加入最小堆，表示占用一个平台

        // Step 3c: 更新最大平台数量
        if (heapSize > maxPlatforms) {//如果当前占用的平台数量大于记录的最大值，更新最大值
            maxPlatforms = heapSize;
        }
    }
    return maxPlatforms;
}

int main() {
    int arrival[] = {9, 11, 13, 10, 15};
    int departure[] = {12, 14, 16, 15, 7};
    int n = sizeof(arrival) / sizeof(arrival[0]);
    int result = minimumPlatforms(arrival, departure, n);
    cout << "Minimum number of platforms required: " << result << endl;
    return 0;
}

/*
代码执行过程：
阶段1: 建立 trainQueue
    trainQueue 内容（按到达时间排序）:
    Train(arrival=9, departure=12)
    Train(arrival=10, departure=15)
    Train(arrival=11, departure=14)
    Train(arrival=13, departure=16)
    Train(arrival=15, departure=7)
阶段2: 处理每辆火车
    处理 Train(arrival=9, departure=12):
        minHeap 为空，无需移除
        插入离开时间12，minHeap=[12]
        maxPlatforms 更新为1
    处理 Train(arrival=10, departure=15):
        minHeap 顶部12 > 10，无需移除
        插入离开时间15，minHeap=[12, 15]
        maxPlatforms 更新为2
    处理 Train(arrival=11, departure=14):
        minHeap 顶部12 > 11，无需移除
        插入离开时间14，minHeap=[12, 15, 14]
        maxPlatforms 更新为3
    处理 Train(arrival=13, departure=16):
        minHeap 顶部12 <= 13，移除12，minHeap=[14, 15]
        插入离开时间16，minHeap=[14, 15, 16]
        maxPlatforms 保持为3
    处理 Train(arrival=15, departure=7):
        minHeap 顶部14 <= 15，移除14，minHeap=[15, 16]
        插入离开时间7，minHeap=[7, 16, 15]
        maxPlatforms 保持为3
最终结果:
    需要的最小平台数量为 3
*/