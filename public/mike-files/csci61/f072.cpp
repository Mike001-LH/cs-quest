/*
Question 2 (2 points)

You are given an array of chars named letters that is sorted in ascending order, and a char target.

Write a C++ function that returns the smallest character in letters which is the next alphabet greater than target.

For other cases return the first char in letters.

Your solution must run in O(log n) time.
*/
#include <iostream>
#include <vector>
using namespace std;
//返回数组里“严格大于 target 的最小字符”
char binarySearch(const vector<char>& data, char target){
    int left = 0, right = data.size() - 1;
    char result = data[0]; // 默认返回第一个字符

    while (left <= right) {
        int mid = left + (right - left) / 2;

        if (data[mid] > target) {
            result = data[mid]; // 更新结果为当前 mid 的字符
            right = mid - 1; // 继续在左半部分搜索
        } else {
            left = mid + 1; // 继续在右半部分搜索
        }
    }
    return result;
}

char recursiveHelper(const vector<char>& data, int left, int right, char target, char result) {
    if (left > right) {return result;}
    int mid = left + (right - left) / 2;
    if (data[mid] > target) {
        return recursiveHelper(data, left, mid - 1, target, data[mid]);
    }
    else {
        return recursiveHelper(data, mid + 1, right, target, result);
    }
}
char binarySearchRecursive(const vector<char>& data, char target){
    return recursiveHelper(data, 0, data.size() - 1, target, data[0]);
}