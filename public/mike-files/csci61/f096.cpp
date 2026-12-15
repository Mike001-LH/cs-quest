#include <iostream>
#include <string>
using namespace std;

bool isValid(const string& s) {
    stack<char> temp;
    for (char ch : s){
        if (ch == '(' || ch == '{' || ch == '['){
            temp.push(ch);
        }
        else{
            if (temp.empty()) return false;
            char top = temp.top();
            temp.pop();
            if ((ch == ')' && top != '(') ||
                (ch == '}' && top != '{') ||
                (ch == ']' && top != '[')){
                return false;
            }
        }
    }
    return temp.empty();
}

int evalRPN(vector<string>& tokens) {
    // 你的代码
    stack<int> s;
    stack<string> ops;
    for (const string& token : tokens) {
        
    }
}

// 测试用例
// ["2", "1", "+", "3", "*"] → ((2 + 1) * 3) = 9
// ["4", "13", "5", "/", "+"] → (4 + (13 / 5)) = 6