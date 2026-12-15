#include<iostream>
using namespace std;

int lastOccurrence(int arr[], int left, int right, int target) {
    int result = -1;
    int size = right - left + 1;
    if (size <= 0) return -1; // Base case: empty array
    int mid = left + (right - left) / 2; // Calculate mid index
    if (arr[mid] == target) {
        if (mid == 0 || arr[mid + 1] != target) {
            return mid; // Found the last occurrence
        } else {
            return lastOccurrence(arr, mid + 1, right, target); // Search in the right half
        }
    }
    if (arr[mid] > target) {
        return lastOccurrence(arr, left, mid - 1, target); // Search in the left half
    } else {
        return lastOccurrence(arr, mid + 1, right, target); // Search in the right half
    }
}