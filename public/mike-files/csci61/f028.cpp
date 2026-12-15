#include <iostream>
using namespace std;

void heapify_down(int arr[], int n, int i){
    int largest = i;
    int left = i * 2 + 1;
    int right = i * 2 + 2;

    if (left < n && arr[left] > arr[largest])
        largest = left;

    if (right < n && arr[right] > arr[largest])
        largest = right;
    
    if (largest != i) {
        swap(arr[i], arr[largest]);
        heapify_down(arr, n, largest);
    }
}

void heapifyDown(int arr[], int n) {
    for (int i = n / 2 - 1; i >= 0; i--) {
        heapify_down(arr, n, i);
    }
}

void heapify_up(int arr[], int n, int i){
    int parent = (i - 1) / 2;
    if (i > 0 && arr[i] > arr[parent]) {
        swap(arr[i], arr[parent]);
        heapify_up(arr, n, parent);
    }
}

void heapifyUp(int arr[], int n) {
    // 修复：从索引1开始，逐个元素向上调整
    for (int i = 1; i < n; i++) {
        heapify_up(arr, n, i);
    }
}