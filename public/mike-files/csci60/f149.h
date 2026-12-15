// Bag.h
#ifndef BAG_H
#define BAG_H
#include <iostream>
using namespace std;

template<typename T>
class Bag {
private:
    T* data;
    int capacity;
    int size_;

    void expand();  // 当数组满时扩展容量

public:
    Bag();
    Bag(const Bag& other);           // 拷贝构造
    ~Bag();                          // 析构函数
    Bag& operator=(const Bag& other); // 赋值运算符

    void insert(const T& value);
    bool erase_one(const T& value);
    int size() const;
    int count(const T& value) const;
    T& operator[](int index);

    template<typename U>
    friend ostream& operator<<(std::ostream& out, const Bag<U>& bag);
};

template<typename T>
Bag<T>::Bag() : capacity(10), size_() {
    data = new T[capacity];
}
template<typename T>
Bag<T>::Bag(const Bag& other) : capacity(other.capacity), size_(other.size_) {
    data = new T[capacity];
    for (int i = 0; i < size_; i++) {
        data[i] = other.data[i];
    }
}
template<typename T>
Bag<T>::~Bag() {
    delete[] data;
}
template<typename T>
Bag<T>& Bag<T>::operator=(const Bag& other) {
    if (this == &other) {
        return *this;
    }
    delete[] data;
    data = new T[other.capacity];
    capacity = other.capacity;
    size_ = other.size_;
    for (int i = 0; i < other.size_; i++) {
        data[i] = other.data[i];
    }
    return *this;
}
template<typename T>
void Bag<T>::expand() {
    capacity *= 2;
    T* new_data = new T[capacity];
    for (int i = 0; i < size_; i++) {
        new_data[i] = data[i];
    }
    delete[] data;
    data = new_data;
}
template<typename T>
void Bag<T>::insert(const T& value) {
    if (size_ == capacity) {
        expand();
    }
    data[size_++] = value;
}
template<typename T>
bool Bag<T>::erase_one(const T& value) {
    for (int i = 0; i < size_; i++) {
        if (data[i] == value) {
            for (int j = i; j < size_-1; j++) {
                data[j] = data[j + 1];
            }
            data[size_--] = 0;
            return true;
        }
    }
    return false;
}
template<typename T>
int Bag<T>::size() const {
    return size_;
}
template<typename T>
int Bag<T>::count(const T& value) const {
    int c = 0;
    for (int i = 0; i < size_; i++) {
        if (data[i] == value) c++;
    }
    return c;
}
template<typename T>
T& Bag<T>::operator[](int index) {
    return data[index]; // 不做越界检查
}
template<typename T>
ostream& operator<<(ostream& out, const Bag<T>& bag) {
    for (int i = 0; i < bag.size_; i++) {
        out << bag.data[i] << " ";
    }
    return out;
}

#endif