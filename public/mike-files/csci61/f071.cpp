/*
You are given an array of chars named letters that is sorted in ascending order, and a char target, 
Write a C++ fuction that returns the smallest character in letters which is the next alphabet greater than target,
For other cases returnthe frst char in letters..Your solution must run in O(logn) time.
*/
#include<iostream>
using namespace std;

char nextGreatestLetter(char arr[], int left, int right, int n, char target) {//n是数组的大小

    int size = right - left + 1;

    if (size == 0) 
        return arr[0]; //如果是空数组，返回第一个字母

    int mid = left + (right - left) / 2;

    if (arr[mid] == target) {
        if (mid == n - 1)
            return arr[0];//最后一个字母，说明没有比它更大的字母了，返回第一个字母
        return arr[mid + 1];//如果找到了目标值，返回它后面的字母，因为数组是排序的，所以它后面的字母一定比它大
    }

    if (arr[mid] > target)//目标位于左半部分，递归查找
        return nextGreatestLetter(arr, left, mid - 1, n, target);

    return nextGreatestLetter(arr, mid + 1, right, n, target);//目标位于右半部分，递归查找
}