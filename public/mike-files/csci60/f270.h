#ifndef GITERATOR_H
#define GITERATOR_H

#include <iostream>
#include "node.h"

using namespace std;

class GIterator {
private:
    // === INVARIANTS ===
    // 1. currentPass - 指向及格链表中当前位置的指针（可能为nullptr）
    // 2. currentFail - 指向不及格链表中当前位置的指针（可能为nullptr）
    // 3. 两个指针都非nullptr时，较大的成绩值表示"当前"元素
    // 4. 如果一个指针为nullptr，另一个非nullptr，则非nullptr指针指向当前元素
    // 5. 如果两个指针都为nullptr，迭代器表示"超过末尾"的位置

    Node* currentPass;  // 及格链表的当前指针
    Node* currentFail;  // 不及格链表的当前指针

public:
    // === 构造函数 ===

    // 2参数构造函数 - 初始化迭代器指向两个链表的特定位置
    // 参数: p - 及格链表的指针（可以是nullptr）
    //       f - 不及格链表的指针（可以是nullptr）
    GIterator(Node* p = nullptr, Node* f = nullptr);

    // === 迭代器操作 ===

    // 不等于运算符 - 判断两个迭代器是否不同
    // 注意: 两个迭代器相同当且仅当它们指向相同的内存位置
    //      不需要比较实际的数据值，比较指针地址即可
    bool operator!=(const GIterator& rhs) const;

    // 解引用运算符 - 获取当前元素的值
    // 返回: 迭代器指向的当前成绩值
    // 前置条件: 迭代器不能是end迭代器（两个指针都不能是nullptr）
    // 这是最复杂的操作！你需要：
    //   1. 检查哪个指针为nullptr
    //   2. 检查两个都非nullptr时哪个值更大
    //   3. 返回对应的值
    int operator*() const;

    // 前缀递增运算符 - 移动到下一个元素
    // 返回: 对自身的引用
    // 后置条件: 迭代器指向下一个较大的元素（或end迭代器）
    // 这也很复杂！你需要推进合适的指针，并维护不变式
    GIterator& operator++();

    // === 额外学分操作符（可选） ===

    // 前缀递减（如果想实现）
    // GIterator& operator--();

    // 后缀递增（记住要返回值，不是引用）
    // GIterator operator++(int);

    // 比较操作符
    // bool operator<(const GIterator& rhs) const;
    // bool operator<=(const GIterator& rhs) const;
    // bool operator>(const GIterator& rhs) const;
    // bool operator>=(const GIterator& rhs) const;
    // bool operator==(const GIterator& rhs) const;

    // === 友元声明 ===
    friend class Grade;  // Grade类需要访问迭代器的构造函数
};

#endif