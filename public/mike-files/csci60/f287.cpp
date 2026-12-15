#include <iostream>
#include <cstddef>
#include <stdexcept>
using namespace std;

// 前向声明
template <typename T>
class LinkedList;

template <typename T>
class LinkedListIterator;

// 节点类 - 按照你上传的代码写的
template <typename T>
class node {
public:
    node(T data = T(), node* link = nullptr) : data_(data), link_(link) {}

    T data() const { return data_; }

    node* link() const { return link_; }

    void set_data(T newdata) { data_ = newdata; }

    void set_link(node* newlink) { link_ = newlink; }

private:
    T data_;
    node* link_;

    template <typename U>
    friend class LinkedList;
    template <typename U>
    friend class LinkedListIterator;
};

template <typename T>
class LinkedListIterator {
private:
    node<T>* current;

    template <typename U>
    friend class LinkedList;

public:
    LinkedListIterator(node<T>* n = nullptr) : current(n) {}

    // TODO 1: operator* - 返回 current->data_，如果 nullptr 抛异常
    T& operator*() {
        if (current == nullptr) throw runtime_error("解引用空指针迭代器");
        return current->data_;
    }

    // TODO 2: operator++ (前置) - current = current->link()，返回 *this
    LinkedListIterator& operator++() {
        if (current != nullptr) current = current->link();
        return *this;
    }

    // 后置递增（已实现）
    LinkedListIterator operator++(int) {
        LinkedListIterator temp = *this;
        ++(*this);
        return temp;
    }

    // TODO 3: operator== - return current == other.current
    bool operator==(const LinkedListIterator& other) const {
        return current == other.current;
    }

    // TODO 4: operator!= - return !(*this == other)
    bool operator!=(const LinkedListIterator& other) const {
        return !(*this == other);
    }
};

template <typename T>
class LinkedList {
private:
    node<T>* head;
    size_t count;

public:
    LinkedList() : head(nullptr), count(0) {}

    // TODO 5: ~LinkedList() 析构函数
    // while(head != nullptr) { 
    //     node<T>* temp = head; 
    //     head = head->link(); 
    //     delete temp; 
    // }
    ~LinkedList() {
        while (head != nullptr) {
            node<T>* temp = head;
            head = head->link();
            delete temp;
        }
        count = 0;
    }

    // TODO 6: push_back(const T& value)
    // 1. 创建新节点: node<T>* newNode = new node<T>(value)
    // 2. 若 head == nullptr: head = newNode
    // 3. 否则: 找最后节点(while current->link() != nullptr) 的 next，设为 newNode
    // 4. count++
    void push_back(const T& value) {
        node<T>* newNode = new node<T>(value);
        if (head == nullptr) {
            head = newNode;
        }
        else {
            node<T>* current = head;
            while (current->link() != nullptr) {
                current = current->link();
            }
            current->set_link(newNode);
        }
        count++;
    }

    // TODO 7: pop_front()
    // 1. 若 head == nullptr: 抛 runtime_error("链表为空，无法删除")
    // 2. T data = head->data()
    // 3. node<T>* temp = head; head = head->link(); delete temp;
    // 4. count--; return data;
    T pop_front() {
        if (head == nullptr) {
            throw runtime_error("链表为空，无法删除");
        }
        T data = head->data();
        node<T>* temp = head;
        head = head->link();
        delete temp;
        count--;
        return data;
    }

    // TODO 8: insert(LinkedListIterator<T> pos, const T& value)
    // 1. 创建新节点: node<T>* newNode = new node<T>(value)
    // 2. 若 pos.current == head: newNode->set_link(head); head = newNode; count++; return;
    // 3. 找 pos.current 前的节点: while(current && current->link() != pos.current)
    // 4. newNode->set_link(current->link()); current->set_link(newNode); count++;
    void insert(LinkedListIterator<T> pos, const T& value) {
        node<T>* newNode = new node<T>(value);
        if (pos.current == head) {
            newNode->set_link(head);
            head = newNode;
            count++;
            return;
        }
        node<T>* current = head;
        while (current != nullptr && current->link() != pos.current) {
            current = current->link();
        }
        if (current == nullptr) {
            throw runtime_error("无效的迭代器位置");
        }
        newNode->set_link(current->link());
        current->set_link(newNode);
        count++;
    }

    // TODO 9: erase(LinkedListIterator<T> pos)
    // 1. 若 pos.current == nullptr: 抛 runtime_error("无法删除空指针")
    // 2. 若 pos.current == head: temp=head; head=head->link(); delete temp; count--; return LinkedListIterator<T>(head);
    // 3. 找 pos.current 前节点: while(current && current->link() != pos.current)
    // 4. node<T>* toDelete = current->link(); node<T>* nextNode = toDelete->link();
    // 5. current->set_link(nextNode); delete toDelete; count--; return LinkedListIterator<T>(nextNode);
    LinkedListIterator<T> erase(LinkedListIterator<T> pos) {
        if (pos.current == nullptr) {
            throw runtime_error("无法删除空指针");
        }
        if (pos.current == head) {
            node<T>* temp = head;
            head = head->link();
            LinkedListIterator<T> result(head);
            delete temp;
            count--;
            return result;
        }
        node<T>* current = head;
        while (current != nullptr && current->link() != pos.current) {
            current = current->link();
        }
        if (current == nullptr) {
            throw runtime_error("无效的迭代器");
        }
        node<T>* toDelete = current->link();
        node<T>* nextNode = toDelete->link();
        current->set_link(nextNode);
        delete toDelete;
        count--;
        return LinkedListIterator<T>(nextNode);
    }

    LinkedListIterator<T> begin() const {
        return LinkedListIterator<T>(head);
    }

    LinkedListIterator<T> end() const {
        return LinkedListIterator<T>(nullptr);
    }

    size_t size() const {
        return count;
    }

    bool empty() const {
        return count == 0;
    }
};

// ============ 测试代码 ============
int main() {
    cout << "===== LinkedList 综合练习 =====" << endl << endl;

    LinkedList<int> list;

    // 测试 1: push_back - 将 10, 20, 30, 40 添加到链表
    cout << "测试 1: push_back" << endl;
    list.push_back(10);
    list.push_back(20);
    list.push_back(30);
    list.push_back(40);
    cout << "期望输出: 10 20 30 40" << endl;
    cout << "实际输出: ";
    for (auto it = list.begin(); it != list.end(); ++it) {
        cout << *it << " ";
    }
    cout << endl << "大小: " << list.size() << " (期望: 4)" << endl << endl;

    // 测试 2: pop_front - 删除第一个元素
    cout << "测试 2: pop_front" << endl;
    int removed = list.pop_front();
    cout << "移除的元素: " << removed << " (期望: 10)" << endl;
    cout << "剩余链表: ";
    for (auto it = list.begin(); it != list.end(); ++it) {
        cout << *it << " ";
    }
    cout << endl << "大小: " << list.size() << " (期望: 3)" << endl << endl;

    // 测试 3: insert 在开头
    cout << "测试 3: insert（在开头插入 5）" << endl;
    list.insert(list.begin(), 5);
    cout << "期望输出: 5 20 30 40" << endl;
    cout << "实际输出: ";
    for (auto it = list.begin(); it != list.end(); ++it) {
        cout << *it << " ";
    }
    cout << endl << "大小: " << list.size() << " (期望: 4)" << endl << endl;

    // 测试 4: insert 在中间
    cout << "测试 4: insert（在中间插入 25）" << endl;
    auto it = list.begin();
    ++it;  // 第一个
    ++it;  // 第二个
    ++it;  // 第三个 (30)
    list.insert(it, 25);
    cout << "期望输出: 5 20 25 30 40" << endl;
    cout << "实际输出: ";
    for (auto it = list.begin(); it != list.end(); ++it) {
        cout << *it << " ";
    }
    cout << endl << "大小: " << list.size() << " (期望: 5)" << endl << endl;

    // 测试 5: erase
    cout << "测试 5: erase（删除第一个元素）" << endl;
    auto eraseIt = list.erase(list.begin());
    cout << "删除后指向: " << *eraseIt << " (期望: 20)" << endl;
    cout << "期望输出: 20 25 30 40" << endl;
    cout << "实际输出: ";
    for (auto it = list.begin(); it != list.end(); ++it) {
        cout << *it << " ";
    }
    cout << endl << "大小: " << list.size() << " (期望: 4)" << endl << endl;

    // 测试 6: 迭代器操作
    cout << "测试 6: 迭代器前后置递增比较" << endl;
    auto it2 = list.begin();
    cout << "当前值: " << *it2 << endl;
    cout << "后置递增返回: " << *(it2++) << " (应该返回原值)" << endl;
    cout << "现在指向: " << *it2 << endl << endl;

    return 0;
}