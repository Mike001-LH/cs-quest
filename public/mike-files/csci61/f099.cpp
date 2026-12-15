#include <iostream>
using namespace std;

class MaxHeap {
    int* arr;
    int size = 0;
    //vector<int> a;
    void heapifyDown(int n, int i){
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
            heapifyDown(n, largest);
        }
    }
    void heapifyUp(int i){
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
public:
    void push(int x){
        // Implementation of push operation
        arr[size] = x;
        size++;
    }
    void pop(){
        // Implementation of pop operation
        arr[0] = arr[size - 1];
        size--;
        heapifyDown(size, 0);
    }
    int top() const{
        // Implementation of top operation
        return arr[0];
    }
    int size() const{
        // Implementation of size operation
        return size;
    }
    bool empty() const{
        // Implementation of empty operation
        return size == 0;
    }
};

