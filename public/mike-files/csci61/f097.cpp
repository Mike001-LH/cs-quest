/*
数据流逐个输入整数，每一步返回当前 median（奇数个取中间，偶数个取两个中间的平均值，返回 double）。
要求：用两个 heap：
maxHeap 存较小的一半
minHeap 存较大的一半
*/
#include <iostream>
#include <queue>
using namespace std;

void MaxHeapifyDown(int arr[], int n, int i) {
    int largest = i;
    int left = 2 * i + 1;
    int right = 2 * i + 2;
    if (left < n && arr[left] > arr[largest]) {
        largest = left;
    }
    if (right < n && arr[right] > arr[largest]) {
        largest = right;
    }
    if (largest != i) {
        swap(arr[i], arr[largest]);
        MaxHeapifyDown(arr, n, largest);//往下递归调整，确保子树也是最大堆
    }
}
void buildMaxHeap(int arr[], int n) {
    for (int i = n / 2 - 1; i >= 0; i--) {//从最后一个非叶节点开始往前遍历heapify
        MaxHeapifyDown(arr, n, i);
    }
}
void MaxHeapifyUp(int arr[], int i) {
    while (i > 0) {
        int parent = (i - 1) / 2;
        if (arr[i] > arr[parent]) {
            swap(arr[i], arr[parent]);
            i = parent;
        } else {
            break;//已经满足最大堆性质，停止调整
        }
    }
}
void MinHeapifyDown(int arr[], int n, int i) {
    int smallest = i;
    int left = 2 * i + 1;
    int right = 2 * i + 2;
    if (left < n && arr[left] < arr[smallest]) {
        smallest = left;
    }
    if (right < n && arr[right] < arr[smallest]) {
        smallest = right;
    }
    if (smallest != i) {
        swap(arr[i], arr[smallest]);
        MinHeapifyDown(arr, n, smallest);//往下递归调整，继续堆化，确保子树也是最小堆
    }
}
void buildMinHeap(int arr[], int n) {
    for (int i = n / 2 - 1; i >= 0; i--) {//从最后一个非叶节点开始往前遍历heapify
        MinHeapifyDown(arr, n, i);
    }
}
void MinHeapifyUp(int arr[], int i) {
    while (i > 0) {
        int parent = (i - 1) / 2;
        if (arr[i] < arr[parent]) {
            swap(arr[i], arr[parent]);
            i = parent;
        } else {
            break;//已经满足最小堆性质，停止调整
        }
    }
}
void maxPush(int arr[], int& n, int value) {//n是当前堆大小
    arr[n] = value;//把新值放在堆的最后
    n++;//堆大小加1
    MaxHeapifyUp(arr, n - 1);//从最后一个位置往上调整，n - 1是新插入元素的索引
}
void minPush(int arr[], int& n, int value) {
    arr[n] = value;
    n++;
    MinHeapifyUp(arr, n - 1);//从最后一个位置往上调整，n - 1是新插入元素的索引
}
int maxTop(int arr[]) {
    return arr[0];//最大堆堆顶元素是最大值
}
int minTop(int arr[]) {
    return arr[0];//最小堆堆顶元素是最小值
}
void maxPop(int arr[], int& n) {//仅用于删除堆顶元素，不返回值
    arr[0] = arr[n - 1];//把最后一个元素放到堆顶
    n--;//堆大小减1
    MaxHeapifyDown(arr, n, 0);//从堆顶开始往下调整
}
void minPop(int arr[], int& n) {//仅用于删除堆顶元素，不返回值
    arr[0] = arr[n - 1];
    n--;
    MinHeapifyDown(arr, n, 0);//从堆顶开始往下调整
}

int maxPopValue(int arr[], int& n) {
    int ret = arr[0];//保存堆顶元素
    maxPop(arr, n);//删除堆顶元素并调整堆
    return ret;//返回堆顶元素值
}

int minPopValue(int arr[], int& n) {
    int ret = arr[0];//保存堆顶元素
    minPop(arr, n);//删除堆顶元素并调整堆
    return ret;//返回堆顶元素值
}

void addNum(int num, int maxHeap[], int& maxSize, int minHeap[], int& minSize) {
    //先把新数字放到合适的堆中
    if (maxSize == 0 || num <= maxTop(maxHeap)){//如果maxHeap为空，或者新数字小于等于maxHeap堆顶
        maxPush(maxHeap, maxSize, num);
    } else {//否则放到minHeap
        minPush(minHeap, minSize, num);
    }
    //然后调整两个堆的大小，使得maxHeap的大小等于minHeap的大小，或者比minHeap大1
    if (maxSize > minSize + 1) {//maxHeap比minHeap大超过1
        int value = maxPopValue(maxHeap, maxSize);//从maxHeap弹出堆顶元素
        minPush(minHeap, minSize, value);//放到minHeap中
    } else if (minSize > maxSize) {//minHeap比maxHeap大
        int value = minPopValue(minHeap, minSize);//从minHeap弹出堆顶元素
        maxPush(maxHeap, maxSize, value);//放到maxHeap中
    }
}

double getMedian(int maxHeap[], int maxSize, int minHeap[], int minSize) {
    if (maxSize == 0 && minSize == 0) return 0.0; // 空数据流保护（看你题目需不需要）

    if (maxSize == minSize) {
        // 偶数个：两个中间值平均
        return (maxTop(maxHeap) + minTop(minHeap)) / 2.0;
    } else {
        // 奇数个：maxHeap 多一个，median 就是 maxHeap 顶
        return (double)maxTop(maxHeap);
    }
}