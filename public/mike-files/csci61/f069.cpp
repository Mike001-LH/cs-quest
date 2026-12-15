/*
Question 1 (2 points)

Given a sorted array that may contain duplicate values, write a C++ function that returns the index of the first occurrence of a target value.

If the target does not exist, return -1.

Your solution must run in O(log n) time.
*/
#include <iostream>
using namespace std;

int firstOccurrence(int arr[], int left,int right, int target) {
    int size = right - left + 1;

    if (size == 0) //如果是空数组，直接返回-1
        return -1;

    int mid = left + (right - left) / 2;

    if (arr[mid] == target) {//如果找到了目标值，检查它是否是第一次出现
        if (mid == 0 || arr[mid - 1] != target) //如果mid是数组的第一个元素或者它前面的元素不是目标值，那么mid就是第一次出现的位置
            return mid;
        return firstOccurrence(arr, left, mid - 1, target);//否则继续在左半部分寻找第一次出现的位置
    }

    if (arr[mid] < target) //如果中间元素小于目标值，那么第一次出现的位置一定在右半部分
        return firstOccurrence(arr, mid + 1, right, target);   
        
    return firstOccurrence(arr, left, mid - 1, target);//如果中间元素大于目标值，那么第一次出现的位置一定在左半部分
}