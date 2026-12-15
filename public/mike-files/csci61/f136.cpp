#include <iostream>
#include <stack>
using namespace std;

int main() {
    stack<char> myStack;

    string word = "Smita";

    for (int i = 0; i < word.length(); i++) {
        myStack.push(word[i]);
    }

    while(!myStack.empty()) {
        cout << myStack.top();
        myStack.pop();
    }

    return 0;
}