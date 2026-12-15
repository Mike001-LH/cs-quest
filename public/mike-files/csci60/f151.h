// Bag.h
#ifndef BAG_H
#define BAG_H
#include "Node.h"
#include <iostream>
using namespace std;

class Bag {
private:
    Node* head;

    Node* find_node(int value);  // 找到第一个值为value的节点，返回nullptr如果不存在

public:
    // 迭代器类
    class Iterator {
    private:
        Node* current;

    public:
        Iterator(Node* ptr = nullptr) : current(ptr) {}

        int& operator*();           // 解引用，返回当前节点的data
        Iterator& operator++();     // 前缀递增
        Iterator operator++(int);   // 后缀递增
        bool operator==(const Iterator& other) const;
        bool operator!=(const Iterator& other) const;
    };

    typedef Iterator iterator;

    // Bag成员函数
    Bag();
    Bag(const Bag& other);
    ~Bag();
    Bag& operator=(const Bag& other);

    void insert(int value);
    bool erase_one(int value);
    int size() const;
    int count(int value) const;

    iterator begin();
    iterator end();

    friend ostream& operator<<(ostream& out, const Bag& bag);
};
Node* Bag::find_node(int value) {
    Node* current = head;
    while (current != nullptr) {
        if (current->data() == value) {
			return current;
        }
		current = current->link();
    }
    return nullptr;
}

Bag::Bag() : head(nullptr) {}
Bag::Bag(const Bag& other) : head(nullptr) {
    if (other.head == nullptr) {
        return;
	}
    // 创建第一个节点
    head = new Node(other.head->data());
    Node* currentNew = head;      // 指向当前新链表的最后一个节点
    Node* currentOther = other.head->link();  // 指向other链表的下一个节点
    // 逐个复制剩余节点
    while (currentOther != nullptr) {
        Node* newNode = new Node(currentOther->data());
		currentNew->set_link(newNode);// 连接新节点
		currentNew = newNode;// 移动到新链表的最后一个节点
		currentOther = currentOther->link();// 移动到other链表的下一个节点来继续复制
    }
    // 确保最后一个节点的link为nullptr
    currentNew->set_link(nullptr);
}
Bag::~Bag() {
    Node* current = head;
    while (current != nullptr) {
        Node* temp = current;
		current = current->link();
		delete temp;
    }
    head = nullptr;
}
Bag& Bag::operator=(const Bag& other) {
    if (this == &other) {
		return *this; // 自我赋值检查
    }
	// 释放当前Bag的资源
	this->begin()->~Bag();
	// 复制other的内容
    if (other.head == nullptr) {
        head = nullptr;
		return *this;
    }
    head = new Node(other.head->data());
    Node* currentNew = head;      // 指向当前新链表的最后一个节点
    Node* currentOther = other.head->link();  // 指向other链表的下一个节点
    // 逐个复制剩余节点
    while (currentOther != nullptr) {
        Node* newNode = new Node(currentOther->data());
        currentNew->set_link(newNode);// 连接新节点
        currentNew = newNode;// 移动到新链表的最后一个节点
        currentOther = currentOther->link();// 移动到other链表的下一个节点来继续复制
    }
    // 确保最后一个节点的link为nullptr
    currentNew->set_link(nullptr);
	return *this;
}
void Bag::insert(int value) {
    Node* newNode = new Node(value);
	newNode->set_link(head);//往头部插入新节点
    head = newNode;
}
bool Bag::erase_one(int value) {
    // 特殊情况：删除头节点
    if (head != nullptr && head->data() == value) {
        Node* temp = head;
        head = head->link();
        delete temp;
        return true;
    }

    // 查找要删除的节点和它的前驱节点
    Node* current = head;
    while (current != nullptr && current->link() != nullptr) {
        if (current->link()->data() == value) {
            Node* temp = current->link();
            current->set_link(temp->link());
            delete temp;
            return true;
        }
        current = current->link();
    }

    return false;
}
int Bag::size() const {
    int count = 0;
    Node* current = head;
    while (current != nullptr) {
        count++;
        current = current->link();
    }
    return count;
}
int Bag::count(int value) const {
    int cnt = 0;
    Node* current = head;
    while (current != nullptr) {
        if (current->data() == value) {
            cnt++;
        }
        current = current->link();
    }
    return cnt;
}
Bag::iterator Bag::begin() {
    return Iterator(head);
}
Bag::iterator Bag::end() {
    return Iterator(nullptr);
}
int& Bag::Iterator::operator*() {
    return current->data();
}
Bag::Iterator& Bag::Iterator::operator++() {//由于Iterator是Bag的嵌套类，所以这里需要加上Bag::
    if (current != nullptr) {
        current = current->link();
    }
    return *this;
}
Bag::Iterator Bag::Iterator::operator++(int) {//由于Iterator是Bag的嵌套类，所以这里需要加上Bag::
    Iterator old = *this;
    if (current != nullptr) {
        current = current->link();
    }
    return old;
}
bool Bag::Iterator::operator==(const Iterator& other) const {
    return current == other.current;
}
bool Bag::Iterator::operator!=(const Iterator& other) const {
    return current != other.current;
}
ostream& operator<<(ostream& out, const Bag& bag) {
    Node* current = bag.head;
    while (current != nullptr) {
        out << current->data() << " ";
        current = current->link();
    }
    return out;
}

#endif