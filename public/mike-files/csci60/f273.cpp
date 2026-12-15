#include "grade.h"
#include <iostream>

using namespace std;

// ============================================================
// 测试用例集合 - 逐个milestone测试
// ============================================================

// Milestone 0: 编译测试
void test_milestone_0() {
    cout << "=== Milestone 0: 编译测试 ===" << endl;
    Grade g;
    cout << "Grade对象创建成功（存根函数工作）" << endl;
    cout << endl;
}

// Milestone 1: insert() 和排序测试
void test_milestone_1() {
    cout << "=== Milestone 1: insert() 和排序 ===" << endl;

    Grade g;

    // 测试用例1: 基本插入和排序
    cout << "插入成绩: 85, 92, 65, 78, 55, 88" << endl;
    g.insert(85);
    g.insert(92);
    g.insert(65);
    g.insert(78);
    g.insert(55);
    g.insert(88);

    cout << g;  // 应该输出排序后的结果
    cout << endl;

    // 测试用例2: 边界成绩 (70)
    Grade g2;
    cout << "边界测试 - 插入: 70, 69" << endl;
    g2.insert(70);
    g2.insert(69);
    cout << g2;
    cout << endl;
}

// Milestone 2: << 和访问函数测试
void test_milestone_2() {
    cout << "=== Milestone 2: << 运算符和min/max ===" << endl;

    Grade g;
    g.insert(92);
    g.insert(65);
    g.insert(88);
    g.insert(55);
    g.insert(78);

    cout << "成绩对象:" << endl;
    cout << g;

    cout << "最大成绩: " << g.max() << endl;      // 应该是 92
    cout << "最小成绩: " << g.min() << endl;      // 应该是 55
    cout << endl;
}

// Milestone 3: 内存管理测试（三大函数）
void test_milestone_3() {
    cout << "=== Milestone 3: 拷贝构造和赋值 ===" << endl;

    // 测试拷贝构造
    Grade original;
    original.insert(92);
    original.insert(65);
    original.insert(88);

    cout << "原始对象:" << endl;
    cout << original;

    Grade copy(original);
    cout << "拷贝对象:" << endl;
    cout << copy;

    // 测试赋值
    Grade assigned;
    assigned.insert(100);

    cout << "赋值前:" << endl;
    cout << assigned;

    assigned = original;

    cout << "赋值后:" << endl;
    cout << assigned;

    cout << endl;
}

// Milestone 4: 迭代器测试
void test_milestone_4() {
    cout << "=== Milestone 4: 迭代器 ===" << endl;

    Grade g;
    g.insert(92);
    g.insert(65);
    g.insert(88);
    g.insert(55);
    g.insert(78);

    cout << "使用range-based for循环遍历:" << endl;
    for (int score : g) {
        cout << score << " ";
    }
    cout << endl;
    cout << "（应该输出: 92 88 78 65 55）" << endl;

    cout << endl;
}

// 额外测试: 大规模数据测试
void test_stress() {
    cout << "=== 压力测试: 20个随机成绩 ===" << endl;

    Grade g;
    int scores[] = { 45, 89, 72, 56, 91, 68, 82, 73, 58, 95,
                    40, 87, 71, 64, 88, 77, 85, 62, 93, 66 };

    cout << "插入成绩: ";
    for (int s : scores) {
        cout << s << " ";
        g.insert(s);
    }
    cout << endl << endl;

    cout << "排序后的成绩:" << endl;
    cout << g;

    cout << "最大: " << g.max() << ", 最小: " << g.min() << endl;
    cout << endl;
}

// 内存泄漏检查 (手动或用valgrind)
void test_memory_cleanup() {
    cout << "=== 内存清理测试 ===" << endl;

    {
        Grade g;
        g.insert(92);
        g.insert(65);
        g.insert(88);
        // g超出作用域，析构函数应该释放所有内存
    }

    cout << "Grade对象已销毁（应该没有内存泄漏）" << endl;
    cout << "使用: valgrind ./a.out 来检查内存" << endl;
    cout << endl;
}

int main() {
    cout << "========================================" << endl;
    cout << "CSCI 60 期末考前综合练习 - Grade系统" << endl;
    cout << "========================================" << endl;
    cout << endl;

    // 逐个运行测试
    test_milestone_0();

    // 根据进度取消注释以下行
    // test_milestone_1();
    // test_milestone_2();
    // test_milestone_3();
    // test_milestone_4();
    // test_stress();
    // test_memory_cleanup();

    cout << "所有可用的测试已完成！" << endl;

    return 0;
}