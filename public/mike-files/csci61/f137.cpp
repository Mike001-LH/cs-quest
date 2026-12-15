#include <iostream>
#include <stack>
using namespace std;

int main() {
    stack<int> myStack;                                     
                                                       
    myStack.push(10);                                      
    myStack.push(20);
    myStack.push(30);

    cout << "size of stack: " << myStack.size() << endl; // size of stack: 3
    cout << "Top element: " << myStack.top() << endl;     // Top element: 30
    cout << "Is stack empty? " << (myStack.empty() ? "Yes" : "No") << endl; // Is stack empty? No

    while(!myStack.empty()) {
        cout << myStack.top() << endl;// Print top element
        myStack.pop();// Remove top element
    }

    cout << endl;
    cout << "Is stack empty? " << (myStack.empty() ? "Yes" : "No") << endl;// Is stack empty? Yes

    return 0;
}
/*
Size of stack: 3 
Top element: 30 
Is stack empty? No 
30 20 10 
Is stack empty? Yes
*/