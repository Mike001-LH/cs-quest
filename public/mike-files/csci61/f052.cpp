/*
题2：Infix → Postfix（Stack）
要求：写函数 string infixToPostfix(string expr)，输入如 "A + B * C - D" 输出 "A B C * + D -"
假设：只有大写字母操作数和 + - * / ( )，空格可有可无。
*/
#include <iostream>
#include <stack>
#include <string>
#include <cctype>
using namespace std;

bool isOperator(char c) {
    return c == '+' || c == '-' || c == '*' || c == '/' || c == '^';
}

int precedence(char o) {
    if (o == '+' || o == '-') return 1;
    else if (o == '*' || o == '/') return 2;
    else if (o == '^') return 3;
    else return 0; //non-operator or "("
}

bool isLeftAssociative(char o) {//这个是为了处理^的右结合性，因为其他运算符都是左结合性的，所以直接返回true
    return o != '^'; // '^' is right associative
}

string infixToPostfix(const string& infix) {
    stack<char> myStack;
    string postfix = "";//存储后缀表达式的结果
    for (int i = 0; i < infix.length(); i++) {//挨个读取infix表达式中的每个token
        char token = infix[i];
        if(token == ' ') {
            continue; // Skip spaces
        }
        //If next token is '(':
        if (token == '(') {
            myStack.push(token); //Push it onto S.
        }
        //Else if next token is an operand:
        else if (isalnum(token)) { //isalnum is an inline function in ctype.h to check if character is alphanumeric, eg: A-Z, a-z, 0-9
            postfix += token; //Output it.
        }
        //Else if next token is ')':
        else if (token == ')') {//右括号意味着要把栈中的内容弹出直到遇到左括号为止
            //Discard ')'.
            while (!myStack.empty() && myStack.top() != '(') { //while top != '(':
                postfix += myStack.top(); //output top of stack
                myStack.pop();
            }
            if (!myStack.empty()) {
                myStack.pop(); //pop '(' from stack
            }
        }
        else if (isOperator(token)) {//但如果是一个运算符的话，
            //while stack not empty and //如果栈不为空，
            //(precedence(top) > precedence(t) OR //而且栈顶运算符的优先级大于当前运算符的优先级
            //(precedence(top) == precedence(t) and t is left-associative)): //或者栈顶运算符的优先级等于当前运算符的优先级且当前运算符是左结合性的
            while(!myStack.empty() && (precedence(myStack.top()) > precedence(token) || (precedence(myStack.top()) == precedence(token) && isLeftAssociative(token)))) {
                postfix += myStack.top();//output pop
                myStack.pop();//pop stack
            }
            myStack.push(token);//push t onto stack
        }
        //clean up after reading all tokens:
    }
    while (!myStack.empty()) {
        postfix += myStack.top();
        myStack.pop();
    }
    return postfix;
}

int main() {
    // 测试用例
    string test1 = "A + B * C - D";
    string test2 = "(A + B) * C";
    string test3 = "A * (B + C)";
    string test4 = "A ^ B * C + D";
    
    cout << "Test 1:" << endl;
    cout << "Input:  " << test1 << endl;
    cout << "Output: " << infixToPostfix(test1) << endl << endl;
    
    cout << "Test 2:" << endl;
    cout << "Input:  " << test2 << endl;
    cout << "Output: " << infixToPostfix(test2) << endl << endl;
    
    cout << "Test 3:" << endl;
    cout << "Input:  " << test3 << endl;
    cout << "Output: " << infixToPostfix(test3) << endl;
    
    cout << "Test 4:" << endl;
    cout << "Input:  " << test4 << endl;
    cout << "Output: " << infixToPostfix(test4) << endl;
    return 0;
}