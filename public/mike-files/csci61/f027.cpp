#include <iostream>
using namespace std;

int extractMax(int arr[], int& n) {
    if (n <= 0) {
        return -1;
    }
    int maxValue = arr[0];
    arr[0] = arr[n - 1];
    n--;
    if (n > 0) {
        prelocateDown(arr, n, 0);
    }
    return maxValue;
}

void prelocateDown(int arr[], int n, int i){
    int largest = i;
    int left = i * 2 + 1;
    int right = i * 2 + 2;

    if (left < n && arr[left] > arr[largest])
        largest = left;

    if (right < n && arr[right] > arr[largest])
        largest = right;
    
    if (largest != i) {
        swap(arr[i], arr[largest]);
        prelocateDown(arr, n, largest);
    }
}