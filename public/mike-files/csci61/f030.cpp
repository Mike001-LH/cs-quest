#include <iostream>
using namespace std;

bool isMaxHeap(int arr[], int n){
    while (n > 0) {
        int parent = (n - 1) / 2;
        if (arr[parent] < arr[n - 1]) {
            return false;
        }
        n--;
    }
    return true;
}