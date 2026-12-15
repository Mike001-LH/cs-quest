#include <iostream>
#include <stack>
using namespace std;

void sortStack(stack<int>& s) {
    stack<int> helper;  // 用来存放排序后的结果
    
    // 当原栈不为空时，不断找最小值
    while (!s.empty()) {
        // 1. 找到当前 s 中的最小值
        int smallest = INT_MAX;
        int count = 0;  // 记录 s 中有多少个元素
        
        // 遍历 s，找最小值，同时把元素移到 helper
        while (!s.empty()) {
            int current = s.top();
            s.pop();
            
            if (current < smallest) {
                smallest = current;
            }
            
            helper.push(current);
            count++;
        }
        
        // 2. 把 helper 中的元素倒回 s，但跳过一个最小值
        bool skipped = false;  // 标记是否已经跳过一个最小值
        for (int i = 0; i < count; i++) {
            int current = helper.top();
            helper.pop();
            
            // 如果是最小值且还没跳过，就不放回 s（相当于"拿出来"）
            if (current == smallest && !skipped) {
                skipped = true;
                // 不放回 s，直接放入 helper 作为排序结果
                helper.push(current);
            } else {
                s.push(current);  // 放回 s，继续下一轮
            }
        }
    }
    
    // 3. 现在 helper 里是排序好的（栈顶最大），倒回 s 变成栈顶最小
    while (!helper.empty()) {
        s.push(helper.top());
        helper.pop();
    }
}

// 打印栈
void printStack(stack<int> s) {
    while (!s.empty()) {
        cout << s.top() << " ";
        s.pop();
    }
    cout << endl;
}

int main() {
    stack<int> s;
    s.push(5);
    s.push(1);
    s.push(4);
    s.push(2);
    s.push(3);
    
    cout << "排序前: ";
    printStack(s);
    
    sortStack(s);
    
    cout << "排序后: ";
    printStack(s);
    
    return 0;
}
