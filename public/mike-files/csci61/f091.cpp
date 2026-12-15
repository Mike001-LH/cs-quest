#include <iostream>
#include <string>
#include <queue>
using namespace std;

// ---------- Max Heap helpers ----------
void heapifyDownMax(int arr[], int n, int i) {
    int largest = i;
    int left = 2*i + 1;
    int right = 2*i + 2;

    if (left < n && arr[left] > arr[largest]) largest = left;
    if (right < n && arr[right] > arr[largest]) largest = right;

    if (largest != i) {
        swap(arr[i], arr[largest]);
        heapifyDownMax(arr, n, largest);
    }
}

void buildMaxHeap(int arr[], int n) {
    for (int i = n/2 - 1; i >= 0; i--) {
        heapifyDownMax(arr, n, i);
    }
}

// ---------- Min Heap helpers ----------
void heapifyDownMin(int arr[], int n, int i) {
    int smallest = i;
    int left = 2*i + 1;
    int right = 2*i + 2;

    if (left < n && arr[left] < arr[smallest]) smallest = left;
    if (right < n && arr[right] < arr[smallest]) smallest = right;

    if (smallest != i) {
        swap(arr[i], arr[smallest]);
        heapifyDownMin(arr, n, smallest);
    }
}

void buildMinHeap(int arr[], int n) {
    for (int i = n/2 - 1; i >= 0; i--) {
        heapifyDownMin(arr, n, i);
    }
}

/*
给定一个整数数组 arr 和整数 k，返回数组中 第 k 大的元素。
必须使用 Max Heap。
🔑 要求
先 build max heap
连续删除堆顶 k-1 次
返回当前堆顶
*/
int kthLargest(int arr[], int n, int k){
    if (k < 1 || k > n) {//如果 k 不合法，返回 -1
        return -1; // Invalid k
    }
    buildMaxHeap(arr, n);//先 build max heap，arr 变成一个最大堆，堆顶元素是数组中最大的元素
    // 删除堆顶 k-1 次，每次删除后堆顶元素就是当前最大的元素，所以我们需要删除 k-1 次，最后一次删除后堆顶就是第 k 大的元素
    for (int i = 0; i < k - 1; i++) {
        swap(arr[0], arr[n - 1]);//把堆顶元素和当前堆的最后一个元素交换
        n--;//堆的大小减1，相当于删除了原来的堆顶元素
        heapifyDownMax(arr, n, 0);//重新堆化，堆的大小减1
    }
    return arr[0];//返回当前堆顶元素，即第 k 大的元素
}

//Heap Sort 升序（Max Heap）
void heapSort(int arr[], int n) {
    buildMaxHeap(arr, n);//先把数组构建成一个最大堆，堆顶元素是数组中最大的元素
    for (int i = n - 1; i > 0; i--) {//从数组的最后一个元素开始，依次把堆顶元素交换到数组的末尾，然后重新堆化剩余的元素
        swap(arr[0], arr[i]);//把堆顶元素和当前数组的最后一个元素交换
        heapifyDownMax(arr, i, 0);//从堆顶开始重新堆化
    }
}

void printTopK(int arr[], int n, int k) {
    if (k < 1 || k > n) {
        return;
    }
    buildMaxHeap(arr, n);

    for(int i = 0; i < k; i++) {
        cout << arr[0] << " ";
        swap(arr[0], arr[n - 1]);//把堆顶元素和当前堆的最后一个元素交换
        n--;
        heapifyDownMax(arr, n, 0);//重新堆化，堆的大小减1
    }
}

void heapifyUpMax(int arr[], int i) {
    while (i > 0) {
        int parent = (i - 1) / 2;//父节点索引
        if (arr[i] > arr[parent]) {
            swap(arr[i], arr[parent]);//如果当前节点比父节点大，就交换它们的值
            i = parent;//继续向上堆化
        } else {
            break;
        }
    }
}

void streamMaxPrint(const int input[], int n) {
    int heap[10000]; // 假设足够大（考试写法）
    int size = 0;

    for (int i = 0; i < n; i++) {
        heap[size] = input[i];
        heapifyUpMax(heap, size);
        size++;

        cout << heap[0] << " ";
    }
    cout << "\n";
}

bool isMaxHeap(int arr[], int n) {
    for (int i = 0; i <= n/2 - 1; i++) {//只需要检查非叶子节点，因为叶子节点没有子节点，不需要满足堆的性质
        int left = 2*i + 1;
        int right = 2*i + 2;

        if (left < n && arr[i] < arr[left]) return false;
        if (right < n && arr[i] < arr[right]) return false;
    }
    return true;
}

double median(int arr[], int n) {
    if (n % 2 == 1) {
        return kthLargest(arr, n, n/2 + 1);//如果数组长度是奇数，返回第 n/2 + 1 大的元素
    } else {
        int mid1 = kthLargest(arr, n, n/2);//如果数组长度是偶数，返回第 n/2 大的元素和第 n/2 + 1 大的元素的平均值
        int mid2 = kthLargest(arr, n, n/2 + 1);
        return (mid1 + mid2) / 2.0;
    }
}