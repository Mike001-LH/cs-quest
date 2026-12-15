/*
====================================================================
CSCI 60 - C++ 代码模板大全（根据你的进度整理）
====================================================================
从 Lab 1 到 Lab 10 的核心代码模板
====================================================================
*/

#include <iostream>
#include <vector>
using namespace std;

// ============================================================
// 第一章：基础语法 & 控制流
// ============================================================

/*
【模板 1.1】基本的 main 函数结构
*/
int main() {
    // 声明变量
    int x = 10;
    string name = "Mike";

    // 条件判断
    if (x > 5) {
        cout << "x 大于 5" << endl;
    }
    else {
        cout << "x 小于等于 5" << endl;
    }

    // 循环
    for (int i = 0; i < 5; i++) {
        cout << i << endl;
    }

    return 0;
}

/*
【模板 1.2】switch 语句
*/
void switch_example(int choice) {
    switch (choice) {
    case 1:
        cout << "选择 1" << endl;
        break;
    case 2:
        cout << "选择 2" << endl;
        break;
    default:
        cout << "默认选择" << endl;
    }
}

// ============================================================
// 第二章：数组与指针
// ============================================================

/*
【模板 2.1】静态数组
*/
void array_example() {
    int arr[5] = { 1, 2, 3, 4, 5 };  // 声明和初始化

    // 遍历数组
    for (int i = 0; i < 5; i++) {
        cout << arr[i] << endl;
    }

    // 访问元素
    arr[0] = 10;
}

/*
【模板 2.2】指针基础
*/
void pointer_example() {
    int x = 5;
    int* ptr = &x;      // 指针指向变量地址

    cout << *ptr << endl;   // 解引用：输出 5
    cout << ptr << endl;    // 输出地址

    *ptr = 10;          // 通过指针修改值
}

/*
【模板 2.3】动态数组（最重要！）
*/
void dynamic_array_example() {
    int size = 5;

    // 分配内存
    int* arr = new int[size];

    // 初始化
    for (int i = 0; i < size; i++) {
        arr[i] = i * 2;
    }

    // 使用
    cout << arr[0] << endl;

    // 释放内存（重要！）
    delete[] arr;
    arr = nullptr;  // 养成习惯，避免悬挂指针
}

/*
【模板 2.4】指针数组 vs 数组指针
*/
void pointer_array_example() {
    // 指针数组：数组里存指针
    int* ptrs[3];  // 三个指针
    int a = 1, b = 2, c = 3;
    ptrs[0] = &a;
    ptrs[1] = &b;
    ptrs[2] = &c;

    // 数组指针：指向整个数组
    int arr[5] = { 1, 2, 3, 4, 5 };
    int (*ptr_arr)[5] = &arr;  // 指向数组的指针
}

// ============================================================
// 第三章：函数与参数传递
// ============================================================

/*
【模板 3.1】按值传递（拷贝）
*/
void pass_by_value(int x) {
    x = 100;  // 只修改拷贝，不影响原值
}

/*
【模板 3.2】按引用传递（别名）
*/
void pass_by_reference(int& x) {
    x = 100;  // 修改原值
}

/*
【模板 3.3】按指针传递
*/
void pass_by_pointer(int* ptr) {
    *ptr = 100;  // 通过解引用修改原值
}

/*
【模板 3.4】const 参数
*/
void pass_const_reference(const string& s) {
    cout << s << endl;  // 只能读，不能修改
    // s = "new";  // ❌ 编译错误
}

/*
【模板 3.5】返回引用（小心！）
*/
int& return_reference(int& x) {
    return x;  // ✅ 安全：返回参数引用
}

int& bad_return_reference() {
    int x = 5;
    // return x;  // ❌ 危险：返回本地变量引用
}

// ============================================================
// 第四章：类与对象
// ============================================================

/*
【模板 4.1】最基本的类结构
*/
class SimpleClass {
public:
    // 构造函数
    SimpleClass(int data = 0) : data_(data) {}

    // const 访问器（只读）
    int get_data() const {
        return data_;
    }

    // 修改器（可写）
    void set_data(int new_data) {
        data_ = new_data;
    }

private:
    int data_;
};

/*
【模板 4.2】带指针的类（需要 Big Three）
*/
class ClassWithPointer {
public:
    // 构造函数
    ClassWithPointer(int size = 10) {
        data_ = new int[size];
        size_ = size;
    }

    // 拷贝构造函数（Big Three #1）
    ClassWithPointer(const ClassWithPointer& other) {
        size_ = other.size_;
        data_ = new int[size_];
        for (int i = 0; i < size_; i++) {
            data_[i] = other.data_[i];
        }
    }

    // 赋值运算符（Big Three #2）
    ClassWithPointer& operator=(const ClassWithPointer& other) {
        if (this != &other) {  // 自赋值检查
            delete[] data_;      // 释放旧内存

            size_ = other.size_;
            data_ = new int[size_];
            for (int i = 0; i < size_; i++) {
                data_[i] = other.data_[i];
            }
        }
        return *this;
    }

    // 析构函数（Big Three #3）
    ~ClassWithPointer() {
        delete[] data_;
        data_ = nullptr;
    }

    // 其他方法
    int get_size() const { return size_; }
    int get_data(int index) const { return data_[index]; }
    void set_data(int index, int value) { data_[index] = value; }

private:
    int* data_;
    int size_;
};

/*
【模板 4.3】运算符重载
*/
class Number {
public:
    Number(int val = 0) : value_(val) {}

    // 一元运算符：前置 ++
    Number& operator++() {
        value_++;
        return *this;
    }

    // 一元运算符：后置 ++
    Number operator++(int) {
        Number temp = *this;
        value_++;
        return temp;  // 返回旧值
    }

    // 二元运算符：+
    Number operator+(const Number& other) const {
        return Number(value_ + other.value_);
    }

    // 比较运算符
    bool operator==(const Number& other) const {
        return value_ == other.value_;
    }

    bool operator!=(const Number& other) const {
        return value_ != other.value_;
    }

    // 获取值
    int get_value() const { return value_; }

private:
    int value_;
};

// ============================================================
// 第五章：动态数组容器
// ============================================================

/*
【模板 5.1】手写动态数组（类似 vector）
*/
class DynamicArray {
public:
    DynamicArray(int initial_capacity = 10)
		: capacity_(initial_capacity), size_(0) {//注意，这里的10是如果没有传参时的默认初始容量
        data_ = new int[capacity_];
    }

    ~DynamicArray() {
        delete[] data_;
    }

    // 添加元素
    void push_back(int value) {
        if (size_ >= capacity_) {
            resize();  // 扩容 
        }
        data_[size_] = value;
        size_++;
    }

    // 获取元素
    int get(int index) const {
        return data_[index];
    }

    // 获取大小
    int size() const { return size_; }

    // 清空
    void clear() {
        size_ = 0;
    }

private:
    int* data_;
    int capacity_;
    int size_;

    // 扩容函数
    void resize() {
        int new_capacity = capacity_ * 2;
        int* new_data = new int[new_capacity];

        for (int i = 0; i < size_; i++) {
            new_data[i] = data_[i];
        }

        delete[] data_;
        data_ = new_data;
        capacity_ = new_capacity;
    }
};

/*
【模板 5.2】使用 std::vector
*/
void vector_example() {
    vector<int> v;

    // 添加元素
    v.push_back(1);
    v.push_back(2);
    v.push_back(3);

    // 遍历
    for (int i = 0; i < v.size(); i++) {
        cout << v[i] << endl;
    }

    // 范围 for 循环（推荐）
    for (int val : v) {
        cout << val << endl;
    }
	v.pop_back(); // 删除最后一个元素
	//vector 还有很多有用的方法，比如 insert, erase, size, capacity 等等。
	// 获取大小
	cout << "Size: " << v.size() << endl;
	// 获取容量
	cout << "Capacity: " << v.capacity() << endl;
	// 访问第一个和最后一个元素
	cout << "First element: " << v.front() << endl;
	cout << "Last element: " << v.back() << endl;
	// 插入元素
	v.insert(v.begin() + 1, 10); // 在第二个位置插入 10

    // 清空
    v.clear();
}

// ============================================================
// 第六章：链表与节点
// ============================================================

/*
【模板 6.1】节点类
*/
class node {
public:
    node(int data = 0, node* link = nullptr)
        : data_(data), link_(link) {
    }

    // const 访问器
    int data() const { return data_; }
    node* link() const { return link_; }

    // 修改器
    void set_data(int newdata) { data_ = newdata; }
    void set_link(node* newlink) { link_ = newlink; }

private:
    int data_;
    node* link_;
};

/*
【模板 6.2】链表基本操作
*/
class LinkedList {
public:
    LinkedList() : head(nullptr), tail(nullptr) {}

    ~LinkedList() {
        clear();
    }

    // 前插
    void push_front(int value) {
        node* newNode = new node(value, head);
        head = newNode;
        if (tail == nullptr) {
            tail = newNode;
        }
    }

    // 后插
    void push_back(int value) {
        node* newNode = new node(value, nullptr);
        if (tail != nullptr) {
            tail->set_link(newNode);
        }
        tail = newNode;
        if (head == nullptr) {
            head = newNode;
        }
    }

    // 前删
    int pop_front() {
        int value = head->data();
        node* temp = head;
        head = head->link();
        delete temp;
        if (head == nullptr) {
            tail = nullptr;
        }
        return value;
    }

    // 显示所有节点
    void display() const {
        node* current = head;
        while (current != nullptr) {
            cout << current->data() << " -> ";
            current = current->link();
        }
        cout << "nullptr" << endl;
    }

    // 清空链表
    void clear() {
        while (head != nullptr) {
            node* temp = head;
            head = head->link();
            delete temp;
        }
        tail = nullptr;
    }

private:
    node* head;
    node* tail;
};

// ============================================================
// 第七章：迭代器（Iterator）
// ============================================================

/*
【模板 7.1】基本迭代器
*/
class LinkedListIterator {
public:
    LinkedListIterator(node* start) : current(start) {}

    // 解引用：返回值
    int operator*() const {
        return current->data();
    }

    // 前置 ++
    LinkedListIterator& operator++() {
        if (current != nullptr) {
            current = current->link();
        }
        return *this;
    }

    // 后置 ++
    LinkedListIterator operator++(int) {
        LinkedListIterator temp = *this;
        ++(*this);
        return temp;
    }

    // 比较
    bool operator==(const LinkedListIterator& other) const {
        return current == other.current;
    }

    bool operator!=(const LinkedListIterator& other) const {
        return current != other.current;
    }

private:
    node* current;
};

/*
【模板 7.2】更新 LinkedList 支持迭代器
*/
class LinkedListWithIterator {
public:
    LinkedListWithIterator() : head(nullptr), tail(nullptr) {}

    // ... push_front, push_back, etc ...

    LinkedListIterator begin() const {
        return LinkedListIterator(head);
    }

    LinkedListIterator end() const {
        return LinkedListIterator(nullptr);
    }

    // 迭代遍历
    void iterate() const {
        for (LinkedListIterator it = begin(); it != end(); ++it) {
            cout << *it << " ";
        }
        cout << endl;
    }

private:
    node* head;
    node* tail;
};

/*
【模板 7.3】const 迭代器
*/
class ConstIterator {
public:
    ConstIterator(node* p) : current(p) {}

    // 返回 const，禁止修改
    const int operator*() const {
        return current->data();
    }

    ConstIterator& operator++() {
        if (current != nullptr) {
            current = current->link();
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
    node* current;
};

/*
【模板 7.4】特殊迭代器 - EvenIterator
*/
class EvenIterator {
public:
    EvenIterator(node* start) : current(start) {
        skip_to_even();
    }

    const int operator*() const {
        return current->data();
    }

    EvenIterator& operator++() {
        if (current != nullptr) {
            current = current->link();
            skip_to_even();
        }
        return *this;
    }

    bool operator!=(const EvenIterator& rhs) const {
        return current != rhs.current;
    }

private:
    node* current;

    void skip_to_even() {
        while (current != nullptr && current->data() % 2 != 0) {
            current = current->link();
        }
    }
};

// ============================================================
// 第八章：模板（Template）
// ============================================================

/*
【模板 8.1】函数模板
*/
template <typename T>
T max_value(T a, T b) {
    return (a > b) ? a : b;
}

template <typename T>
void print_array(T arr[], int size) {
    for (int i = 0; i < size; i++) {
        cout << arr[i] << " ";
    }
    cout << endl;
}

/*
【模板 8.2】类模板
*/
template <typename T>
class Bag {
public:
    Bag(int capacity = 10)
        : capacity_(capacity), size_(0) {
        items = new T[capacity];
    }

    ~Bag() {
        delete[] items;
    }

    void add(const T& item) {
        if (size_ < capacity_) {
            items[size_++] = item;
        }
    }

    T get(int index) const {
        return items[index];
    }

    int size() const {
        return size_;
    }

private:
    T* items;
    int capacity_;
    int size_;
};

/*
【模板 8.3】模板类使用
*/
void template_usage_example() {
    // 整数 Bag
    Bag<int> int_bag(10);
    int_bag.add(1);
    int_bag.add(2);
    int_bag.add(3);

    // 字符串 Bag
    Bag<string> string_bag(5);
    string_bag.add("hello");
    string_bag.add("world");
}

/*
【模板 8.4】模板特化
*/
template <>
class Bag<string> {
public:
    Bag(int capacity = 10)
        : capacity_(capacity), size_(0) {
        items = new string[capacity];
    }

    ~Bag() {
        delete[] items;
    }

    void add(const string& item) {
        if (size_ < capacity_) {
            items[size_++] = item;
        }
    }

    string get(int index) const {
        return items[index];
    }

    int size() const {
        return size_;
    }

private:
    string* items;
    int capacity_;
    int size_;
};

// ============================================================
// 第九章：链表 + 模板
// ============================================================

/*
【模板 9.1】模板节点
*/
template <typename T>
class TemplateNode {
public:
    TemplateNode(T data, TemplateNode<T>* link = nullptr)
        : data_(data), link_(link) {
    }

    const T& data() const { return data_; }
    TemplateNode<T>* link() const { return link_; }

    void set_data(const T& newdata) { data_ = newdata; }
    void set_link(TemplateNode<T>* newlink) { link_ = newlink; }

private:
    T data_;
    TemplateNode<T>* link_;
};

/*
【模板 9.2】模板链表
*/
template <typename T>
class TemplateLinkedList {
public:
    TemplateLinkedList() : head(nullptr), tail(nullptr) {}

    ~TemplateLinkedList() {
        clear();
    }

    void push_front(const T& value) {
        TemplateNode<T>* newNode = new TemplateNode<T>(value, head);
        head = newNode;
        if (tail == nullptr) {
            tail = newNode;
        }
    }

    void push_back(const T& value) {
        TemplateNode<T>* newNode = new TemplateNode<T>(value, nullptr);
        if (tail != nullptr) {
            tail->set_link(newNode);
        }
        tail = newNode;
        if (head == nullptr) {
            head = newNode;
        }
    }

    void clear() {
        while (head != nullptr) {
            TemplateNode<T>* temp = head;
            head = head->link();
            delete temp;
        }
        tail = nullptr;
    }

private:
    TemplateNode<T>* head;
    TemplateNode<T>* tail;
};

/*
【模板 9.3】模板迭代器
*/
template <typename T>
class TemplateLinkedListIterator {
public:
    TemplateLinkedListIterator(TemplateNode<T>* start)
        : current(start) {
    }

    const T& operator*() const {
        return current->data();
    }

    TemplateLinkedListIterator& operator++() {
        if (current != nullptr) {
            current = current->link();
        }
        return *this;
    }

    TemplateLinkedListIterator operator++(int) {
        TemplateLinkedListIterator temp = *this;
        ++(*this);
        return temp;
    }

    bool operator==(const TemplateLinkedListIterator& other) const {
        return current == other.current;
    }

    bool operator!=(const TemplateLinkedListIterator& other) const {
        return current != other.current;
    }

private:
    TemplateNode<T>* current;
};

// ============================================================
// 第十章：高级迭代器模式
// ============================================================

/*
【模板 10.1】反向迭代器（需要双向链表）
*/
template <typename T>
class ReverseIterator {
public:
    ReverseIterator(TemplateNode<T>* head) : current(head) {
        if (head != nullptr) {
            while (current->link() != nullptr) {
                current = current->link();
            }
        }
    }

    ReverseIterator() : current(nullptr) {}

    const T& operator*() const {
        return current->data();
    }

    ReverseIterator& operator++() {
        if (current != nullptr) {
            current = nullptr;  // 单向链表无法真正反向
        }
        return *this;
    }

    bool operator!=(const ReverseIterator& rhs) const {
        return current != rhs.current;
    }

private:
    TemplateNode<T>* current;
};

/*
【模板 10.2】过滤迭代器
*/
template <typename T, typename Predicate>
class FilterIterator {
public:
    FilterIterator(TemplateNode<T>* start, TemplateNode<T>* end,
        Predicate p)
        : current(start), end_(end), pred(p) {
        skip_invalid();
    }

    const T& operator*() const {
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
    TemplateNode<T>* current;
    TemplateNode<T>* end_;
    Predicate pred;

    void skip_invalid() {
        while (current != end_ && !pred(current->data())) {
            current = current->link();
        }
    }
};

/*
【模板 10.3】使用过滤迭代器
*/
void filter_iterator_example() {
    TemplateLinkedList<int> list;
    list.push_back(1);
    list.push_back(2);
    list.push_back(3);
    list.push_back(4);
    list.push_back(5);

    // Lambda 函数作为过滤条件
    auto is_even = [](int x) { return x % 2 == 0; };

    // FilterIterator<int, decltype(is_even)> it(head, nullptr, is_even);
}

// ============================================================
// 实用工具函数
// ============================================================

/*
【模板 U.1】安全删除指针
*/
template <typename T>
void safe_delete(T*& ptr) {
    if (ptr != nullptr) {
        delete ptr;
        ptr = nullptr;
    }
}

/*
【模板 U.2】安全删除数组
*/
template <typename T>
void safe_delete_array(T*& ptr) {
    if (ptr != nullptr) {
        delete[] ptr;
        ptr = nullptr;
    }
}

/*
【模板 U.3】打印容器
*/
template <typename T>
void print_container(const T& container) {
    for (const auto& item : container) {
        cout << item << " ";
    }
    cout << endl;
}

// ============================================================
// 最常用的 Big Three 模板
// ============================================================

/*
【模板 B.1】完整的 Big Three
*/
class CompleteClass {
public:
    // 构造函数
    CompleteClass(int size = 10) {
        data = new int[size];
        size_ = size;
    }

    // 拷贝构造函数
    CompleteClass(const CompleteClass& other) {
        size_ = other.size_;
        data = new int[size_];
        for (int i = 0; i < size_; i++) {
            data[i] = other.data[i];
        }
    }

    // 赋值运算符
    CompleteClass& operator=(const CompleteClass& other) {
        if (this != &other) {
            delete[] data;
            size_ = other.size_;
            data = new int[size_];
            for (int i = 0; i < size_; i++) {
                data[i] = other.data[i];
            }
        }
        return *this;
    }

    // 析构函数
    ~CompleteClass() {
        delete[] data;
        data = nullptr;
    }

private:
    int* data;
    int size_;
};

// ============================================================
// 总结：最常用的 5 个模板
// ============================================================

/*
🎯 记住这 5 个模板，可以解决 80% 的问题：

1. 【动态数组】
   int* arr = new int[size];
   // ... 使用
   delete[] arr;
   arr = nullptr;

2. 【节点和链表】
   class node { int data; node* link; };
   push_front / push_back / pop_front

3. 【迭代器基本模式】
   operator*() const
   operator++() / operator++(int)
   operator== / operator!=

4. 【Big Three】
   构造函数 → 拷贝构造 → 赋值运算符 → 析构函数

5. 【模板类】
   template <typename T> class MyClass { ... };

记住这些，你就是 CSCI 60 高手！
*/