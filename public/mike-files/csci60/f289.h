// CSCI 60 期末编码题 - 精简代码框架
// 根据你上传的 node.h, bag.h, l_iterator.h, garray.h 的代码风格

#ifndef CSCI60_FRAMEWORK_H
#define CSCI60_FRAMEWORK_H

#include <iostream>
using std::cout;
using std::endl;
using std::ostream;

// ============================================================================
// 题目 1-5: 基础概念 - 在这里完成
// ============================================================================

// 题目1: 完成 node<T> 的实现（或使用你上传的 node.h）
// 题目2: 完成 list_insert_head 和 list_remove_one
// 题目3: 完成 L_iterator<T> 的 operator++
// 题目4: 完成 Bag<T>::operator=
// 题目5: 完成 GArray 和 GA_Iterator
template <typename T>
class node {
public:
	node(const T& data, node<T>* link = nullptr) : data_(data), link_(link) {}
	T data() const { return data_; }
	node<T>* link() const { return link_; }
	void set_data(const T& newdata) { data_ = newdata; }
	void set_link(node<T>* newlink) { link_ = newlink; }
	//2:
	void list_insert_head(node<T>*& head, node<T>*& tail, const T& val) {}
	void list_remove_one(node<T>*& head, node<T>*& tail, const T& val) {}
	size_t list_count(node<T>* head, const T& target) {}
	void list_clear(node<T>*& head, node<T>*& tail) {}

private:
	T data_;
	node<T>* link_;
};

template <typename T>
class L_iterator {
public:
	L_iterator(node<T>* start) : current_(start) {}
	T& operator*() const {
		return current_->data();//返回的是节点的数据，所以用T&而不是node<T>*&
	}
	L_iterator& operator++() {
		if (current_ != nullptr) {
			current_ = current_->link();
		}
		return *this;
	}
	bool operator!=(const L_iterator& other) const {
		return current_ != other.current_;
	}

private:
	node<T>* current_;
};



// ============================================================================
// 题目 6-10: 链表操作和迭代器应用
// ============================================================================

template <typename T>
void list_insert_head(node<T>*& head, node<T>*& tail, const T& val) {
	// TODO: 实现在链表头部插入
	// 需要处理：空链表情况，更新head和tail
	node<T>* new_node = new node<T>(val, head);
	head = new_node;
	//check if the list was empty
	if (tail == nullptr) {
		tail = head;
	}
}

template <typename T>
bool list_remove_one(node<T>*& head, node<T>*& tail, const T& val) {
	// TODO: 删除链表中第一个等于val的节点
	// 返回：找到并删除返回true，否则false
	// 需要处理：删除头节点，删除尾节点，链表变空
	if (head == nullptr) {
		return false;
	}
	if (head->data() == val) {
		node<T>* temp = head;
		head = head->link();
		delete temp;
		if (head == nullptr) {
			tail = nullptr; // List is now empty
		}
		return true;
	}
	// 情况2：删除的是中间或尾部节点
	node<T>* curr = head;
	while (curr->link() != nullptr) {
		if (curr->link()->data() == val) {
			node<T>* temp = curr->link();
			curr->set_link(temp->link());
			delete temp;

			// 如果删除的是尾节点，更新 tail
			if (curr->link() == nullptr) {
				tail = curr;
			}
			return true;
		}
		curr = curr->link();
	}
	return false;  // 没找到
}

template <typename T>
size_t list_count(node<T>* head, const T& target) {
	// TODO: 计算链表中值为target的节点个数
	size_t count = 0;
	while (head != nullptr) {
		if (head->data() == target) {
			count++;
		}
		head = head->link();
	}
	return count;
}

template <typename T>
void list_clear(node<T>*& head, node<T>*& tail) {
	while (head != nullptr) {
		node<T>* temp = head;
		head = head->link();
		delete temp;
	}
	tail = nullptr; // Update tail to nullptr since the list is now empty
}

template <typename T>
void list_copy(node<T>*& head, node<T>*& tail, node<T>* source) {
	// TODO: 从source链表深拷贝到head/tail
	head = nullptr;
	tail = nullptr;
	while (source != nullptr) {
		node<T>* new_node = new node<T>(source->data());
		if (head == nullptr) {
			head = tail = new_node;
		}
		else {
			tail->set_link(new_node);
			tail = new_node;
		}
		source = source->link();
	}
}

// ============================================================================
// 题目 11-15: GArray 迭代器和优化
// ============================================================================

class GA_Iterator {
public:
	// TODO: 实现构造函数、operator*、operator!=、operator++
	GA_Iterator(int* head, int* tail) : current_(head), end_(tail) {}
	bool operator !=(const GA_Iterator& other) const {
		return current_ != other.current_;
	}
	
private:
	// TODO: 需要什么成员变量？
};

// 在 GArray 中添加：
class GArray_WithIterator {
public:
	// TODO: 添加 begin() 和 end() 函数

	// 声明友元
	friend class GA_Iterator;
private:
	int* data_;
	size_t size_;
};

// ============================================================================
// 题目 16-20: 高级容器
// ============================================================================

// Stack<T> - 基于链表
template <typename T>
class Stack {
public:
	Stack();
	Stack(const Stack<T>& other);
	Stack<T>& operator=(const Stack<T>& rhs);
	~Stack();

	void push(const T& val);
	T pop();
	T top() const;
	bool is_empty() const;
	size_t size() const;

private:
	// TODO: 使用 node<T>* 实现
};

// Queue<T> - 基于链表
template <typename T>
class Queue {
public:
	Queue();
	Queue(const Queue<T>& other);
	Queue<T>& operator=(const Queue<T>& rhs);
	~Queue();

	void enqueue(const T& val);
	T dequeue();
	T front() const;
	bool is_empty() const;

private:
	// TODO: 使用 node<T>* 和 head/tail 实现
};

#endif