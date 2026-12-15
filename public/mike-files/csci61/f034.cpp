#include <iostream>
using namespace std;
//queue 是尾进头出，环形队列是为了更高效地利用数组空间而设计的。头在左边，尾在右边，尾到达数组末端后会循环回到数组起始位置继续插入元素，从而实现环形效果。

class CircularQueue {
private:
    char* arr;
    int head;
    int tail;
    int capacity;
    int size;
public:
    CircularQueue(int capacity) {//constructor
        this->capacity = capacity;
        arr = new char[capacity];
        head = tail = -1;
        size = 0;
    }
    ~CircularQueue() {
        delete[] arr;
    }
    bool isEmpty() {
        return size == 0;
    }
    bool isFull() {
        return size == capacity;
    }
    void enqueue(char item) {//尾处插入元素，tail向前移动
        if (isFull()) {
            cout << "Queue is full. Cannot enqueue." << endl;
            return;
        }
        if (tail == capacity - 1) {//如果尾指针到达数组末端，则循环回到数组起始位置
            tail = 0;
        } 
        else {//否则尾指针正常向后移动一位
            tail = tail + 1;
        }
        arr[tail] = item;//将新元素放在尾指针位置
        size++;//插入元素后，队列大小加1
        if (head == -1) {//如果队列之前为空，更新头指针指向第一个元素
            head = 0;
        }
    }
    char dequeue() {
        if (isEmpty()) {
            cout << "Queue is empty. Cannot dequeue." << endl;
            return -1;
        }
        char item = arr[head];//获取头指针位置的元素
        if (head == capacity - 1) {//如果头指针到达数组末端，则循环回到数组起始位置
            head = 0;
        }
        else {//否则头指针正常向后移动一位
            head = head + 1;
        }
        size--;//移除元素后，队列大小减1
        if (size == 0) {//如果队列变为空，重置头尾指针
            head = tail = -1;   
        }
        return item;
    }
    int getFront() {
        if (isEmpty()) {
            cout << "Queue is empty. No front element." << endl;
            return -1;
        }
        return arr[head];
    }
    int getRear() {
        if (isEmpty()) {
            cout << "Queue is empty. No rear element." << endl;
            return -1;
        }
        return arr[tail];
    }
};

int main() {
    CircularQueue cq(5); // Capacity of 5

    cq.enqueue('A');
    cq.enqueue('B');
    cq.enqueue('C');
    cout << "Front element: " << cq.getFront() << endl; // Should print 'A'
    cout << "Rear element: " << cq.getRear() << endl;   // Should print 'C'

    cq.dequeue();
    cout << "Front element after dequeue: " << cq.getFront() << endl; // Should print 'B'

    cq.enqueue('D');
    cq.enqueue('E');
    cq.enqueue('F'); // Queue is now full
    cq.enqueue('G'); // Should indicate that the queue is full

    while (!cq.isEmpty()) {
        cout << "Dequeued: " << cq.dequeue() << endl;
    }

    cq.dequeue(); // Should indicate that the queue is empty

    return 0;
}