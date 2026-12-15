/*
Question 4 (3 points)

Assume the following scenario:

Suppose you have the following array:

6, 4, 8, 1, 3

You are asked to sort this array using Insertion Sort.

Every time an element changes its index (either due to shifting or final placement), there is a cost of $5 per change.

Tasks

Write a C++ function to calculate the total cost of sorting (using insertion sort).

Print the total cost.

If you print the cost of the given array, what will be the total cost?
*/
#include <iostream>
using namespace std;
//insertion sort原理是将数组分为已排序和未排序两部分，将更小的元素插入到已排序部分的正确位置。
//插入方式是通过将元素向右移动来为key腾出空间，直到找到正确的位置为止。
//这里，无论是移动元素还是把key放到正确位置，都算index change，要支付5美元的费用。
//然而，如果key本身没有改变位置（即它已经在正确的位置上），则不算index change，不需要支付费用。
void insertionSortCost(int arr[], int size) {
    int totalCost = 0;
    for (int i = 1; i < size; i++) {
        int key = arr[i];
        int j = i - 1;//我们把j初始化为i-1，用来右移已经排序好的元素，直到找到key的正确位置并插入key。
        while(j >= 0 && arr[j] > key) {
            arr[j + 1] = arr[j];
            totalCost += 5; // Shift cost
            j--;
        }
        if (j + 1 != i) { //key actually changes its index（如果j = i-1，说明右移没有发生，key已经在正确位置）
            totalCost += 5; // Final placement cost
        }
        arr[j + 1] = key;
    }
    cout << "Total cost is: " << totalCost << endl;
}