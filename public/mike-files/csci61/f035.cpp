#include <iostream>
using namespace std;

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
    void enqueue(char item);
}

void CircularQueue::enqueue(char item) {
    if (isFull()) {
        cout << "Queue is full!" << endl;
        return;
    }
    
    // 先移动 tail（循环方式）
    tail = (tail + 1) % capacity;
    
    // 再插入元素
    arr[tail] = item;
    
    // 如果是第一个元素，更新 head
    if (head == -1) {
        head = 0;
    }
    
    size++;
}