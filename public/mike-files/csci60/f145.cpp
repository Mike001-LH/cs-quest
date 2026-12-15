//题目10: 写一个模板函数，实现通用的swap：
#include<iostream>
using namespace std;

template <typename T>
void swap(T& a, T& b) {
	T temp = a;
	a = b;
	b = temp;
}

//题目11: 从内存中写出一个简单的Stack模板类，包括push, pop, top, isEmpty。
template <typename T>
class stack {
public:
	Stack();
	bool isEmpty() const;
	void push(const T& item);//用来添加元素
	void pop();
	T top() const;//用来返回栈顶元素
private:
	static const int CAPACITY = 100;
	T data[CAPACITY];
	int used;
};

//implementation

template <typename T>
stack<T>::stack() : used(0) {}//这里不能写成stack()，要写成stack<T>()，因为是模板类

template <typename T>
bool stack<T>::isEmpty() const {
	return used == 0;
}

template <typename T>
void stack<T>::push(const T& item) {
	if (used < CAPACITY) {
		data[used++] = item;
	}
	else {
		cout << "Stack is full!" << endl;
	}
}

template <typename T>
void stack<T>::pop() {
	if (!isEmpty()) {
		data[--used];
	}
	else {
		cout << "Stack is empty!" << endl;
	}
}

template <typename T>
T stack<T>::top() const {
	if (!isEmpty()) {
		return data[used - 1];
	}
	else {
		cout << "Stack is empty!" << endl;
		//返回一个默认值
		return T();//调用默认构造函数,默认值为0或空
	}
}

int main() {
	Stack<int> s;

	s.push(10);
	s.push(20);
	s.push(30);

	cout << s.top() << endl;   // 输出 30
	s.pop();
	cout << s.top() << endl;   // 输出 20

	return 0;
}
