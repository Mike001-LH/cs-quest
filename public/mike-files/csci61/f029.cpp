#include <iostream>
using namespace std;

void insertHeap(int arr[], int& n, int value) {
    arr[n] = value; //put the new value at the end
    n++; //increase the size of the heap
    //从最后一个节点开始上滤以恢复堆性质
    prelocateUp(arr, n, n - 1);
}

void prelocateUp(int arr[], int n, int i) {
    //当前节点的父节点索引
    int parent = (i - 1) / 2;
    //如果当前节点大于父节点，则交换并继续上滤
    if (i > 0 && arr[i] > arr[parent]) {
        swap(arr[i], arr[parent]);//交换当前节点和父节点 //swap函数的意思是交换两个变量的值
        prelocateUp(arr, n, parent);//通过传入父节点索引，递归上滤
    }
}