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
    CircularQueue(int capacity) {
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

    void enqueue(char item) {
        if (isFull()) {
            cout << "Queue is full. Cannot enqueue." << endl;
            return;
        }

        if (tail == capacity - 1) {
            tail = 0;
        } else {
            tail = tail + 1;
        }

        arr[tail] = item;

        if (head == -1) {
            head = tail;
        }

        size++;

        cout << "On inserting " << item
             << " Head " << head
             << " Tail " << tail << endl;
    }

    char dequeue() {
        if (isEmpty()) {
            cout << "Queue is empty. Cannot dequeue." << endl;
            return -1;
        }

        char item = arr[head];

        if (head == tail) {
            head = tail = -1;
        } else {
            if (head == capacity - 1) {
                head = 0;
            } else {
                head = head + 1;
            }
        }

        size--;

        cout << "On removing " << item
             << " Head " << head
             << " Tail " << tail << endl;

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
    CircularQueue queue(3);

    queue.enqueue('A');
    queue.enqueue('B');
    queue.enqueue('C');

    char val = queue.dequeue();
    val = queue.dequeue();

    queue.enqueue('D');

    val = queue.dequeue();

    return 0;
}
