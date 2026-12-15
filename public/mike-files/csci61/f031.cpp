#include <iostream>
using namespace std;

class PriorityQueue {
private:
    int* arr;
    int capacity;
    int size;
    bool isMaxHeap;  // true = 最大堆, false = 最小堆

    // 最大堆的下滤操作
    void MaxHeapify(int arr[], int n, int i) {
        int largest = i;        
        int left = 2 * i + 1;   
        int right = 2 * i + 2;  

        if (left < n && arr[left] > arr[largest])
            largest = left;

        if (right < n && arr[right] > arr[largest])
            largest = right;

        if (largest != i) {
            swap(arr[i], arr[largest]);
            MaxHeapify(arr, n, largest);
        }
    }

    // 最小堆的下滤操作
    void MinHeapify(int arr[], int n, int i) {
        int smallest = i;       
        int left = 2 * i + 1;   
        int right = 2 * i + 2;  

        if (left < n && arr[left] < arr[smallest])
            smallest = left;
        
        if (right < n && arr[right] < arr[smallest])
            smallest = right;

        if (smallest != i) {
            swap(arr[i], arr[smallest]);
            MinHeapify(arr, n, smallest);
        }
    }

    // 构建最大堆
    void buildMaxHeap(int arr[], int n) {
        for (int i = n / 2 - 1; i >= 0; i--) {
            MaxHeapify(arr, n, i);
        }
    }

    // 构建最小堆
    void buildMinHeap(int arr[], int n) {
        for (int i = n / 2 - 1; i >= 0; i--) {
            MinHeapify(arr, n, i);
        }
    }

    //最大堆的上滤操作
    void prelocateUpMax(int arr[], int n, int i) {//由于最大堆是上面大下面小
        int parent = (i - 1) / 2;
        if (i > 0 && arr[i] > arr[parent]) {//如果当前节点的值大于父节点的值
            swap(arr[i], arr[parent]);
            prelocateUpMax(arr, n, parent);
        }
    }
    //最小堆的上滤操作
    void prelocateUpMin(int arr[], int n, int i) {//由于最小堆是上面小下面大
        int parent = (i - 1) / 2;
        if (i > 0 && arr[i] < arr[parent]) {//如果当前节点的值小于父节点的值
            swap(arr[i], arr[parent]);
            prelocateUpMin(arr, n, parent);
        }
    }

public:
    // 构造函数(默认最大堆)
    PriorityQueue(int cap = 100, bool maxHeap = true) {
        capacity = cap;
        size = 0;
        isMaxHeap = maxHeap;//默认是最大堆
        arr = new int[capacity];
    }

    //从数组构造优先队列
    PriorityQueue(int inputArr[], int n, bool maxHeap = true) {
        capacity = n * 2;
        size = n;
        isMaxHeap = maxHeap;
        arr = new int[capacity];

        //复制数组
        for (int i = 0; i < n; i++) {
            arr[i] = inputArr[i];
        }

        //构建堆
        if (isMaxHeap) {
            buildMaxHeap(arr, size);
        } else {
            buildMinHeap(arr, size);
        }
    }

    // 析构函数
    ~PriorityQueue() {
        delete[] arr;
    }

    // 插入元素
    void enqueue(int value) {
        if (size >= capacity) {
            cout << "Priority Queue is full!" << endl;
            return;
        }
        arr[size] = value;
        size++;
        //根据堆的类型选择上滤操作
        if (isMaxHeap) {
            prelocateUpMax(arr, size, size - 1);
        } else {
            prelocateUpMin(arr, size, size - 1);
        }
    }

    //删除并返回最高级优先级元素（dequeue）
    int dequeue() {
        if (size <= 0) {
            cout << "Priority Queue is empty!" << endl;
            return -1; // 或者抛出异常
        }
        int topValue = arr[0];
        arr[0] = arr[size - 1];
        size--;
        //根据堆的类型选择下滤操作
        if (isMaxHeap) {
            MaxHeapify(arr, size, 0);
        } else {
            MinHeapify(arr, size, 0);
        }
        return topValue;
    }

    int peek() const {
        if (size <= 0) {
            cout << "Priority Queue is empty!" << endl;
            return -1; // 或者抛出异常
        }
        return arr[0];
    }

    bool isEmpty() {
        return size == 0;
    }

    int getSize() {
        return size;
    }

    //打印堆
    void printHeap() {
        for (int i = 0; i < size; i++) {
            cout << arr[i] << " ";
        }
        cout << endl;
    }

    // 打印树形结构（更直观）
    void printTree() {
        if (isEmpty()) {
            cout << "Empty heap" << endl;
            return;
        }
        
        int level = 0;//当前层数
        int elementsInLevel = 1;//当前层的元素数量
        int count = 0;//当前层已打印的元素数量
        
        for (int i = 0; i < size; i++) {
            cout << arr[i] << " ";
            count++;
            
            if (count == elementsInLevel) {//当前层打印完毕
                cout << endl;
                level++;//进入下一层
                elementsInLevel *= 2;//下一层元素数量是当前层的两倍
                count = 0;//重置已打印数量
            }
        }
        cout << endl;
    }
};
