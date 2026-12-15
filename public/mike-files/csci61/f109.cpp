#include <iostream>
#include <stack>
#include <string>
using namespace std;

string reverseString(const string& s) {
    stack<char> charStack;
    for (char c : s) {
        charStack.push(c);
    }
    string reversed = "";
    while (!charStack.empty()) {
        reversed += charStack.top();
        charStack.pop();
    }
    return reversed;
}

