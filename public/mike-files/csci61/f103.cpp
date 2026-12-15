//给一个后缀表达式 token 列表（用空格分隔），操作符只有 + - * /（整数除法向0截断）。实现求值。
#include <iostream>
#include <stack>
using namespace std;

int evalPostfix(const string& expr){
    stack<int> operands; // Stack to hold operands，operands意思是操作数
    size_t i = 0;
    while (i < expr.length()) {
        if (expr[i]==' ') {//如果是空格则跳过
            i++;
            continue;
        }
        if (expr[i]=='+' || expr[i]=='-' || expr[i]=='*' || expr[i]=='/') {
            // Pop the top two operands from the stack
            int right = operands.top(); operands.pop();
            int left = operands.top(); operands.pop();
            int result;
            // Perform the operation based on the operator
            switch(expr[i]) {
                case '+': result = left + right; break;
                case '-': result = left - right; break;
                case '*': result = left * right; break;
                case '/': result = left / right; break; // Integer division
            }
            // Push the result back onto the stack
            operands.push(result);
            i++;
        }
    }
    // The final result is the only operand left in the stack
    return operands.top();
}
