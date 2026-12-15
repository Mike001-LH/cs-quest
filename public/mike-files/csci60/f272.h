#ifndef GRADE_H
#define GRADE_H

#include <iostream>
#include "node.h"
#include "giterator.h"

using namespace std;

// Parity 的类名在这里改为 Grade（成绩管理类）
class Grade {
private:
    // === INVARIANTS ===
    // 1. headPass 指向及格成绩链表的首个节点（成绩 ≥ 70）
    //    tailPass 指向及格成绩链表的最后一个节点
    //    nPass 表示及格成绩的个数
    //
    // 2. headFail 指向不及格成绩链表的首个节点（成绩 < 70）
    //    tailFail 指向不及格成绩链表的最后一个节点
    //    nFail 表示不及格成绩的个数
    //
    // 3. 两个链表都按成绩从高到低排序
    //
    // 4. 每个节点都动态分配在堆上
    //
    // 5. 所有指针在初始化或删除后要么指向有效节点，要么为nullptr

    Node* headPass;  // 及格链表的头
    Node* tailPass;  // 及格链表的尾
    int nPass;       // 及格成绩数量

    Node* headFail;  // 不及格链表的头
    Node* tailFail;  // 不及格链表的尾
    int nFail;       // 不及格成绩数量

public:
    // === 构造函数和析构函数 ===

    // 默认构造函数 - 初始化为空Grade对象
    Grade();

    // 拷贝构造函数 - 深拷贝
    // 时间复杂度：O(n)，其中n是源对象中的元素总数
    Grade(const Grade& rhs);

    // 析构函数 - 释放所有节点内存
    ~Grade();

    // === 修改函数（Mutators） ===

    // 在保持排序顺序的前提下插入一个新成绩
    // 参数: score - 要插入的成绩，范围应该在0-100
    // 成绩 ≥ 70 进入及格链表，< 70 进入不及格链表
    // 前置条件: score 应该有效（推荐检查0-100范围）
    // 后置条件: 两个链表仍然按从高到低排序，所有不变式得到维护
    void insert(int score);

    // 赋值运算符 - 深拷贝
    // 时间复杂度：O(n)
    Grade& operator=(const Grade& rhs);

    // === 访问函数（Accessors） ===

    // 返回所有成绩中的最小值
    // 前置条件: Grade对象不为空（至少有一个成绩）
    // 返回: 最小成绩值
    int min() const;

    // 返回所有成绩中的最大值
    // 前置条件: Grade对象不为空（至少有一个成绩）
    // 返回: 最大成绩值
    int max() const;

    // === 迭代器支持 ===

    // 返回指向第一个元素的迭代器
    // 对于range-based for循环
    GIterator begin() const;

    // 返回指向超过末尾的迭代器
    // 对于range-based for循环
    GIterator end() const;

    // === 友元函数 ===

    // 流插入运算符 - 输出Grade对象的内容
    // 格式: "Pass: 92, 88, 78, \nFail: 65, 55, \n"
    // 注意: 最后一个数字后面也要有逗号
    friend ostream& operator<<(ostream& out, const Grade& g);
};

#endif