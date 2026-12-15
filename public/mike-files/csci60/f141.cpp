//题目7: 写一个函数，用new分配动态数组，填充数据，返回指针。调用者需要用delete[]释放。
#include <iostream>
using namespace std;

int* createDynamicArray(int size) {
	int* arr = new int[size];
	for (int i = 0; i < size; i++) {
		arr[i] = i + 1; // 填充数据为1到size
	}
	return arr;// 返回指针,调用者需要用delete[]释放
}

int* make_array(int size, int value) {
	int* arr = new int[size];

	for (int i = 0; i < size; i++) {
		arr[i] = value;     // 全部填成同一个值
	}
	return arr;
}


int main() {
	int size;
	cout << "Enter the size of the dynamic array: ";
	cin >> size;
	int* myArray = createDynamicArray(size);
	cout << "Dynamic array elements: ";
	for (int i = 0; i < size; i++) {
		cout << myArray[i] << " ";
	}
	cout << endl;
	delete[] myArray; // 释放动态数组
	return 0;
}