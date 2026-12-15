/*
定义一个 Duration 类，存储分钟数 (int mins)。
实现：
构造函数 Duration(int mins)
成员函数 string toString()，返回 "x hrs, y mins"
成员函数 Duration operator+(Duration rhs)
成员函数 void operator+=(Duration rhs)
在 main() 中创建三个对象并测试相加与 +=。
*/
#include <iostream>
using namespace std;

class Duration {
private:
    int mins;
public:
    Duration(int m = 0) : mins(m) {}
    string toString(); // TODO: format like "x hrs, y mins"
    Duration operator+(Duration rhs); // TODO
    void operator+=(Duration rhs); // TODO
};

int main() {
    Duration d1(90), d2(50);
    Duration total = d1 + d2;
    cout << "Total: " << total.toString() << endl;
    d1 += total;
    cout << "Updated d1: " << d1.toString() << endl;
}
