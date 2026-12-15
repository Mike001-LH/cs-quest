#include <iostream>
#include <vector>
using namespace std;

class MaxHeap {
private:
    vector<int> heap;
    
    // 获取父节点、左子节点、右子节点的索引
    int parent(int i) { return (i - 1) / 2; }
    int left(int i) { return 2 * i + 1; }
    int right(int i) { return 2 * i + 2; }
    
    // Heapify Up: 向上调整
    void heapifyUp(int i) {
        while (i > 0 && heap[parent(i)] < heap[i]) {
            swap(heap[i], heap[parent(i)]);
            i = parent(i);
        }
    }
    
    // Heapify Down: 向下调整
    void heapifyDown(int i) {
        int maxIndex = i;
        int l = left(i);
        int r = right(i);
        
        if (l < heap.size() && heap[l] > heap[maxIndex])
            maxIndex = l;
        
        if (r < heap.size() && heap[r] > heap[maxIndex])
            maxIndex = r;
        
        if (i != maxIndex) {
            swap(heap[i], heap[maxIndex]);
            heapifyDown(maxIndex);
        }
    }
    
public:
    // 插入元素
    void push(int x) {
        heap.push_back(x);
        heapifyUp(heap.size() - 1);
    }
    
    // 获取堆顶元素
    int top() {
        if (heap.empty()) {
            cout << "EMPTY" << endl;
            return -1;
        }
        return heap[0];
    }
    
    // 删除堆顶元素
    void pop() {
        if (heap.empty()) {
            cout << "EMPTY" << endl;
            return;
        }
        
        int topValue = heap[0];
        heap[0] = heap.back();
        heap.pop_back();
        
        if (!heap.empty()) {
            heapifyDown(0);
        }
        
        cout << topValue << endl;
    }
    
    // 增加指定索引的值
    void increaseKey(int i, int delta) {
        // 检查索引是否越界
        if (i < 0 || i >= heap.size()) {
            cout << "INVALID" << endl;
            return;
        }
        
        heap[i] += delta;
        heapifyUp(i);  // 值增加后，只需要向上调整
    }
    
    // 减少指定索引的值
    void decreaseKey(int i, int delta) {
        // 检查索引是否越界
        if (i < 0 || i >= heap.size()) {
            cout << "INVALID" << endl;
            return;
        }
        
        heap[i] -= delta;
        heapifyDown(i);  // 值减少后，只需要向下调整
    }
    
    // 辅助函数：打印堆（调试用）
    void printHeap() {
        cout << "Heap: ";
        for (int val : heap) {
            cout << val << " ";
        }
        cout << endl;
    }
};

int main() {
    int n;
    cin >> n;
    
    MaxHeap heap;
    
    for (int i = 0; i < n; i++) {
        string cmd;
        cin >> cmd;
        
        if (cmd == "PUSH") {
            int x;
            cin >> x;
            heap.push(x);
        }
        else if (cmd == "POP") {
            heap.pop();
        }
        else if (cmd == "TOP") {
            int topVal = heap.top();
            if (topVal != -1) {
                cout << topVal << endl;
            }
        }
        else if (cmd == "INC") {
            int i, delta;
            cin >> i >> delta;
            heap.increaseKey(i, delta);
        }
        else if (cmd == "DEC") {
            int i, delta;
            cin >> i >> delta;
            heap.decreaseKey(i, delta);
        }
    }
    
    return 0;
}