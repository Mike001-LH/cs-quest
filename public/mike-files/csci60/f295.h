#ifndef MYCLASS_H                // ① 防止重复包含（Header Guard 开始）
#define MYCLASS_H

#include <iostream>              // ② 引入所需标准库
#include <string>

using std::string;               // ③ 精确 using，避免 using namespace std;

//
// ==============================
// Class Declaration（类声明部分）
// ==============================
// 功能：此文件只负责声明类、成员函数、常量等，不写函数体。
// 编译器在这里知道类“能做什么”，但不知道“怎么做”。
//
class MyClass {
public:
    // ---------- 构造函数 ----------
    MyClass();                   // 0-argument constructor
    explicit MyClass(int id);    // 1-argument constructor

    // ---------- 访问器（Accessors） ----------
    int getId() const;           // 返回对象 ID，不修改成员，故加 const
    string getName() const;

    // ---------- 修改器（Mutators） ----------
    void setName(const string& newName);

    // ---------- 其他成员函数 ----------
    void printInfo() const;      // 打印对象信息

private:
    // ---------- 数据成员（Attributes） ----------
    int id_;                     // 对象 ID
    string name_;                // 对象名称
};

#endif // MYCLASS_H              // ④ Header Guard 结束
