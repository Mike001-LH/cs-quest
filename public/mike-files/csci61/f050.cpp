#include <iostream>
#include <stack>
using namespace std;

// 排序后：栈顶最小（从上到下：小 → 大）
void sortStack(stack<int>& s) {
    stack<int> helper;  // 辅助栈，用来存放排序后的元素
    
    // 当原始栈不为空时，不断处理
    while (!s.empty()) {
        // 1. 从原始栈取出一个元素
        int current = s.top();
        s.pop();
        
        // 2. 如果 current 比 helper 栈顶的元素大
        //    就把 helper 的元素暂时倒回 s，给 current 腾位置
        while (!helper.empty() && helper.top() < current) {
            s.push(helper.top());  // 倒回去
            helper.pop();
        }
        
        // 3. 把 current 放入 helper（现在 current 在正确位置了）
        helper.push(current);
    }
    
    // 4. 把排序好的 helper 倒回原始栈 s
    while (!helper.empty()) {
        s.push(helper.top());
        helper.pop();
    }
}

// 打印栈（从栈顶到栈底）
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
    
    cout << "排序前（栈顶→栈底）: ";
    printStack(s);  // 3 2 4 1 5
    
    sortStack(s);
    
    cout << "排序后（栈顶→栈底）: ";
    printStack(s);  // 1 2 3 4 5（栈顶最小）
    
    return 0;
}
