#include <iostream>
using namespace std;

class Stack{
public:
    Stack() : top(-1) {}
    int size() const {
        return top + 1;
    }
    //Q1. How to check stack is empty?
    bool isEmpty() const {
        return top == -1;
    }
    //Q2. How to check stack is full?
    bool isFull() const {
        return top == MAX_SIZE - 1;
    }
    //Q1. How to add an element to the stack?
    void push(int value) {
        if (isFull()) {
            cout << "Stack Overflow, Stack is full. Cannot push " << value << endl;
            return;
        }
        arr[++top] = value;
    }
    //Q2. How to remove an element from stack?
    void pop() {
        if (isEmpty()) {
            cout << "Stack Underflow, Stack is empty. Cannot pop." << endl;
            return;
        }
        --top;
    }
    //Q3. How to check top of stack element?
    int peek() const {
        if (isEmpty()) {
            cout << "Stack is empty. Cannot peek." << endl;
            return -1; // Indicating stack is empty
        }
        return arr[top];
    }
private:
    static const int MAX_SIZE = 100;
    int top = -1;
    int arr[MAX_SIZE];
};

int main() {
    Stack stack;                                        //Top element: 4
                                                        //Top element after pop: 7
    stack.push(5);                                      //Is stack empty? No
    stack.push(7);
    stack.push(4);

    cout << "Top element: " << stack.peek() << endl;
    stack.pop();
    cout << "Top element after pop: " << stack.peek() << endl;

    cout << "Is stack empty? " << (stack.isEmpty() ? "Yes" : "No") << endl;

    return 0;
}