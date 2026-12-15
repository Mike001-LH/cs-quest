#include <iostream>
#include <cstddef>
#include <stdexcept>
using namespace std;

// 前向声明
template <typename T>
class LinkedList;

template <typename T>
class LinkedListIterator;

// 节点类 - 根据你上传的代码改造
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

    // LinkedList 和 Iterator 需要访问私有成员
    template <typename U>
    friend class LinkedList;
    template <typename U>
    friend class LinkedListIterator;
};

// 迭代器类
template <typename T>
class LinkedListIterator {
private:
    node<T>* current;

    template <typename U>
    friend class LinkedList;

public:
    // 构造函数
    LinkedListIterator(node<T>* n = nullptr) : current(n) {}

    // 解引用操作符 - 返回节点中的数据
    T& operator*() {
        if (current == nullptr) {
            throw runtime_error("解引用空指针迭代器");
        }
        return current->data_;
    }

    // 前置递增操作符 - 移到下一个节点
    LinkedListIterator& operator++() {
        if (current != nullptr) {
            current = current->link_;
        }
        return *this;
    }

    // 后置递增操作符（可选但推荐实现）
    LinkedListIterator operator++(int) {
        LinkedListIterator temp = *this;
        ++(*this);
        return temp;
    }

    // 相等比较
    bool operator==(const LinkedListIterator& other) const {
        return current == other.current;
    }

    // 不相等比较
    bool operator!=(const LinkedListIterator& other) const {
        return !(*this == other);
    }
};

// 链表容器类
template <typename T>
class LinkedList {
private:
    node<T>* head;
    size_t count;

public:
    // 构造函数
    LinkedList() : head(nullptr), count(0) {}

    // 析构函数 - 释放所有节点
    ~LinkedList() {
        // TODO: 实现析构函数
        // 遍历链表，逐个删除节点
        while (head != nullptr) {
            node<T>* temp = head;
            head = head->link();
            delete temp;
        }
        count = 0;
    }

    // push_back - 在末尾添加元素
    void push_back(const T& value) {
        // TODO: 实现 push_back
        // 1. 创建新节点
        node<T>* newNode = new node<T>(value);

        // 2. 如果链表为空
        if (head == nullptr) {
            head = newNode;
        }
        else {
            // 3. 找到最后一个节点
            node<T>* current = head;
            while (current->link() != nullptr) {
                current = current->link();
            }
            // 4. 链接新节点
            current->set_link(newNode);
        }
        count++;
    }

    // pop_front - 移除并返回首元素
    T pop_front() {
        // TODO: 实现 pop_front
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

    // insert - 在迭代器位置之前插入元素
    void insert(LinkedListIterator<T> pos, const T& value) {
        // TODO: 实现 insert
        node<T>* newNode = new node<T>(value);

        // 如果在头部插入
        if (pos.current == head) {
            newNode->set_link(head);
            head = newNode;
            count++;
            return;
        }

        // 找到 pos 前面的节点
        node<T>* current = head;
        while (current != nullptr && current->link() != pos.current) {
            current = current->link();
        }

        if (current == nullptr) {
            throw runtime_error("无效的迭代器位置");
        }

        // 在 current 和 pos.current 之间插入
        newNode->set_link(current->link());
        current->set_link(newNode);
        count++;
    }

    // erase - 删除迭代器指向的元素
    LinkedListIterator<T> erase(LinkedListIterator<T> pos) {
        // TODO: 实现 erase
        if (pos.current == nullptr) {
            throw runtime_error("无法删除空指针");
        }

        // 如果删除的是头部节点
        if (pos.current == head) {
            node<T>* temp = head;
            head = head->link();
            LinkedListIterator<T> result(head);
            delete temp;
            count--;
            return result;
        }

        // 找到要删除节点的前一个节点
        node<T>* current = head;
        while (current != nullptr && current->link() != pos.current) {
            current = current->link();
        }

        if (current == nullptr) {
            throw runtime_error("无效的迭代器");
        }

        // 删除节点
        node<T>* toDelete = current->link();
        node<T>* nextNode = toDelete->link();
        current->set_link(nextNode);
        delete toDelete;
        count--;

        return LinkedListIterator<T>(nextNode);
    }

    // begin - 获取开始迭代器
    LinkedListIterator<T> begin() const {
        return LinkedListIterator<T>(head);
    }

    // end - 获取结束迭代器
    LinkedListIterator<T> end() const {
        return LinkedListIterator<T>(nullptr);
    }

    // size - 获取链表大小
    size_t size() const {
        return count;
    }

    // empty - 检查链表是否为空
    bool empty() const {
        return count == 0;
    }
};

// ============ 测试代码 ============
int main() {
    cout << "===== LinkedList 测试 =====" << endl << endl;

    LinkedList<int> list;

    // 测试 1: push_back
    cout << "测试 1: push_back" << endl;
    list.push_back(10);
    list.push_back(20);
    list.push_back(30);
    list.push_back(40);
    cout << "链表大小: " << list.size() << endl;
    cout << "链表内容: ";
    for (auto it = list.begin(); it != list.end(); ++it) {
        cout << *it << " ";
    }
    cout << endl << endl;

    // 测试 2: pop_front
    cout << "测试 2: pop_front" << endl;
    int removed = list.pop_front();
    cout << "移除的元素: " << removed << endl;
    cout << "链表大小: " << list.size() << endl;
    cout << "链表内容: ";
    for (auto it = list.begin(); it != list.end(); ++it) {
        cout << *it << " ";
    }
    cout << endl << endl;

    // 测试 3: insert（在开头插入）
    cout << "测试 3: insert（在开头插入）" << endl;
    list.insert(list.begin(), 5);
    cout << "链表大小: " << list.size() << endl;
    cout << "链表内容: ";
    for (auto it = list.begin(); it != list.end(); ++it) {
        cout << *it << " ";
    }
    cout << endl << endl;

    // 测试 4: insert（在中间插入）
    cout << "测试 4: insert（在中间插入）" << endl;
    auto it = list.begin();
    ++it;  // 移到第二个位置
    ++it;  // 移到第三个位置
    list.insert(it, 25);
    cout << "链表大小: " << list.size() << endl;
    cout << "链表内容: ";
    for (auto it = list.begin(); it != list.end(); ++it) {
        cout << *it << " ";
    }
    cout << endl << endl;

    // 测试 5: erase
    cout << "测试 5: erase（删除第一个元素）" << endl;
    auto eraseIt = list.erase(list.begin());
    cout << "删除后指向: " << *eraseIt << endl;
    cout << "链表大小: " << list.size() << endl;
    cout << "链表内容: ";
    for (auto it = list.begin(); it != list.end(); ++it) {
        cout << *it << " ";
    }
    cout << endl << endl;

    // 测试 6: 迭代器的后置递增
    cout << "测试 6: 迭代器后置递增" << endl;
    auto it2 = list.begin();
    cout << "当前值: " << *it2 << endl;
    cout << "后置递增后的值: " << *(it2++) << endl;
    cout << "现在指向: " << *it2 << endl << endl;

    // 测试 7: 异常处理（可选测试，取消注释尝试）
    /*
    cout << "测试 7: 异常处理" << endl;
    try {
        LinkedListIterator<int> badIt(nullptr);
        int val = *badIt;  // 会抛出异常
    } catch (const runtime_error& e) {
        cout << "捕获异常: " << e.what() << endl;
    }
    */

    return 0;
}