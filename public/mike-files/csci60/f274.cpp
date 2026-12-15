#include "node.h"
#include <climits>

// === 构造函数 ===

// 实现Node构造函数
Node::Node(int d) : data(d), link(nullptr){
    // TODO: 初始化data为d，link为nullptr
}

// === Getter/Setter 函数 ===

int Node::get_data() const {
    // TODO: 返回data成员
    return data;
}

Node* Node::get_link() const {
    // TODO: 返回link成员
    return link;
}

void Node::set_link(Node* new_link) {
    // TODO: 设置link为new_link
    link = new_link;
}

// === 工具函数 ===

// 清除整个链表
// 这个函数为你已实现！理解它的逻辑
void Node::list_clear(Node*& head) {
    while (head != nullptr) {
        Node* temp = head;
        head = head->get_link();
        delete temp;
    }
}

// 在链表中按排序顺序插入新节点（从高到低）
// 这个函数为你已实现！仔细研究它如何工作
void Node::list_insert_sorted(Node*& head, Node*& tail, int data) {
    Node* new_node = new Node(data);

    // 如果链表为空，新节点既是头又是尾
    if (head == nullptr) {
        head = new_node;
        tail = new_node;
        return;
    }

    // 找到插入位置
    Node* current = head;

    // 如果新值比头部还大，插入在最前面
    if (data > current->get_data()) {
        new_node->set_link(head);
        head = new_node;
        return;
    }

    // 寻找合适的插入位置
    while (current->get_link() != nullptr &&
        data < current->get_link()->get_data()) {
        current = current->get_link();
    }

    // 插入新节点
    new_node->set_link(current->get_link());
    current->set_link(new_node);

    // 如果新节点被插入在末尾，更新tail
    if (new_node->get_link() == nullptr) {
        tail = new_node;
    }
}


// 获取链表的最小值
int Node::list_min(Node* head) {
    if (head == nullptr) {
        return INT_MAX;
    }

    int min_val = head->get_data();
    Node* current = head->get_link();

    while (current != nullptr) {
        if (current->get_data() < min_val) {
            min_val = current->get_data();
        }
        current = current->get_link();
    }

    return min_val;
}

// 获取链表的最大值
int Node::list_max(Node* head) {
    if (head == nullptr) {
        return INT_MIN;
    }

    int max_val = head->get_data();
    Node* current = head->get_link();

    while (current != nullptr) {
        if (current->get_data() > max_val) {
            max_val = current->get_data();
        }
        current = current->get_link();
    }

    return max_val;
}