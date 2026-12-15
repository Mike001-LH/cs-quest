#include <iostream>
using namespace std;

// 简化的节点类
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
    friend class Iterator;
};

// ============ 从这里开始写 Iterator ============

template <typename T>
class Iterator {
    // 第一步：添加私有成员变量
    // - 你需要一个指针来指向当前节点
    // - 声明: node<T>* ???;


private:
    // TODO：在这里添加私有成员
    node<T>* current;


public:
    // 第二步：写构造函数
    // - 接收一个 node<T>* 参数
    // - 初始化你的成员变量
    // Iterator(node<T>* n) { ... }
    Iterator(node<T>* n) : current(n) {}


    // 第三步：实现 operator* (解引用)
    // - 目的：让你可以用 *it 获取节点的数据
    // - 返回类型：T& (数据的引用)
    // - 实现：return 节点的数据
    // T& operator*() { ... }
    T& operator*() {
        if (current == nullptr) {
			throw runtime_error("解引用空指针迭代器");
        }
		return current->data();
    }


    // 第四步：实现 operator++ (前置递增)
    // - 目的：让你可以用 ++it 移动到下一个节点
    // - 返回类型：Iterator& (返回自己，用于链式调用)
    // - 实现：移动指针到下一个节点，return *this
    // Iterator& operator++() { ... }
    Iterator& operator++() {
        if (current != nullptr) {
            current = current->link();
        }
    }


    // 第五步：实现 operator== (相等比较)
    // - 目的：让你可以用 it1 == it2 比较两个迭代器
    // - 返回类型：bool
    // - 实现：比较两个迭代器的指针是否相同
    // bool operator==(const Iterator& other) const { ... }
    bool operator == (const Iterator& other) const {
        return current == other.current;
    }


    // 第六步：实现 operator!= (不相等比较)
    // - 目的：让你可以用 it1 != it2 判断是否不同
    // - 返回类型：bool
    // - 实现：使用 operator== 的反面
    // bool operator!=(const Iterator& other) const { ... }
    bool operator!=(const Iterator& other) const {
        return !(*this == other);
    }

};

// ============ 测试代码 ============
int main() {
    // 创建一个简单的链表：1 -> 2 -> 3
    node<int>* head = new node<int>(1);
    head->set_link(new node<int>(2));
    head->link()->set_link(new node<int>(3));

    // 现在使用你的 Iterator 来遍历
	Iterator<int> it(head);//it(head)的意思是创建一个Iterator对象it，初始指向head节点

    cout << "链表内容: ";
    // 遍历链表
    // - 第一个元素：*it 应该输出 1
    // - 然后 ++it 移动到下一个
    // - 重复直到到达末尾 (it == Iterator<int>(nullptr))

    // TODO: 写一个 for 循环来遍历链表
    // for (Iterator<int> i = head; i != Iterator<int>(nullptr); ++i) {
    //     cout << *i << " ";
    // }
    for (Iterator<int> i = head; i != Iterator<int>(nullptr); ++i) {
        cout << *i << " ";
    }


    cout << endl;

    // 清理内存
    node<int>* current = head;
    while (current != nullptr) {
        node<int>* temp = current;
        current = current->link();
        delete temp;
    }

    return 0;
}