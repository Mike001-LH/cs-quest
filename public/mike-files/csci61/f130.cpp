/*
抽象目标：用「栈」求值表达式
    1. 读入一个完全括号化的算术表达式
    2. 用两个栈来存储数字和操作符
    3. 每当遇到右括号时，弹出栈顶的两个数字和一个操作符，计算结果并将其压回数字栈
    4. 最终数字栈中只剩下一个数字，即表达式的值
    例如：
        输入： ( ( 1 + 2 ) * ( ( 3 - 4 ) + 5 ) )
        过程：
            遇到第一个右括号，弹出1和2及+，计算1+2=3，压回数字栈
            遇到第二个右括号，弹出3和4及-，计算3-4=-1，压回数字栈
            遇到第三个右括号，弹出-1和5及+，计算-1+5=4，压回数字栈
            遇到第四个右括号，弹出3和4及*，计算3*4=12，压回数字栈
        输出：12
*/

// FILE: calc.cxx
// Basic calculator program to evaluate a fully parenthesized arithmetic expression.
// The purpose is to illustrate a fundamental use of stacks.

#include <cctype>    // Provides isdigit
#include <cstdlib>   // Provides EXIT_SUCCESS
#include <cstring>   // Provides strchr
#include <iostream>  // Provides cout, cin, peek, ignore
#include <stack>     // Provides the stack template class
using namespace std;

// PROTOTYPES for functions used by this demonstration program:

double read_and_evaluate(istream& ins);
// Precondition: The next line of characters in the istream ins is a fully parenthesized
// expression formed from non-negative numbers and the four operations +, -, *, and /.
// Postcondition: A line has been read from the istream ins, and this line has been evaluated
// as an arithmetic expression. The value of the expression has been returned by the function.


void evaluate_stack_tops(stack<double>& numbers, stack<char>& operations);
// Precondition: The top of the operations stack contains +, -, *, or /, and the numbers stack
// contains at least two numbers.
// Postcondition: The top two numbers have been popped from the numbers stack, and the top
// operation has been popped from the operations stack. The two numbers have been combined
// using the operation (with the second number popped as the left operand). The result of
// the operation has then been pushed back onto the numbers stack.

int main()
{
    double answer;

    cout << "Type a fully parenthesized arithmetic expression:" << endl;
    answer = read_and_evaluate(cin);
    cout << "That evaluates to " << answer << endl;

    return EXIT_SUCCESS;
}

double read_and_evaluate(istream& ins)//传入一个输入流
// Library facilities used: cstring, iostream, stack
{
    const char DECIMAL = '.';//小数点用于识别浮点数
    const char RIGHT_PARENTHESIS = ')';//右括号用于触发计算

    stack<double> numbers;//栈，用于存储数字
    stack<char> operations;//栈，用于存储操作符
    double number;//用于临时存储读入的数字
    char symbol;//用于临时存储读入的操作符

    // Loop continues while istream is not "bad" (tested by ins) and next character isn't newline.
    while (ins && ins.peek() != '\n')//peek()用于查看下一个字符但不提取它，所以这里意思是只要没到行尾就继续
    {
        if (isdigit(ins.peek()) || (ins.peek() == DECIMAL))//判断是否是数字或小数点
        {
            ins >> number;//ins的意思是输入流，这里把读入的数字存入number变量
            numbers.push(number);//将读入的数字压入数字栈
        }
        else if (strchr("+-*/", ins.peek()) != NULL)//判断是否是四则运算符之一
        {
            ins >> symbol;//将读入的操作符存入symbol变量
            operations.push(symbol);//将读入的操作符压入操作符栈
        }
        else if (ins.peek() == RIGHT_PARENTHESIS)//遇到右括号时进行计算
        {
            ins.ignore();//忽略右括号字符，因为它不需要存储//ignore()用于跳过下一个字符
            evaluate_stack_tops(numbers, operations);//进行计算
        }
        else
            ins.ignore();//忽略任何其他字符（例如空格）
    }

    return numbers.top();//返回数字栈顶的最终结果
}

void evaluate_stack_tops(stack<double>& numbers, stack<char>& operations)//传入数字栈和操作符栈
// Library facilities used: stack
{
    double operand1, operand2;//用于存储弹出的两个操作数

    operand2 = numbers.top();//获取栈顶的第一个操作数
    numbers.pop();//弹出栈顶元素
    operand1 = numbers.top();//获取栈顶的第二个操作数
    numbers.pop();//弹出栈顶元素

    switch (operations.top())//根据栈顶的操作符进行相应的计算
    {
        case '+':
            numbers.push(operand1 + operand2);//将+计算结果压回数字栈
            break;
        case '-':
            numbers.push(operand1 - operand2);//将-计算结果压回数字栈
            break;
        case '*':
            numbers.push(operand1 * operand2);//将*计算结果压回数字栈
            break;
        case '/':
            numbers.push(operand1 / operand2);//将/计算结果压回数字栈
            break;
    }

    operations.pop();//弹出栈顶的操作符，因为它已经被使用过了
}
