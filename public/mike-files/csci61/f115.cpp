#include <iostream>
#include <stack>
#include <string>
using namespace std;

bool isBalanced(const string& str) {
    // Write your code here:
    stack<char> st;

    for(char c : str){
        if (c == '('){
            st.push(c);
        }
        else if (c==')') {
            if (st.empty()) return false;
            st.pop();
        }
    }
    return st.empty();
}

int main() {
    cout << isBalanced("(())") << endl;      // 1 (true)
    cout << isBalanced("(()") << endl;       // 0 (false)
    cout << isBalanced("()()(()")  << endl;  // 0 (false)
    cout << isBalanced("()()")  << endl;     // 1 (true)
    
    return 0;
}