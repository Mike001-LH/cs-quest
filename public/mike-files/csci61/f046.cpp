/*
题目： 计算后缀表达式（只含非负整数 + + - * /），例如："12 3 * 4 +" → 40
提示： 空格分隔 token。
*/
#include <iostream>
#include <stack>
#include <cctype>
#include <string>
using namespace std;

int evalPostfix(const string& expr) {
    // TODO
    stack<int> st;
    int n = expr.size();
    for (int i = 0; i < n; ) {
        if(expr[i] == ' ') {
            i++;
            continue;
        }
        if (isdigit(expr[i])) {
            int num = 0;
            while (i < n && isdigit(expr[i])) {
                num = num * 10 + (expr[i] - '0');
                i++;
            }
            st.push(num);
        }
        else {
            char operator_ = expr[i];
            i++;
            int b = st.top(); st.pop();
            int a = st.top(); st.pop();
            if(operator_ == '+') {
                st.push(a + b);
            }
            else if(operator_ == '-') {
                st.push(a - b);
            }
            else if(operator_ == '*') {
                st.push(a * b);
            }
            else if(operator_ == '/') {
                st.push(a / b);
            }

        }
    }
    return st.top();
}
