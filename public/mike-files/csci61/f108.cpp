#include <iostream>
using namespace std;

bool isMaxHeap(int arr[], int n) {
    for (int i = 0; i <= n/2 - 1; i++) {//none leave node
        int left = 2 * i + 1;
        int right = 2 * i + 2;
        if (left < n && arr[left] > arr[i]) {//如果左子节点存在且大于父节点，返回 false
            return false;
        }
        if (right < n && arr[right] > arr[i]) {//如果右子节点存在且大于父节点，返回 false
            return false;
        }
    }
    return true;
}