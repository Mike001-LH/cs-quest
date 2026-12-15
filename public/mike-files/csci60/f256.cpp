/*
题目 1: 动态数组的内存管理
问题描述：请编写一个程序，使用动态数组管理一组整数。完成以下要求：
使用 new[] 分配一个整数数组，大小由用户输入。
让用户输入该数组的内容。
通过指针算术运算打印出数组的内容。
允许用户调整数组的大小，创建一个新数组并将原数组的内容复制到新数组中，删除旧的数组。
*/
#include <iostream>
using namespace std;

int main() {
	int size;
	cout << "input size of dynamic array" << endl;
	cin >> size;
	int* arr = new int[size];
	cout << "now input the numbers in the dynamic array" << endl;
	for (int i = 0; i < size; i++) {
		int num;
		cin >> num;
		arr[i] = num;
	}
	cout << "now we will output the number you have written in the dynamic array" << endl;
	for (int i = 0; i < size; i++) {
		cout << *(arr + i) << " ";
	}
	cout << endl;
	cout << "if you want to adjust the size of the array, now enter extra size" << endl;
	int extra;
	cin >> extra;
	int* bigArray = new int[size+extra];
	for (int i = 0; i < size; i++) {
		bigArray[i] = arr[i];
	}
	for (int i = size; i < (size + extra); i++) {
		cin >> bigArray[i];
	}
	// Free the old array memory
	delete[] arr;
	arr = bigArray;  // Point arr to the new array

	cout << "Now the new array is:" << endl;
	for (int i = 0; i < (size + extra); i++) {
		cout << arr[i] << " ";//这里，由于arr已经指向了bigArray，所以我们可以直接通过arr来访问新数组的内容
	}
	cout << endl;
	// Clean up memory
	delete[] arr;
	arr = nullptr;
	cout << "All heap memory freed successfully" << endl;
	return 0;
}