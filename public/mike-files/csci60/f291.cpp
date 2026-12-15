#include<iostream>
using namespace std;

template <typename T>
class node {
public:
	node(T data, node<T>* link = nullptr) : data_(data), link_(link) {}
	T data() const { return data_; }//返回节点数据的引用
	node<T>* link() { return link_; }
	void set_link(node<T>* newlink) { link_ = newlink; }
	node<T>* get_link() const { return link_; }
private:
	T data_;//在 node 这个类里面，你用 T 来表示 “节点保存的数据的类型”：//T 表示数据类型，可以是 int、double、string，甚至是自定义类型
	node<T>* link_;//想表示“一个节点对象 / 节点指针” → 写 node<T> 或 node<T>* //node<T>表示节点对象，node<T>*表示节点指针
};

template <typename T>
class LinkedListIterator;   // 前向声明

template <typename T>
class LinkedList {
public:
	LinkedList() : head(nullptr), tail(nullptr) {}
	void push_front(const T& value) {
		node<T>* newNode = new node<T>(value, head);
		head = newNode;
		if (tail == nullptr) {//之所以用tail判定是否为空链表，是因为head在插入第一个节点后就不再是nullptr了
			tail = newNode;
		}
	}
	void push_back(const T& value) {
		node<T>* newNode = new node<T>(value, nullptr);
		if (tail != nullptr) {
			tail->set_link(newNode);
		}
		tail = newNode;
		if (head == nullptr) {
			head = newNode;
		}
	}
	LinkedListIterator<T> begin() {
		return LinkedListIterator<T>(head);//调用迭代器的构造函数，传入head指针
	}
	LinkedListIterator<T> end() {
		return LinkedListIterator<T>(nullptr);//尾后迭代器指向nullptr
	}
};

template <typename T>
class LinkedListIterator {
public:
	LinkedListIterator(node<T>* start) : current(start) {}
	T& operator*() const {
		return current->data();
	}
	LinkedListIterator& operator++() {//前置 ++ (++it)：修改自己 → 返回修改后的迭代器
		if (current != nullptr) {
			current = current->link();
		}
		return *this;
	}
	LinkedListIterator operator++(int) {//后置 ++ (it++)：先保存旧值 → 自己前进 → 返回旧值（临时对象）
		LinkedListIterator temp = *this;//保存旧值
		++(*this);						//调用前置 ++ 让自己前进
		return temp;					//返回旧值（值拷贝）
	}
	bool operator==(const LinkedListIterator& other) const {
		return current == other.current;
	}
	bool operator!=(const LinkedListIterator& other) const {
		return current != other.current;
	}
private:
	node<T>* current;
};

template <typename T>
class ReverseIterator {
public:
	ReverseIterator(node<T>* head) : current(head), index(0) {
		// Move to the last node
		while (current != nullptr && current->link() != nullptr) {
			current = current->link();
			index++;
		}
	}
	T& operator*() {
		return current->data();
	}
	ReverseIterator& operator++() {
		if (current != nullptr) {
			current = current->link();
			index--;
		}
		return *this;
	}
	bool operator!=(const ReverseIterator& rhs) const {
		return current != rhs.current;
	}
private:
	node<T>* current;
	int index;
};

template <typename T, typename Predicate>
class FilterIterator {
public:
	FilterIterator(node<T>* start, node<T>* end, Predicate p) : current(start), end_(end), pred(p) {
		skip_invalid();
	}

	T& operator*() {
		return current->data();
	}
	FilterIterator& operator++() {
		if (current != end_) {
			current = current->link();
			skip_invalid();
		}
		return *this;
	}
	bool operator!=(const FilterIterator& rhs) const {
		return current != rhs.current;
	}

private:
	node<T>* current;	// 当前节点
	node<T>* end_;		// 结束节点
	Predicate pred;		// 过滤条件, pred(x)为true

	void skip_invalid() {
		while (current != end_ && !pred(current->data())) {
			current = current->link();
		}
	}

};

class EvenIterator {
public:
	EvenIterator(node<int>* start) : current(start) {//构造函数，初始化current指向start节点
		skip_to_even();//确保current指向第一个偶数节点
	}

	int& operator*() {
		return current->data();//返回当前节点的数据引用
	}
	EvenIterator& operator++() { // 跳到下一个偶数
		current = current->link();//先移动到下一个节点
		skip_to_even();//跳过非偶数节点
		return *this;
	}
	bool operator!=(const EvenIterator& rhs) const {
		return current != rhs.current;
	}

private:
	node<int>* current;
	void skip_to_even() {
		while (current != nullptr && current->data() % 2 != 0) {//如果当前节点不是偶数，就继续往下找
			current = current->link();
		}
		if (current == nullptr) {//如果找到了链表末尾，直接返回
			return;
		}
	}
};

/*
要求：
不能修改节点值（只能 const int& operator*() const）
必须支持前向迭代
必须能与普通 iterator 做比较（== / !=）
*/
class ConstIterator {
public:
	ConstIterator(node<int>* p) : current(p) {}//构造函数，初始化 current 指向节点 p

	const int& operator*() const {
		return current->data();//返回当前节点的数据的常量引用
	}
	ConstIterator& operator++() {
		if (current != nullptr) {
			current = current->link();//前进到下一个节点
		}
		return *this;
	}
	bool operator==(const ConstIterator& rhs) const {
		return current == rhs.current;
	}
	bool operator!=(const ConstIterator& rhs) const {
		return current != rhs.current;
	}

private:
	node<int>* current;
};
