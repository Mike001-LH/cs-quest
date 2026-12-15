#include <iostream>
using namespace std;

class CircularQueue {
public:
    CircularQueue(size_t cap = 10) : head(0), tail(0), capacity(cap) {
        arr = new char[capacity];
    }

    ~CircularQueue() {
        delete[] arr;
    }
    bool isEmpty() const {
        return size == 0;
    }
    bool isFull() const {
        return size == capacity;
    }
    void enqueue(char item) {
        if (isFull()) {
            cout << "Queue is full!" << endl;
            return;
        }

        if (tail == capacity) {//如果tail到达数组末尾，回绕到0
            tail = 0; // wrap around
        }
        else{//否则正常往后递增
            tail = tail + 1;
        }

        arr[tail] = item;//插入元素

        if(head == -1){//if queue was empty, set head to first element
            head = tail;
        }
        size++;

        cout << "On inserting " << item << " Head: " << head << " Tail: " << tail << endl;
    }
    char dequeue() {
        if (isEmpty()) {
            cout << "Queue is empty. Cannot dequeue." << endl;
            return -1; // Assuming -1 represents an empty element
        }

        char item = arr[head];//获取头元素

        if (head == tail) {//队列中只有一个元素，删除后队列为空
            head = tail = -1;
        }
        else {
            if (head == capacity - 1) {//如果head到达数组末尾，回绕到0
                head = 0;
            }
            else//否则正常往后递增
                head = head + 1;
        }

        size--;

        cout << "On removing " << item
            << " Head " << head
            << " Tail " << tail << endl;

        return item;
    }

    
private:
    char* arr;
    size_t size = 0;
    size_t head;
    size_t tail;
    size_t capacity;
};

int main() {
    CircularQueue queue(3);// capacity of 3

    queue.enqueue('A');
    queue.enqueue('B');
    queue.enqueue('C');

    char val = queue.dequeue();// should remove 'A'
    val = queue.dequeue();// should remove 'B'

    queue.enqueue('D');//now, queue is C, D

    val = queue.dequeue();// should remove 'C'

    return 0;
}
