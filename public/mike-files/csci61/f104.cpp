/*
Q1（12 pts）Valid Parentheses + 通配符
给一个字符串 s，只包含：( ) *
其中 * 可以当作 ( 或 ) 或 空字符。判断是否能变成合法括号串。
*/
#include <iostream>
#include <stack>
#include <string>
using namespace std;
bool canBeValid(const string& s){
    stack<string> left, star;
    for(int i=0; i<s.length(); i++){
        if(s[i]=='('){
            left.push("(");
        }
        else if(s[i]=='*'){
            star.push("*");
        }
        else if(s[i]==')'){
            if(!left.empty()){
                left.pop();
            }
            else if(!star.empty()){
                star.pop();
            }
            else{
                return false;
            }
        }
    }
}
