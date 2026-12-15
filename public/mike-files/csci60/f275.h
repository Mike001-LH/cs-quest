#ifndef NODE_H
#define NODE_H

#include <iostream>

using namespace std;

class Node {
private:
    int data;     // 存储成绩
    Node* link;   // 指向下一个节点的指针

public:
    // === 构造函数 ===

    // 带数据的构造函数
    // 参数: d - 成绩值
    // 链接初始化为nullptr
    Node(int d);

    // === 成员函数 ===

    // 获取节点存储的成绩值
    int get_data() const;

    // 获取指向下一个节点的指针
    Node* get_link() const;

    // 设置指向下一个节点的指针
    void set_link(Node* new_link);

    // === 工具函数（已为你实现）===

    // 清除整个链表（从this节点开始到末尾）
    // 删除所有节点并释放内存
    static void list_clear(Node*& head);

    // 在链表中按排序顺序插入一个新节点
    // 参数: head - 链表头指针（可能被修改如果新节点成为新头）
    //       tail - 链表尾指针（可能被修改如果新节点成为新尾）
    //       data - 要插入的成绩值
    // 链表按从高到低排序
    static void list_insert_sorted(Node*& head, Node*& tail, int data);

    // 获取链表中最小值
    // 参数: head - 链表的头指针
    // 返回: 链表中最小的成绩，如果链表为空返回INT_MAX
    static int list_min(Node* head);

    // 获取链表中最大值
    // 参数: head - 链表的头指针
    // 返回: 链表中最大的成绩，如果链表为空返回INT_MIN
    static int list_max(Node* head);

    // === 友元声明（如果需要）===
    friend class GIterator;  // 迭代器需要访问节点的私有成员
};

#endif