#include <iostream>
using namespace std;
/*
要求：
从索引 i 开始向上调整
用在插入操作中
*/
void buildMaxHeap(int arr[], int n) {
    // 从最后一个非叶子节点开始，向前遍历
    for (int i = n/2 - 1; i >= 0; i--) {
        percolateDown(arr, n, i);
    }
}

// 辅助函数：下滤操作
void percolateDown(int arr[], int n, int i) {
    int largest = i;           // 假设当前节点最大
    int left = 2 * i + 1;      // 左孩子索引
    int right = 2 * i + 2;     // 右孩子索引
    
    // 如果左孩子存在且大于当前最大值
    if (left < n && arr[left] > arr[largest]) {
        largest = left;
    }
    
    // 如果右孩子存在且大于当前最大值
    if (right < n && arr[right] > arr[largest]) {
        largest = right;
    }
    
    // 如果最大值不是当前节点，交换并继续下滤
    if (largest != i) {
        swap(arr[i], arr[largest]);
        percolateDown(arr, n, largest);  // 递归下滤
    }
}