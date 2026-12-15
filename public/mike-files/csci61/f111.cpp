#include <iostream>
#include <algorithm>
using namespace std;

// ============ Min Heap 基础函数 ============
void swap(int& a, int& b) {
    int temp = a;
    a = b;
    b = temp;
}

void heapify(int arr[], int n, int i) {
    int smallest = i;           // 初始化 smallest 为根
    int left = 2 * i + 1;       // 左孩子索引
    int right = 2 * i + 2;      // 右孩子索引
    
    // 如果左孩子比根小
    if (left < n && arr[left] < arr[smallest])
        smallest = left;
    
    // 如果右孩子比当前 smallest 还小
    if (right < n && arr[right] < arr[smallest])
        smallest = right;
    
    // 如果 smallest 不是根
    if (smallest != i) {
        swap(arr[i], arr[smallest]);
        
        // 递归地 heapify 受影响的子树
        heapify(arr, n, smallest);
    }
}

void buildMinHeap(int arr[], int n) {
    // 从最后一个非叶子节点开始，向上 heapify 所有子树
    for (int i = n / 2 - 1; i >= 0; i--) {
        heapify(arr, n, i);
    }
}

// ============ Min Heap 插入操作 ============
void heapInsert(int arr[], int& heapSize, int value) {
    // 在末尾插入新值
    arr[heapSize] = value;
    int i = heapSize;
    heapSize++;
    
    // 向上调整（heapify up）
    while (i > 0) {
        int parent = (i - 1) / 2;
        if (arr[i] < arr[parent]) {
            swap(arr[i], arr[parent]);
            i = parent;
        } else {
            break;
        }
    }
}

// ============ Min Heap 删除最小值操作 ============
int heapExtractMin(int arr[], int& heapSize) {
    if (heapSize <= 0) {
        return -1; // 错误：heap 为空
    }
    
    int minValue = arr[0];
    
    // 把最后一个元素移到根
    arr[0] = arr[heapSize - 1];
    heapSize--;
    
    // 向下调整
    if (heapSize > 0) {
        heapify(arr, heapSize, 0);
    }
    
    return minValue;
}

// ============ 打印数组（调试用）============
void printArray(int arr[], int n) {
    for (int i = 0; i < n; i++) {
        cout << arr[i] << " ";
    }
    cout << endl;
}

// ============ 火车站台问题 ============
struct Train {
    int arrival;
    int departure;
};

// 比较函数：按到达时间排序
bool compareTrains(Train a, Train b) {
    return a.arrival < b.arrival;
}

int minPlatforms(int arrivals[], int departures[], int n) {
    // Step 1: 创建火车数组并排序
    Train trains[100]; // 假设最多 100 辆火车
    for (int i = 0; i < n; i++) {
        trains[i].arrival = arrivals[i];
        trains[i].departure = departures[i];
    }
    
    // 按到达时间排序
    sort(trains, trains + n, compareTrains);
    
    cout << "\n排序后的火车:" << endl;
    for (int i = 0; i < n; i++) {
        cout << "Train " << i << ": 到达=" << trains[i].arrival 
             << ", 离开=" << trains[i].departure << endl;
    }
    cout << endl;
    
    // Step 2: 用 min heap 追踪站台的离开时间
    int heap[100];     // heap 数组
    int heapSize = 0;  // 当前 heap 大小
    int maxPlatforms = 0;
    
    // Step 3: 按到达顺序处理每辆火车
    cout << "=== 处理过程 ===" << endl << endl;
    
    for (int i = 0; i < n; i++) {
        int arrival = trains[i].arrival;
        int departure = trains[i].departure;
        
        cout << "Train " << i << " (到达=" << arrival 
             << ", 离开=" << departure << "):" << endl;
        
        // 移除所有已经离开的火车
        while (heapSize > 0 && heap[0] <= arrival) {
            int departureTime = heapExtractMin(heap, heapSize);
            cout << "  - 释放站台 (离开时间=" << departureTime << ")" << endl;
        }
        
        // 当前火车占用一个站台
        heapInsert(heap, heapSize, departure);
        cout << "  - 占用站台 (将在 " << departure << " 离开)" << endl;
        
        // 打印当前 heap
        cout << "  - 当前站台数 = " << heapSize << ", Heap: ";
        printArray(heap, heapSize);
        
        // 更新最大站台数
        if (heapSize > maxPlatforms) {
            maxPlatforms = heapSize;
        }
        
        cout << endl;
    }
    
    return maxPlatforms;
}

int main() {
    int arrivals[] = {9, 11, 13, 10, 5};
    int departures[] = {12, 14, 16, 15, 7};
    int n = 5;
    
    cout << "输入:" << endl;
    cout << "Arrivals   = {";
    for (int i = 0; i < n; i++) {
        cout << arrivals[i];
        if (i < n - 1) cout << ", ";
    }
    cout << "}" << endl;
    
    cout << "Departures = {";
    for (int i = 0; i < n; i++) {
        cout << departures[i];
        if (i < n - 1) cout << ", ";
    }
    cout << "}" << endl;
    
    int result = minPlatforms(arrivals, departures, n);
    
    cout << "==============================" << endl;
    cout << "最少需要的站台数: " << result << endl;
    cout << "==============================" << endl;
    
    return 0;
}