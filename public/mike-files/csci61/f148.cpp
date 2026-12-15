#include<iostream>
using namespace std;

//binary search
int binarySearch(int arr[], int n, int target) {
    int left = 0, right = n - 1;
    while (left <= right) {
        int mid = left + (right - left) / 2;
        if (arr[mid] == target) {
            return mid; // Found
        } else if (arr[mid] < target) {
            left = mid + 1; // Search right half
        } else {
            right = mid - 1; // Search left half
        }
    }
    return -1; // Not found
}
//recursive binary search
bool binarySearchRecursive(const vector<int>& data, int valueToFind) {
    if (data.empty()) {
        return false;
    }

    int mid = data.size() / 2;

    if (data[mid] == valueToFind) {
        return true;
    } 
    else if (data[mid] > valueToFind) {
        return binarySearchRecursive(vector<int>(data.begin(), data.begin() + mid), valueToFind);
    } 
    else {
        return binarySearchRecursive(vector<int>(data.begin() + mid + 1, data.end()), valueToFind);
    }
}
//recursive binary search array version
int binarySearchRecursiveArray(int arr[], int left, int right, int target) {
    if (left > right) {
        return -1; // Not found
    }
    int mid = left + (right - left) / 2;
    if (arr[mid] == target) {
        return mid;
    }
    else if (arr[mid] < target) {
        return binarySearchRecursiveArray(arr, mid + 1, right, target);
    } else {
        return binarySearchRecursiveArray(arr, left, mid - 1, target);
    }
}

//linear search
int linearSearch(int arr[], int n, int target) {
    for (int i = 0; i < n; i++) {
        if (arr[i] == target) {
            return i; // Found
        }
    }
    return -1; // Not found
}

//使用方法：
/*
int main() {
    vector<int> v = {4, 1, 3, 2, 5};

    int valueToFind = 4;

    auto result = find(v.begin(), v.end(), valueToFind);//用auto是因为find函数返回的是一个迭代器，指向找到的元素的位置，如果没有找到则指向v.end()，所以result的类型是vector<int>::iterator

    if (result != v.end())
        cout << "Value " << valueToFind << " found." << endl;//如果result不等于v.end()，说明找到了valueToFind，输出找到的消息
    else
        cout << "Value " << valueToFind << " not found." << endl;//如果result等于v.end()，说明没有找到valueToFind，输出没有找到的消息

    return 0;
}
int main() {
    
    vector<int> data = {1, 2, 4, 5, 9, 12, 18};
    
    int valueToFind = 5;

    bool found = binary_search(data.begin(), data.end(), valueToFind);//调用STL的二分搜索函数，传入数据的开始迭代器、结束迭代器和要找的值

    if (found) {
        cout << "Value " << valueToFind << " found." << endl;
    } else {
        cout << "Value " << valueToFind << " not found." << endl;
    }

    return 0;
}
*/

//selection sort
void selectionSort(int arr[], int n) {
    for (int i = 0; i < n; i++) {
        int minIdx = i;
        for (int j = i + 1; j < n; j++) {
            if (arr[j] < arr[minIdx]) {
                minIdx = j;
            }
        }
        swap(arr[i], arr[minIdx]);
    }
}