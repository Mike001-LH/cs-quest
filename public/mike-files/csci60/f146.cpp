#include <iostream>
using namespace std;

class Node {
public:
	Node(const int& d = 0, Node* l = nullptr) : data_(d), link_(l) {}
	int data() const { return data_; }
	Node* link() const { return link_; }
	void set_data(const int& val) { data_ = val; }
	void set_link(Node* new_link) { link_ = new_link; }
private:
	int data_;
	Node* link_;
};

class Bag {
public:
	Bag() : capacity_(10), size_(0), data_(new int[capacity_]) {}
	~Bag() { delete[] data_; }
	void insert(const int& val) {
		if (size_ >= capacity_) {
			capacity_ *= 2;
			int* new_data = new int[capacity_];
			for (int i = 0; i < size_; i++) {
				new_data[i] = data_[i];
			}
			delete[] data_;
			data_ = new_data;
		}
		data_[size_++] = val;
	}
	friend ostream& operator<<(ostream& o, const Bag& bag) {//因为左操作数o不是Bag类的对象，所以不能是成员函数，必须加入friend
		for (int i = 0; i < bag.size_; i++) {
			o << bag.data_[i] << " ";
		}
		return o;
	}
	void clear() {
		for(int i = 0; i < size_; i++) {
			data_[i] = 0;
		}
		size_ = 0;
	}

private:
	int* data_;
	int capacity_;
	int size_;
};

ostream& operator<<(ostream& o, const Node* curr) {
	while (curr != nullptr) {
		o << curr->data() << " ";
		curr = curr->link();
	}
	return o;
}

int length(const Node* head) {//传入一个节点指针，返回链表长度
	if (head == nullptr) return 0;
	return 1 + length(head->link());
}

int sum(const Node* head) {//传入一个节点指针，返回链表中所有数据的和
	//使用递归
	//if (head == nullptr) return 0;
	//return head->data() + sum(head->link());
	//如果不用递归，可以用循环
	int total = 0;
	for (; head != nullptr; head = head->link()) {
		total += head->data();
	}
	return total;
}
