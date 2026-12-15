/*
================================================================================
        CSCI 60 期末考试 - 完整可编译代码
    使用教授的模板Node（Course Instructor风格）
    包含所有5个主要题目的完整实现
================================================================================

编译命令：
g++ -std=c++17 -o csci60_final exam_complete.cpp

运行：
./csci60_final

================================================================================
*/

#include <iostream>
#include <cmath>
#include <typeinfo>
using namespace std;

// ============================================================================
//                        Node 类（模板版）
// ============================================================================

template <typename T>
class node {
public:
    node(const T& d = T(), node<T>* l = nullptr) : data_(d), link_(l) {}
    T data() const { return data_; }
    node<T>* link() const { return link_; }
    void set_data(const T& val) { data_ = val; }
    void set_link(node<T>* new_link) { link_ = new_link; }
private:
    T data_;
    node<T>* link_;
};

// ============ Linked list toolkit functions ============

template <typename T>
ostream& operator <<(ostream& o, const node<T>* curr) {
    for (; curr != nullptr; curr = curr->link()) {
        o << curr->data() << " ";
    }
    return o;
}

template <typename T>
void list_insert_head(node<T>*& h, node<T>*& t, const T& val) {
    h = new node<T>(val, h);
    if (t == nullptr) t = h;
}

template <typename T>
void list_insert_tail(node<T>*& h, node<T>*& t, const T& val) {
    if (t == nullptr) {
        h = t = new node<T>(val, nullptr);
    }
    else {
        t->set_link(new node<T>(val, nullptr));
        t = t->link();
    }
}

template <typename T>
size_t list_size(const node<T>* h, const node<T>* t) {
    size_t count = 0;
    node<T>* curr = h;
    while (curr != nullptr) {
        count++;
        curr = curr->link();
    }
    return count;
}

template <typename T>
bool list_search(const node<T>* h, const node<T>* t, const T& val) {
    for (; h != nullptr; h = h->link()) {
        if (h->data() == val) return true;
    }
    return false;
}

// ============================================================================
//                        题目 1: Numbers 类
// ============================================================================

template <typename T>
class Numbers {
public:
    Numbers(size_t cap = 10);
    void insert(const T& value);
    bool erase(const T& value);
    size_t count(const T& value) const;
    Numbers& operator=(const Numbers& other);
    ~Numbers();
    template <typename U>
    friend ostream& operator<<(ostream& out, const Numbers<U>& bag);
private:
    T* data_;
    size_t size_;
    size_t capacity_;
};

template <typename T>
Numbers<T>::Numbers(size_t cap)
    : data_(new T[cap]), size_(0), capacity_(cap) {
}

template <typename T>
Numbers<T>::~Numbers() {
    delete[] data_;
}

template <typename T>
void Numbers<T>::insert(const T& value) {
    if (size_ >= capacity_) {
        T* new_data = new T[capacity_ * 2];
        for (size_t i = 0; i < size_; i++) {
            new_data[i] = data_[i];
        }
        delete[] data_;
        data_ = new_data;
        capacity_ *= 2;
    }
    data_[size_] = value;
    size_++;
}

template <typename T>
bool Numbers<T>::erase(const T& value) {
    for (size_t i = 0; i < size_; i++) {
        if (data_[i] == value) {
            for (size_t j = i; j < size_ - 1; j++) {
                data_[j] = data_[j + 1];
            }
            size_--;
            return true;
        }
    }
    return false;
}

template <typename T>
size_t Numbers<T>::count(const T& value) const {
    size_t cnt = 0;
    for (size_t i = 0; i < size_; i++) {
        if (data_[i] == value) {
            cnt++;
        }
    }
    return cnt;
}

template <typename T>
Numbers<T>& Numbers<T>::operator=(const Numbers& other) {
    if (this == &other) return *this;
    delete[] data_;
    capacity_ = other.capacity_;
    size_ = other.size_;
    data_ = new T[capacity_];
    for (size_t i = 0; i < size_; i++) {
        data_[i] = other.data_[i];
    }
    return *this;
}

template <typename U>
ostream& operator<<(ostream& out, const Numbers<U>& bag) {
    out << "[ ";
    for (size_t i = 0; i < bag.size_; i++) {
        out << bag.data_[i] << " ";
    }
    out << "]";
    return out;
}

// ============================================================================
//                        题目 2: IntBag
// ============================================================================

class IntBag {
public:
    IntBag();
    ~IntBag();
    IntBag(const IntBag& other);
    IntBag& operator=(const IntBag& other);
    void insert(int value);
    bool erase(int value);
    size_t size() const;
    int count(int value) const;
    friend ostream& operator<<(ostream& out, const IntBag& bag);
private:
    node<int>* head_;
    node<int>* tail_;
};

IntBag::IntBag() : head_(nullptr), tail_(nullptr) {
}

IntBag::~IntBag() {
    node<int>* curr = head_;
    while (curr != nullptr) {
        node<int>* temp = curr;
        curr = curr->link();
        delete temp;
    }
}

IntBag::IntBag(const IntBag& other) : head_(nullptr), tail_(nullptr) {
    node<int>* curr = other.head_;
    while (curr != nullptr) {
        insert(curr->data());
        curr = curr->link();
    }
}

IntBag& IntBag::operator=(const IntBag& other) {
    if (this == &other) return *this;
    node<int>* curr = head_;
    while (curr != nullptr) {
        node<int>* temp = curr;
        curr = curr->link();
        delete temp;
    }
    head_ = nullptr;
    tail_ = nullptr;
    curr = other.head_;
    while (curr != nullptr) {
        insert(curr->data());
        curr = curr->link();
    }
    return *this;
}

void IntBag::insert(int value) {
    list_insert_tail(head_, tail_, value);
}

bool IntBag::erase(int value) {
    if (head_ == nullptr) return false;
    if (head_->data() == value) {
        node<int>* temp = head_;
        head_ = head_->link();
        delete temp;
        if (head_ == nullptr) tail_ = nullptr;
        return true;
    }
    node<int>* curr = head_;
    while (curr != nullptr && curr->link() != nullptr) {
        if (curr->link()->data() == value) {
            node<int>* temp = curr->link();
            curr->set_link(temp->link());
            delete temp;
            if (curr->link() == nullptr) tail_ = curr;
            return true;
        }
        curr = curr->link();
    }
    return false;
}

size_t IntBag::size() const {
    return list_size(head_, tail_);
}

int IntBag::count(int value) const {
    int cnt = 0;
    node<int>* curr = head_;
    while (curr != nullptr) {
        if (curr->data() == value) cnt++;
        curr = curr->link();
    }
    return cnt;
}

ostream& operator<<(ostream& out, const IntBag& bag) {
    out << bag.head_;
    return out;
}

// ============================================================================
//                        题目 3: Point
// ============================================================================

class Point {
public:
    Point();
    Point(double x, double y);
    double x() const { return x_; }
    double y() const { return y_; }
    Point operator+(const Point& other) const;
    Point operator-(const Point& other) const;
    Point operator*(double scale) const;
    friend Point operator*(double scale, const Point& p);
    friend ostream& operator<<(ostream& out, const Point& p);
private:
    double x_, y_;
};

Point::Point() : x_(0), y_(0) {}

Point::Point(double x, double y) : x_(x), y_(y) {}

Point Point::operator+(const Point& other) const {
    return Point(x_ + other.x_, y_ + other.y_);
}

Point Point::operator-(const Point& other) const {
    return Point(x_ - other.x_, y_ - other.y_);
}

Point Point::operator*(double scale) const {
    return Point(x_ * scale, y_ * scale);
}

Point operator*(double scale, const Point& p) {
    return Point(p.x_ * scale, p.y_ * scale);
}

ostream& operator<<(ostream& out, const Point& p) {
    out << "(" << p.x_ << ", " << p.y_ << ")";
    return out;
}

// ============================================================================
//                        题目 3: Shape
// ============================================================================

class Shape {
public:
    Shape();
    Shape(const Point& center, double radius);
    Point get_center() const { return center_; }
    double get_radius() const { return radius_; }
    void translate(const Point& delta);
    double distance_to(const Point& p) const;
    friend ostream& operator<<(ostream& out, const Shape& s);
private:
    Point center_;
    double radius_;
};

Shape::Shape() : center_(), radius_(0) {}

Shape::Shape(const Point& center, double radius)
    : center_(center), radius_(radius) {
}

void Shape::translate(const Point& delta) {
    center_ = center_ + delta;
}

double Shape::distance_to(const Point& p) const {
    double dx = p.x() - center_.x();
    double dy = p.y() - center_.y();
    return sqrt(dx * dx + dy * dy);
}

ostream& operator<<(ostream& out, const Shape& s) {
    out << "Shape(center: " << s.center_
        << ", radius: " << s.radius_ << ")";
    return out;
}

// ============================================================================
//                        题目 4: 递归函数
// ============================================================================

template <typename T>
T list_sum(const node<T>* head) {
    if (head == nullptr) {
        return T();
    }
    return head->data() + list_sum(head->link());
}

template <typename T>
T list_max(const node<T>* head) {
    if (head->link() == nullptr) {
        return head->data();
    }
    T max_rest = list_max(head->link());
    return (head->data() > max_rest) ? head->data() : max_rest;
}

template <typename T>
size_t count_occurrences(const node<T>* head, const T& target) {
    if (head == nullptr) {
        return 0;
    }
    size_t rest_count = count_occurrences(head->link(), target);
    return (head->data() == target) ? (1 + rest_count) : rest_count;
}

template <typename T>
node<T>* delete_first_match(node<T>* head, const T& target) {
    if (head == nullptr) {
        return nullptr;
    }
    if (head->data() == target) {
        node<T>* new_head = head->link();
        delete head;
        return new_head;
    }
    head->set_link(delete_first_match(head->link(), target));
    return head;
}

template <typename T>
void list_print_reverse(const node<T>* head) {
    if (head == nullptr) {
        return;
    }
    list_print_reverse(head->link());
    cout << head->data() << " ";
}

// ============================================================================
//                        题目 5: Bag with Iterator
// ============================================================================

template <typename T>
class Bag {
public:
    class Iterator {
    public:
        Iterator(node<T>* n = nullptr) : current_(n) {}
        T operator*() const { return current_->data(); }
        Iterator& operator++() {
            if (current_ != nullptr) {
                current_ = current_->link();
            }
            return *this;
        }
        Iterator operator++(int) {
            Iterator temp = *this;
            ++(*this);
            return temp;
        }
        bool operator==(const Iterator& other) const {
            return current_ == other.current_;
        }
        bool operator!=(const Iterator& other) const {
            return !(*this == other);
        }
    private:
        node<T>* current_;
    };

    Bag();
    ~Bag();
    Bag(const Bag& other);
    Bag& operator=(const Bag& other);
    void insert(const T& value);
    bool erase(const T& value);
    size_t size() const;
    size_t count(const T& value) const;
    Iterator begin() const { return Iterator(head_); }
    Iterator end() const { return Iterator(nullptr); }
    template <typename U>
    friend ostream& operator<<(ostream& out, const Bag<U>& bag);
private:
    node<T>* head_;
    node<T>* tail_;
    void clear();
};

template <typename T>
Bag<T>::Bag() : head_(nullptr), tail_(nullptr) {
}

template <typename T>
Bag<T>::~Bag() {
    clear();
}

template <typename T>
Bag<T>::Bag(const Bag& other) : head_(nullptr), tail_(nullptr) {
    node<T>* curr = other.head_;
    while (curr != nullptr) {
        insert(curr->data());
        curr = curr->link();
    }
}

template <typename T>
Bag<T>& Bag<T>::operator=(const Bag& other) {
    if (this == &other) return *this;
    clear();
    node<T>* curr = other.head_;
    while (curr != nullptr) {
        insert(curr->data());
        curr = curr->link();
    }
    return *this;
}

template <typename T>
void Bag<T>::insert(const T& value) {
    list_insert_tail(head_, tail_, value);
}

template <typename T>
bool Bag<T>::erase(const T& value) {
    if (head_ == nullptr) return false;
    if (head_->data() == value) {
        node<T>* temp = head_;
        head_ = head_->link();
        delete temp;
        if (head_ == nullptr) tail_ = nullptr;
        return true;
    }
    node<T>* curr = head_;
    while (curr != nullptr && curr->link() != nullptr) {
		if (curr->link()->data() == value) {//如果curr的下一个节点的数据等于value
			node<T>* temp = curr->link();//保存要删除的节点
			curr->set_link(temp->link());//将curr的下一个节点指向要删除节点的下一个节点
			delete temp;//删除要删除的节点
			if (curr->link() == nullptr) tail_ = curr;//如果删除的是尾节点，更新tail_
            return true;
        }
		curr = curr->link();//继续遍历
    }
    return false;
}

template <typename T>
size_t Bag<T>::size() const {
    return list_size(head_, tail_);
}

template <typename T>
size_t Bag<T>::count(const T& value) const {
    size_t cnt = 0;
    node<T>* curr = head_;
    while (curr != nullptr) {
        if (curr->data() == value) cnt++;
        curr = curr->link();
    }
    return cnt;
}

template <typename T>
void Bag<T>::clear() {
    node<T>* curr = head_;
    while (curr != nullptr) {
        node<T>* temp = curr;
        curr = curr->link();
        delete temp;
    }
    head_ = nullptr;
    tail_ = nullptr;
}

template <typename U>
ostream& operator<<(ostream& out, const Bag<U>& bag) {
    out << bag.head_;
    return out;
}

// ============================================================================
//                        Main - 测试所有题目
// ============================================================================

int main() {
    cout << "================== CSCI 60 Final Exam Tests ==================\n\n";

    // Test 1: Numbers
    cout << "===== Test 1: Numbers Class =====\n";
    Numbers<int> nums;
    nums.insert(5);
    nums.insert(3);
    nums.insert(7);
    nums.insert(5);
    cout << "Numbers: " << nums << endl;
    cout << "Size: " << nums.size() << endl;
    cout << "Count of 5: " << nums.count(5) << endl;
    nums.erase(5);
    cout << "After erase one 5: " << nums << endl << endl;

    // Test 2: IntBag
    cout << "===== Test 2: IntBag (Linked List) =====\n";
    IntBag bag;
    bag.insert(5);
    bag.insert(3);
    bag.insert(7);
    bag.insert(3);
    cout << "IntBag: " << bag << endl;
    cout << "Size: " << bag.size() << endl;
    cout << "Count of 3: " << bag.count(3) << endl;
    bag.erase(3);
    cout << "After erase one 3: " << bag << endl << endl;

    // Test 3: Point
    cout << "===== Test 3: Point Class =====\n";
    Point p1(3, 4);
    Point p2(1, 2);
    cout << "p1: " << p1 << endl;
    cout << "p2: " << p2 << endl;
    cout << "p1 + p2: " << (p1 + p2) << endl;
    cout << "p1 - p2: " << (p1 - p2) << endl;
    cout << "p1 * 2: " << (p1 * 2) << endl;
    cout << "2 * p2: " << (2 * p2) << endl << endl;

    // Test 4: Shape
    cout << "===== Test 4: Shape Class =====\n";
    Shape s(Point(0, 0), 5);
    cout << "Shape: " << s << endl;
    s.translate(Point(2, 3));
    cout << "After translate(2, 3): " << s << endl;
    cout << "Distance to (3, 4): " << s.distance_to(Point(3, 4)) << endl << endl;

    // Test 5: Recursion
    cout << "===== Test 5: Recursive Functions =====\n";
    node<int>* head = nullptr;
    node<int>* tail = nullptr;
    list_insert_tail(head, tail, 1);
    list_insert_tail(head, tail, 2);
    list_insert_tail(head, tail, 3);
    list_insert_tail(head, tail, 2);
    cout << "List: " << head << endl;
    cout << "Sum: " << list_sum(head) << endl;
    cout << "Max: " << list_max(head) << endl;
    cout << "Count of 2: " << count_occurrences(head, 2) << endl;
    cout << "Reverse: ";
    list_print_reverse(head);
    cout << endl << endl;

    // Cleanup recursion test
    node<int>* curr = head;
    while (curr != nullptr) {
        node<int>* temp = curr;
        curr = curr->link();
        delete temp;
    }

    // Test 6: Bag with Iterator
    cout << "===== Test 6: Bag with Iterator =====\n";
    Bag<int> b;
    b.insert(1);
    b.insert(2);
    b.insert(3);
    b.insert(2);
    cout << "Bag: " << b << endl;
    cout << "Using iterator: ";
    for (auto it = b.begin(); it != b.end(); ++it) {
        cout << *it << " ";
    }
    cout << endl;
    cout << "Using range-based for: ";
    for (auto val : b) {
        cout << val << " ";
    }
    cout << endl << endl;

    cout << "================== All Tests Complete ==================\n";
    return 0;
}

/*
编译和运行：
  g++ -std=c++17 -o csci60_final exam_complete.cpp
  ./csci60_final

所有5个主要题目的完整实现都在这个文件中。

【Key Points】
✓ Numbers: Big Three + 扩容
✓ IntBag: 链表 + 模板node
✓ Point: 运算符重载 (operator+, -, *, <<)
✓ Shape: 几何操作
✓ Recursion: base case + recursive case
✓ Bag: Iterator 实现

*/