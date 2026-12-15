#include<iostream>
using namespace std;

/**********以下是重写的代码**********/
//insertion sort
void printArray(int arr[], int n) {
    for (int i = 0; i < n; i++) {
        cout << arr[i] << " ";
    }
    cout << endl;
}

void insertionSort(int arr[], int n) {
    for (int i = 1; i < n; i++) {
        int key = arr[i];
        int j = i - 1;

        cout << "Inserting " << key << ":" << endl;

        while (j >= 0 && arr[j] > key) {
            cout << "Shifting " << arr[j] << " (index " << j << ") to index " << j + 1 << endl;
            arr[j + 1] = arr[j];//右移

            printArray(arr, n);
            j--;
            cin.get();
        }
        arr[j + 1] = key;//放到正确的位置

        cout << "Placed " << key << " at index " << j + 1 << endl;

        printArray(arr, n);
        cout << endl;

        cin.get();
    }
}

//selection sort
void selectionSort(int arr[], int n) {
    for (int i = 0; i < n; i++) {
        int minIdx = i;
        for (int j = i + 1; j < n; j++) {
            if (arr[j] < arr[minIdx]) {
                minIdx = j;
            }
        }
        swap(arr[i], arr[minIdx]);
    }
}

//quick sort
int partition(int* arr, int low, int high) {
    int p = arr[low];
    int tbi = low + 1;
    int tsi = high;