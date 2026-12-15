#include <iostream>
using namespace std;

class Stack{
private:
    class Node {
    public:
        Node() : data_(0), link_(nullptr) {}
        Node* link() const { return link_; }
        int data() const { return data_; }
        void setLink(Node* link) { link_ = link; }
        void setData(int data) { data_ = data; }
    private:
        int data_;
        Node* link_;
        friend class Stack;
    };
    Node* topNode;
public:
    Stack();
    ~Stack();
    void push(int value);
    int pop();
    bool isEmpty();
};
Stack::Stack() : topNode(nullptr) {}
Stack::~Stack() {
    while (!isEmpty()) {
        pop();
    }
}
void Stack::push(int value) {
    Node* newNode = new Node();
    newNode->setData(value);
    newNode->setLink(topNode);
    topNode = newNode;
}
int Stack::pop() {
    if (isEmpty()) {
        cout << "Stack Underflow, Stack is empty. Cannot pop." << endl;
        return -1; // Indicating stack is empty
    }
    Node* temp = topNode;
    int poppedValue = topNode->data();
    topNode = topNode->link();
    delete temp;
    return poppedValue;
}
bool Stack::isEmpty() {
    return topNode == nullptr;
}