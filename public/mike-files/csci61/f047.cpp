#include <iostream>
#include <stack>
#include <string>
using namespace std;

bool isBalanced(const string& str) {
    stack<char> temp;
    int n = str.size();
    for(int i = 0; i < n; i++) {
        temp.push(str[i]);
    }
    if(n%2 != 0) {
        return false;
    }
    for(int i = 0; i < n/2; i++) {
        if(temp.top() == ')'&& str[i] != '(') {
            return false;
        }
        if (temp.top() == ']' && str[i] != '[') {
            return false;
        }
        if (temp.top() == '}' && str[i] != '{') {
            return false;
        }
        temp.pop();
    }
    return true;
}