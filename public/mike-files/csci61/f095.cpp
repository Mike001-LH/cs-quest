#include <iostream>
#include <vector>
using namespace std;
// 实现一个MinHeap类，支持以下操作：
// Implement a MinHeap class with the following operations:
class MinHeap {
public:
    void insert(int value);        // O(log n)
    int extractMin();              // O(log n)
    int peekMin();                 // O(1)
    bool isEmpty();
    int size();
private:
    vector<int> heap;
    void heapifyUp(int index);
    void heapifyDown(int index);
};
