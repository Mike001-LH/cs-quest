/*
题目： 给数组 arr，返回 ans[i] = arr[i] 右边第一个比它大的元素；没有则 -1。
要求： 必须用栈，O(n)。
*/
#include <iostream>
#include <stack>
#include <vector>
using namespace std;

vector<int> nextGreaterRight(const vector<int>& arr) {
    // TODO
    int n = arr.size();
    vector<int> result(n, -1); // 默认值为 -1
    stack<int> st; // 存储数组元素的索引
    
    for (int i = 0; i < n; ++i) {
        // 接下来要找每个元素右边第一个更大元素
        
        // 当栈不为空 且 当前元素大于栈顶索引对应的元素
        while (!st.empty() && arr[i] > arr[st.top()]) {
            result[st.top()] = arr[i];  // 找到答案！更新结果
            st.pop();                   // 弹出栈顶（已找到答案）
        }
        
        // 当前索引入栈，等待后续元素
        st.push(i);
    }
    
    return result;
}

int main() {
    vector<int> arr = {2, 1, 3, 5, 4};
    vector<int> result = nextGreaterRight(arr);
    
    for (int val : result) {
        cout << val << " ";//
    }
    cout << endl;
    
    return 0;
}