#include <iostream>
#include "string"
using namespace std;

string removeDuplicates(string s) {
    stack<char> st;
    for(char c : s) {
        //If top matches current char, remove both
        if(!st.empty() && st.top() == c) {
            st.pop();
        } 
        //otherwise, push current char to stack
        else {
            st.push(c);
        }
    }
    //Build result string from stack(in reverse order)
    string result;
    while(!st.empty()) {
        result += st.top();
        st.pop();
    }
    reverse(result.begin(), result.end());//reverse是C++ STL中的一个函数，用于反转字符串。因为我们是从栈中弹出字符，所以得到的字符串是反向的，所以需要使用reverse函数将其反转回来。
    return result;
}