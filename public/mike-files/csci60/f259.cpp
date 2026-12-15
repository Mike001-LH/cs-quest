/*
Q1 — Functions & Arrays (Week 1 Review)
写一个函数 int sumArray(int arr[], int size)，返回数组中所有元素的和。
然后在 main() 中让用户输入 5 个整数，输出它们的总和。
*/
#include <iostream>
using namespace std;

// TODO: declare sumArray here
int sumArray(int arr[], int size){}
int main() {
    int arr[5];
    cout << "Enter 5 integers:\n";
    // TODO: input values into arr
    for (int i = 0; i < 5; i++) {
        cin >> arr[i];
    }
    // TODO: call sumArray and print the result
    int total = sumArray(arr, 5);
    cout << "The sum is：" << total << endl;

    return 0;
}

// TODO: define sumArray here
int sumArray(int arr[], int size) {
    int sum = 0;
    for (int i = 0; i < size; i++) {
        sum += arr[i];
    }
    return sum;
}