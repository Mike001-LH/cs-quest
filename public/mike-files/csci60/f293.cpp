#include "MyClass.h"             // ① 引入接口文件

int main() {
    // ---------- 创建对象 ----------
    MyClass a;                   // 调用默认构造函数
    MyClass b(101);              // 调用带参构造函数

    // ---------- 调用函数 ----------
    a.setName("Alice");
    b.setName("Bob");

    // ---------- 打印结果 ----------
    a.printInfo();               // 输出对象 a 信息
    b.printInfo();

    return 0;
}
