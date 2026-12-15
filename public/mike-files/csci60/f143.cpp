#include<iostream>
#include "BigThree.h"
using namespace std;
//Week 5: 动态内存和Big Three
/*
题目8: 不看代码，写出以下三个函数的签名和实现：
拷贝构造函数 (copy constructor)
析构函数 (destructor)
赋值运算符 (assignment operator)
*/

Bag::Bag() : data(nullptr), capacity(0), size(0) {}
Bag::Bag(const Bag& other) {
	capacity = other.capacity;
	size = other.size;
	if (other.data != nullptr) {
		data = new int[capacity];
		for (int i = 0; i < size; i++) {
			data[i] = other.data[i];
		}
	}
	else {
		data = nullptr;// 处理other.data为nullptr的情况
	}
}
Bag::~Bag() {
	delete[] data;
}
Bag& Bag::operator=(const Bag& other) {
	if (this != &other) {
		delete[] data;
		capacity = other.capacity;
		size = other.size;
		if (other.data != nullptr) {
			data = new int[capacity];
			for (int i = 0; i < size; i++) {
				data[i] = other.data[i];
			}
		}
	}
	return *this;
}
int Bag::Size() const {
	return size;
}
bool Bag::insert(int value) {
	// 扩容
	if (size == capacity) {
		int newCap = (capacity == 0) ? 1 : capacity * 2;
		int* newData = new int[newCap];
		for (int i = 0; i < size; i++) {
			newData[i] = data[i];
		}
		delete[] data;
		data = newData;
		capacity = newCap;
	}
	// 通用插入逻辑
	data[size] = value;
	size++;
	return true;
}

bool Bag::erase_one(int value) {
	for (int i = 0; i < size; i++) {
		if (data[i] == value) {
			for (int j = i; j < size - 1; j++) {
				data[j] = data[j + 1];
			}
			size--;
			return true;
		}
	}
	return false;
}

int Bag::erase(int value) {
	int count = 0;
	for (int i = 0; i < size; i++) {
		if (data[i] == value) {
			count++;
			erase_one(value);
			i--; // 调整索引以检查新移入的位置
		}
	}
	return count;
}

ostream& operator<<(ostream& out, const Bag& b) {
	out << "{";
	for (int i = 0; i < b.size; i++) {
		out << b.data[i];
		if (i < b.size - 1) {
			out << ", ";
		}
	}
	out << "}";
	return out;
}