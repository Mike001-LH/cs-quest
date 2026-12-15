#include <iostream>
using namespace std;

int removeMax(int arr[], int& n) {
    if (n <= 0) {
        return -1; // 或者抛出异常，表示堆为空
    }
    //保存根节点（最大值）
    int maxValue = arr[0];

    //用最后一个元素替换根节点
    arr[0] = arr[n - 1];
    n--; //减少堆的大小

    //从根节点开始下滤以恢复堆性质
    if (n > 0) {
        heapifyDown(arr, n, 0);
    }
    return maxValue;
}

void heapifyDown(int arr[], int n, int i){
    int largest = i;
    int left = i * 2 + 1;
    int right = i * 2 + 2;

    if (left < n && arr[left] > arr[largest])
        largest = left;

    if (right < n && arr[right] > arr[largest])
        largest = right;
    
    if (largest != i) {
        swap(arr[i], arr[largest]);
        heapifyDown(arr, n, largest);
    }
}