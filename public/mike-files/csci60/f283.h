// linkedlist.h
// 改写版：按照 Course Instructor 教师风格（CSCI 60）
// 链表模板类

#ifndef LINKEDLIST_H
#define LINKEDLIST_H

#include <iostream>
#include <cstddef>
using std::ostream;
using std::size_t;

// 前置声明
template <typename T>
class LinkedList;

template <typename T>
class LinkedListIterator;

// ============================================================
// Node 类
// ============================================================
template <typename T>
class node {
public:
    // 构造函数：创建一个新节点
    node(T data = T(), node<T>* link = nullptr)
        : data_(data), link_(link) {
    }

    // 访问函数（const）
    T data() const { return data_; }
    node<T>* link() const { return link_; }

    // 修改函数
    void set_data(T newdata) { data_ = newdata; }
    void set_link(node<T>* newlink) { link_ = newlink; }

private:
    T data_;
    node<T>* link_;
};

// ============================================================
// 链表工具函数
// ============================================================

template <typename T>
void list_clear(node<T>*& head, node<T>*& tail) {
    node<T>* next;
    while (head != nullptr) {
		next = head->link();// 保存下一个节点
        delete head;
        head = next;
    }
    tail = nullptr;
}

template <typename T>
void list_insert_tail(node<T>*& head, node<T>*& tail, T val) {
    node<T>* temp = new node<T>(val, nullptr);
    if (tail == nullptr) {
        head = tail = temp;
    }
    else {
        tail->set_link(temp);
        tail = tail->link();
    }
}

template <typename T>
bool list_search(const node<T>* head, T val) {
    if (head == nullptr) {
        return false;
    }
    if (head->data() == val) {
        return true;
    }
	return list_search(head->link(), val);// 递归搜索
}

template <typename T>
size_t list_size(const node<T>* head) {
    if (head == nullptr) {
        return 0;
    }
	return 1 + list_size(head->link());// 递归计算大小
}

// ============================================================
// LinkedListIterator 迭代器类
// ============================================================
template <typename T>
class LinkedListIterator {
public:
    LinkedListIterator(node<T>* current = nullptr) : current_(current) {}

    bool operator !=(const LinkedListIterator& rhs) const {
        return current_ != rhs.current_;
    }

    bool operator ==(const LinkedListIterator& rhs) const {
        return current_ == rhs.current_;
    }

    T operator *() const {
        return current_->data();
    }

    LinkedListIterator& operator ++() {
        if (current_ != nullptr) {
            current_ = current_->link();
        }
        return *this;
    }

private:
    node<T>* current_;

    friend class LinkedList<T>;
};

// ============================================================
// LinkedList 链表类
// ============================================================
template <typename T>
class LinkedList {
public:
    // Milestone 1: 基础结构和插入
    LinkedList();
    void insert_back(T val);
    size_t size() const { return size_; }

    // Milestone 2: 搜索和访问
    bool search(T val) const;
    int index_of(T val) const;
    template <typename U>
    friend ostream& operator <<(ostream& out, const LinkedList<U>& list);

    // Milestone 3: 删除和内存管理
    bool remove_first(T val);
    size_t remove_all(T val);
    ~LinkedList();
    LinkedList(const LinkedList<T>& other);
    LinkedList<T>& operator =(const LinkedList<T>& rhs);

    // Milestone 4: 迭代器支持
    LinkedListIterator<T> begin() const;
    LinkedListIterator<T> end() const;

private:
    node<T>* head;
    size_t size_;
};

// ============================================================
// LinkedList 实现
// ============================================================

template <typename T>
LinkedList<T>::LinkedList() : head(nullptr), size_(0) {}

template <typename T>
void LinkedList<T>::insert_back(T val) {
    if (head == nullptr) {
        head = new node<T>(val, nullptr);
    }
    else {
        node<T>* current = head;
        while (current->link() != nullptr) {
            current = current->link();
        }
        current->set_link(new node<T>(val, nullptr));
    }
    size_++;
}

template <typename T>
bool LinkedList<T>::search(T val) const {
    return list_search(head, val);
}

template <typename T>
int LinkedList<T>::index_of(T val) const {
    node<T>* current = head;
    int index = 0;

    while (current != nullptr) {
        if (current->data() == val) {
            return index;
        }
        current = current->link();
        index++;
    }

    return -1;
}

template <typename T>
ostream& operator <<(ostream& out, const LinkedList<T>& list) {
    node<T>* current = list.head;

    bool first = true;
    while (current != nullptr) {
        if (!first) {
            out << " ";
        }
        out << current->data();
        current = current->link();
        first = false;
    }

    return out;
}

template <typename T>
bool LinkedList<T>::remove_first(T val) {
    if (head != nullptr && head->data() == val) {
        node<T>* temp = head;
        head = head->link();
        delete temp;
        size_--;
        return true;
    }

    node<T>* current = head;
    while (current != nullptr && current->link() != nullptr) {
        if (current->link()->data() == val) {
            node<T>* temp = current->link();
            current->set_link(current->link()->link());
            delete temp;
            size_--;
            return true;
        }
        current = current->link();
    }

    return false;
}

template <typename T>
size_t LinkedList<T>::remove_all(T val) {
    size_t count = 0;
    while (remove_first(val)) {
        count++;
    }
    return count;
}

template <typename T>
LinkedList<T>::~LinkedList() {
    node<T>* tail = nullptr;
    list_clear(head, tail);
    size_ = 0;
}

template <typename T>
LinkedList<T>::LinkedList(const LinkedList<T>& other)
    : head(nullptr), size_(0) {

    node<T>* current = other.head;
    node<T>* tail = nullptr;

    while (current != nullptr) {
        list_insert_tail(head, tail, current->data());
        current = current->link();
        size_++;
    }
}

template <typename T>
LinkedList<T>& LinkedList<T>::operator =(const LinkedList<T>& rhs) {
    if (this == &rhs) {
        return *this;
    }

    node<T>* tail = nullptr;
    list_clear(head, tail);
    size_ = 0;

    node<T>* current = rhs.head;
    tail = nullptr;

    while (current != nullptr) {
        list_insert_tail(head, tail, current->data());
        current = current->link();
        size_++;
    }

    return *this;
}

template <typename T>
LinkedListIterator<T> LinkedList<T>::begin() const {
    return LinkedListIterator<T>(head);
}

template <typename T>
LinkedListIterator<T> LinkedList<T>::end() const {
    return LinkedListIterator<T>(nullptr);
}

#endif // LINKEDLIST_H