// linkedlist_main.cpp
// 改写版测试程序：按照教师风格的 LinkedList

#include <iostream>
#include <string>
#include "LinkedList_revised.h"
using namespace std;

int main() {
    cout << "════════════════════════════════════════════════════════════\n";
    cout << "LinkedList 改写版本 - 测试程序\n";
    cout << "（按照 Course Instructor 教师 HW9 风格）\n";
    cout << "════════════════════════════════════════════════════════════\n\n";

    // ========== 测试 Milestone 1: 基础结构和插入 ==========
    cout << "▶ Milestone 1: 基础结构和插入\n";
    cout << "────────────────────────────────────────────────────────\n";

    LinkedList<int> list;
    cout << "创建空链表，大小: " << list.size() << endl;

    list.insert_back(10);
    cout << "insert_back(10)，大小: " << list.size() << endl;

    list.insert_back(20);
    cout << "insert_back(20)，大小: " << list.size() << endl;

    list.insert_back(30);
    cout << "insert_back(30)，大小: " << list.size() << endl;

    cout << "链表内容: " << list << endl;
    cout << endl;

    // ========== 测试 Milestone 2: 搜索和访问 ==========
    cout << "▶ Milestone 2: 搜索和访问\n";
    cout << "────────────────────────────────────────────────────────\n";

    cout << "search(20): " << (list.search(20) ? "true" : "false") << endl;
    cout << "search(99): " << (list.search(99) ? "true" : "false") << endl;

    cout << "index_of(10): " << list.index_of(10) << endl;
    cout << "index_of(20): " << list.index_of(20) << endl;
    cout << "index_of(30): " << list.index_of(30) << endl;
    cout << "index_of(99): " << list.index_of(99) << endl;
    cout << endl;

    // ========== 测试 Milestone 3: 删除和内存管理 ==========
    cout << "▶ Milestone 3: 删除和内存管理\n";
    cout << "────────────────────────────────────────────────────────\n";

    // 测试 remove_first
    LinkedList<int> list2;
    list2.insert_back(1);
    list2.insert_back(2);
    list2.insert_back(2);
    list2.insert_back(3);

    cout << "原链表: " << list2 << endl;
    cout << "大小: " << list2.size() << endl;

    bool removed = list2.remove_first(2);
    cout << "\nremove_first(2): " << (removed ? "成功" : "失败") << endl;
    cout << "链表: " << list2 << endl;
    cout << "大小: " << list2.size() << endl;

    // 测试 remove_all
    LinkedList<int> list3;
    list3.insert_back(5);
    list3.insert_back(1);
    list3.insert_back(5);
    list3.insert_back(2);
    list3.insert_back(5);

    cout << "\n原链表: " << list3 << endl;
    cout << "大小: " << list3.size() << endl;

    size_t count = list3.remove_all(5);
    cout << "remove_all(5): 删除了 " << count << " 个元素" << endl;
    cout << "链表: " << list3 << endl;
    cout << "大小: " << list3.size() << endl;
    cout << endl;

    // 测试 拷贝构造函数
    cout << "测试拷贝构造函数:\n";
    LinkedList<int> original;
    original.insert_back(100);
    original.insert_back(200);
    original.insert_back(300);

    cout << "原始链表: " << original << endl;

    LinkedList<int> copy = original;  // 拷贝构造
    cout << "拷贝链表: " << copy << endl;

    // 修改拷贝，验证是深拷贝
    copy.insert_back(400);
    cout << "拷贝后添加400:\n";
    cout << "  原始: " << original << "\n";
    cout << "  拷贝: " << copy << "\n";

    // 测试 赋值运算符
    cout << "\n测试赋值运算符:\n";
    LinkedList<int> list4;
    list4.insert_back(1);
    list4.insert_back(2);

    LinkedList<int> list5;
    list5.insert_back(10);
    list5.insert_back(20);
    list5.insert_back(30);

    cout << "赋值前:\n";
    cout << "  list4: " << list4 << "\n";
    cout << "  list5: " << list5 << "\n";

    list4 = list5;  // 赋值

    cout << "赋值后:\n";
    cout << "  list4: " << list4 << "\n";
    cout << "  list5: " << list5 << "\n";
    cout << endl;

    // ========== 测试 Milestone 4: 迭代器支持 ==========
    cout << "▶ Milestone 4: 迭代器支持\n";
    cout << "────────────────────────────────────────────────────────\n";

    LinkedList<int> iterList;
    iterList.insert_back(10);
    iterList.insert_back(20);
    iterList.insert_back(30);
    iterList.insert_back(40);

    cout << "使用 range-based for 循环遍历:\n";
    cout << "链表内容: ";
    for (auto val : iterList) {
        cout << val << " ";
    }
    cout << endl;

    // 手动使用迭代器
    cout << "\n手动使用迭代器:\n";
    LinkedListIterator<int> it = iterList.begin();
    LinkedListIterator<int> end = iterList.end();

    cout << "用迭代器遍历: ";
    while (it != end) {
        cout << *it << " ";
        ++it;
    }
    cout << endl;
    cout << endl;

    // ========== 测试字符串链表 ==========
    cout << "▶ 额外测试: 字符串链表\n";
    cout << "────────────────────────────────────────────────────────\n";

    LinkedList<string> words;
    words.insert_back("hello");
    words.insert_back("world");
    words.insert_back("cpp");

    cout << "字符串链表: ";
    for (auto w : words) {
        cout << w << " ";
    }
    cout << "\n";
    cout << "大小: " << words.size() << endl;
    cout << "search(\"world\"): " << (words.search("world") ? "found" : "not found") << endl;
    cout << "index_of(\"cpp\"): " << words.index_of("cpp") << endl;
    cout << endl;

    // ========== 测试浮点数链表 ==========
    cout << "▶ 额外测试: 浮点数链表\n";
    cout << "────────────────────────────────────────────────────────\n";

    LinkedList<double> numbers;
    numbers.insert_back(3.14);
    numbers.insert_back(2.71);
    numbers.insert_back(1.41);
    numbers.insert_back(2.71);

    cout << "浮点数链表: ";
    for (auto n : numbers) {
        cout << n << " ";
    }
    cout << "\n";
    cout << "大小: " << numbers.size() << endl;

    size_t removed_count = numbers.remove_all(2.71);
    cout << "remove_all(2.71): 删除了 " << removed_count << " 个元素\n";
    cout << "删除后: ";
    for (auto n : numbers) {
        cout << n << " ";
    }
    cout << endl;
    cout << endl;

    // ========== 边界情况测试 ==========
    cout << "▶ 边界情况测试\n";
    cout << "────────────────────────────────────────────────────────\n";

    LinkedList<int> empty;
    cout << "空链表大小: " << empty.size() << endl;
    cout << "search(1): " << (empty.search(1) ? "true" : "false") << endl;
    cout << "index_of(1): " << empty.index_of(1) << endl;
    cout << "remove_first(1): " << (empty.remove_first(1) ? "true" : "false") << endl;
    cout << "remove_all(1): " << empty.remove_all(1) << endl;

    LinkedList<int> single;
    single.insert_back(42);
    cout << "\n单元素链表: " << single << endl;
    cout << "大小: " << single.size() << endl;
    single.remove_first(42);
    cout << "删除后大小: " << single.size() << endl;
    cout << endl;

    cout << "════════════════════════════════════════════════════════════\n";
    cout << "所有测试完成！\n";
    cout << "════════════════════════════════════════════════════════════\n";

    return 0;
}