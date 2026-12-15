/*
Question 1 (2 points)

Given a sorted array that may contain duplicate values, write a C++ function that returns the index of the first occurrence of a target value.

If the target does not exist, return -1.

Your solution must run in O(log n) time.
*/
#include <iostream>
#include <vector>
using namespace std;

int binarySearch(const vector<int>& data, int value){
    int mid = data.size() / 2;
    if (data.size() == 0) return -1;
    if (data[mid] == value) {
        while(mid > 0 && data[mid - 1] == value) {
            mid--;
        }
        return mid;
    }
    else if (data[mid] > value) {
        return binarySearch(vector<int>(data.begin(), data.begin() + mid), value);
    }
    else {
        return binarySearch(vector<int>(data.begin() + mid + 1, data.end()), value);
    }
}