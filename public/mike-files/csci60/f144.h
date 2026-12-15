#ifndef BAG_H
#define BAG_H
#include <iostream>
class Bag {
public:
	//constuctors and destructor
	Bag();
	Bag(const Bag& other);// Copy constructor//这里const是必须的，因为传入的对象不应该被修改，同时引用可以避免不必要的拷贝，提高效率。
	~Bag();
	//assignment operator
	Bag& operator=(const Bag& other);//=之所以要返回Bag&，是为了允许链式赋值，例如a = b = c;。返回引用避免了不必要的拷贝，提高了效率。
	//other member functions
	int Size() const;
	bool insert(int value);
	bool erase_one(int value);
	int erase(int value);
	//output operator
	friend ostream& operator<<(ostream& out, const Bag& b);
private:
	int* data;
	int capacity;
	int size;
};

#endif



//题目9：
//追踪什么时候调用 Big Three（拷贝构造、析构、赋值运算符）
/*
Bag b1;          // ?         // 默认构造函数
b1.insert(5);    // ?         // insert called
Bag b2 = b1;     // ?         // 拷贝构造函数调用
Bag b3;          // ?         // 默认构造函数
b3 = b1;         // ?         // 赋值运算符调用
b1 = b1;         // ?（自赋值） // 自赋值处理
*/
