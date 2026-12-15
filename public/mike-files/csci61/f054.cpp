#include <iostream>
#include <stack>
#include <string>
#include <cctype>
using namespace std;

bool isOperator(char c) {
    return c == '+' || c == '-' || c == '*' || c == '-' || c == '/' || c == '^';
}
int precedence(char op) {
    if(op == '+' || op == '-') return 1;
    if(op == '*' || op == '/') return 2;
    if(op == '^') return 3;
    return 0;
}

string InfixToPostfix(const string& expr) {
    stack<char> operators;
    string postfix = "";
    for(int i = 0; i < expr.length(); i++) {
        if(expr[i] == ' ') {
            continue;
        }
        else if(isalnum(expr[i])) {
            postfix += expr[i];
        }
        else if(expr[i] == '(') {
            operators.push(expr[i]);
        }
        else if(expr[i] == ')') {
            // 步骤1: 弹出运算符直到遇到左括号
            while(!operators.empty() && operators.top() != '(') {
                postfix += operators.top();
                operators.pop();//end while
            }
            // 步骤2: 丢弃左括号 '('
            if(!operators.empty()) {
                operators.pop();// discard '('
            }
        }
        else if (isOperator(expr[i])) {  // 当前字符是运算符
            // ⭐ 关键的 while 循环
            while(!operators.empty() &&                           // 条件1: 栈不为空
                isOperator(operators.top()) &&                  // 条件2: 栈顶是运算符
                (precedence(operators.top()) > precedence(expr[i]) ||  // 条件3a: 栈顶优先级更高
                (precedence(operators.top()) == precedence(expr[i]) && expr[i] != '^'))) { // 条件3b: 优先级相同且左结合
                
                postfix += operators.top();  // 弹出栈顶运算符到后缀表达式
                operators.pop();
            }
            operators.push(expr[i]);  // 压入当前运算符
        }
    }
    while (!operators.empty()) {
        postfix += operators.top();
        operators.pop();
    }
    return postfix;
};

int main() {
    // 测试用例
    string test1 = "A + B * C - D";
    string test2 = "(A + B) * C";
    string test3 = "A * (B + C)";
    string test4 = "A ^ B * C + D";
    
    cout << "Test 1:" << endl;
    cout << "Input:  " << test1 << endl;
    cout << "Output: " << InfixToPostfix(test1) << endl << endl;
    //变化过程如下：
    //读取：        栈          输出
    //--------------------------------
    //A           []          [A]
    //+           [+]         [A]
    //B           [+]         [AB]
    //*           [+ *]       [AB]
    //C           [+ *]       [ABC]
    //-           [-]         [ABC*+] //弹出*和+，因为它们优先级高于等于-
    //D           [-]         [ABC*+D]
    //结束         []          [ABC*+D-] //弹出-，因为栈非空
    
    cout << "Test 2:" << endl;
    cout << "Input:  " << test2 << endl;
    cout << "Output: " << InfixToPostfix(test2) << endl << endl;
    //变化过程如下：
    //读取：        栈          输出
    //--------------------------------
    //(           [(]         []
    //A           [( +]       [A]
    //+           [( +]       [A]
    //B           [( +]       [AB]
    //)           []          [AB+]   //弹出+，直到遇到(
    //*           [*]         [AB+]
    //C           [*]         [AB+C]
    //结束         []          [AB+C*] //弹出*，因为栈非空
    
    cout << "Test 3:" << endl;
    cout << "Input:  " << test3 << endl;
    cout << "Output: " << InfixToPostfix(test3) << endl;
    //变化过程如下：
    //读取：        栈          输出
    //--------------------------------
    //A           []          [A]
    //*           [*]         [A]
    //(           [* (]       [A]
    //B           [* ( +]     [AB]
    //+           [* ( +]     [AB]
    //C           [* ( +]     [ABC]
    //)           [*]         [ABC+]  //弹出+，直到遇到(
    //结束         []          [ABC+*] //弹出*，因为栈非空
    
    cout << "Test 4:" << endl;
    cout << "Input:  " << test4 << endl;
    cout << "Output: " << InfixToPostfix(test4) << endl;
    //变化过程如下：
    //读取：        栈          输出
    //--------------------------------
    //A           []          [A]
    //^           [^]         [A]
    //B           [^]         [AB]
    //*           [* ^]       [AB]
    //C           [* ^]       [ABC]
    //+           [+]         [ABC*^] //弹出*和^，因为它们优先级高于等于+
    //D           [+]         [ABC*^D]
    //结束         []          [ABC*^D+] //弹出+，因为栈非空

    cout << "A+B*C^D-E = " << InfixToPostfix("A+B*C^D-E") << endl;  // ABCD^*+E-
    //变化过程如下：
    //读取：        栈          输出
    //--------------------------------
    //A           []          [A]
    //+           [+]         [A]
    //B           [+]         [AB]
    //*           [+ *]       [AB]
    //C           [+ *]       [ABC]
    //^           [+ * ^]     [ABC]//读取^时，栈顶*的优先级低于^，所以直接压入^
    //D           [+ * ^]     [ABCD]
    //-           [-]         [ABCD^*+] //弹出^和*和+，因为它们优先级高于等于-
    //E           [-]         [ABCD^*+E]
    //结束         []          [ABCD^*+E-] //弹出-，因为栈非空
    return 0;
}