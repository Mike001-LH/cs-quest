/*
题1：括号匹配（Stack）
要求：写函数 bool isBalanced(const string& s)，判断字符串里的 ()[]{} 是否匹配。
例子：
"{[()]}" → true

"{[(])}" → false
*/
#include <iostream>
#include <stack>
using namespace std;

bool isBalanced(const string& s) {
    stack<char> stk;
    for (char c : s) {
        if (c == '(' || c == '[' || c == '{') {
            stk.push(c);
        } else if (c == ')' || c == ']' || c == '}') {
            if (stk.empty()) return false;
            char top = stk.top();
            stk.pop();
            if ((c == ')' && top != '(') ||
                (c == ']' && top != '[') ||
                (c == '}' && top != '{')) {
                return false;
            }
        }
    }
    return stk.empty();//如果栈为空，说明所有括号都匹配且两边数量相等，返回true；否则返回false
}