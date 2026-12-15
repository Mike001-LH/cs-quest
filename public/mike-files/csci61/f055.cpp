#include <stack>
#include <iostream>
using namespace std;

void print1ToN(int n) {
    stack<int> st;
    while (n > 0) {
        st.push(n);
        n--;
    }
    while (!st.empty()) {
        cout << st.top() << " ";
        st.pop();
    }
}

int main() {
    int N;
    cout << "Enter a positive integer N: ";
    cin >> N;
    cout << "Printing numbers from 1 to " << N << " in order:" << endl;
    print1ToN(N);
    cout << endl;
    return 0;
}

//运行过程示例：
//Enter a positive integer N: 5
//Printing numbers from 1 to 5 in order:
//1 2 3 4 5

//代码执行过程：
/*
输入N=5
push阶段：
N值      stack状态
5        5
4        5,4
3        5,4,3
2        5,4,3,2
1        5,4,3,2,1
pop阶段：
stack状态   输出值
5,4,3,2,1   1
5,4,3,2     2
5,4,3       3
5,4         4
5           5
(empty)
*/