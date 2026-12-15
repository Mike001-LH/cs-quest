#include <iostream>
#include <stack>
#include <queue>
#include <string>
using namespace std;
//原理：利用栈的后进先出和队列的先进先出特性进行比较，因此stack弹出的顺序和queue弹出的顺序是相反的
bool isPalindrone(const string& s){
    stack<char> st;//辅助栈,存储字符串字符用来比较
    queue<char> q;//辅助队列,存储字符串字符用来比较

    for(char c : s){
        st.push(c);
        q.push(c);
    }
    while(!st.empty() && !q.empty()){
        if(st.top() != q.front()){//栈顶和队列队首比较
            return false;//不相等则不是回文
        }
        st.pop();
        q.pop();
    }
    return true;//全部相等则是回文
}
//测试代码
int main() {
    string test1 = "racecar";
    string test2 = "hello";
    cout << test1 << " is palindrome? " << (isPalindrone(test1) ? "Yes" : "No") << endl;
    cout << test2 << " is palindrome? " << (isPalindrone(test2) ? "Yes" : "No") << endl;
    return 0;
}
//运行过程示例：
//racecar is palindrome? Yes
//hello is palindrome? No

//代码执行过程：
/*
输入字符        stack状态        queue状态       比较过程
r              r                r              
a              ra               ra             
c              rac              rac            
e              race             race           
c              racec            racec          
a              raceca           raceca         
r              racecar          racecar        

比较阶段：
比较轮次    stack.top()    queue.front()    结果
1           r              r                相等
2           a              a                相等
3           c              c                相等
4           e              e                相等
5           c              c                相等
6           a              a                相等
7           r              r                相等
*/