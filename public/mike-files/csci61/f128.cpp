#include <iostream>
using namespace std;

class Node {
public:
    Node(int val) : data_(val), link_(nullptr) {}
    int data() const { return data_; }
    Node* link() const { return link_; }
    void set_link(Node* next) { link_ = next; }
    void set_data(int val) { data_ = val; }
private:
    int data_;
    Node* link_;
    friend class LinkedListQueue;
};

class LinkedListQueue {
public:
    LinkedListQueue() : front_(nullptr), rear_(nullptr) {}
    ~LinkedListQueue() {
        while (!isEmpty()) {
            dequeue();
        }
    }
    bool isEmpty() const {
        return front_ == nullptr;
    }
    void enqueue(int val) {
        Node* newNode = new Node(val);
        if (isEmpty()) {
            front_ = rear_ = newNode;
        } else {
            rear_->set_link(newNode);
            rear_ = newNode;
        }
        cout << "Enqueued: " << val << endl;
    }
    int dequeue() {
        if (isEmpty()) {
            cout << "Queue is empty. Cannot dequeue." << endl;
            return -1; // Assuming -1 represents an empty element
        }
        Node* temp = front_;
        int retVal = front_->data();
        front_ = front_->link();
        if (front_ == nullptr) {
            rear_ = nullptr;
        }
        delete temp;
        cout << "Dequeued: " << retVal << endl;
        return retVal;
    }
private:
    Node* front_;
    Node* rear_;
};