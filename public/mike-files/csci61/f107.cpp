#include <iostream>
using namespace std;
//Given a max heap stored in an array, write the heapifyUp function that is used when inserting a new element at the end of the heap.

void heapifyUp(int arr[], int n, int i) {
    while(i > 0) {
        int parent = (i - 1) / 2;
        if (arr[i] > arr[parent]) {
            swap(arr[i], arr[parent]);
            i = parent;
        } else {
            break;
        }
    }
}
void heapifyDown(int arr[], int n, int i) {
    int largest = i;
    int left = 2*i + 1;
    int right = 2*i + 2;

    if (left < n && arr[left] > arr[largest]) largest = left;
    if (right < n && arr[right] > arr[largest]) largest = right;

    if (largest != i) {
        swap(arr[i], arr[largest]);
        heapifyDown(arr, n, largest);
    }
}
void insertIntoMaxHeap(int arr[], int& n, int value) {
    arr[n] = value; // Insert the new value at the end of the heap
    n++; // Increase the size of the heap
    heapifyUp(arr, n, n - 1); // Heapify up from the last index
}
