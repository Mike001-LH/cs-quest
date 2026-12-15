#include<iostream>
using namespace std;

class Quadratic{
public:
    Quadratic() : a(0), b(0), c(0) {}
    Quadratic(int a, int b, int c) : a(a), b(b), c(c) {}
    int getA() const { return a; }
    int getB() const { return b; }
    int getC() const { return c; }

    void operator+=(Quadratic rhs);
private:
    int a, b, c;
}

// 3. operator+=（必须是成员，因为要修改自身）
void Quadratic::operator+=(Quadratic rhs) {
    a += rhs.getA();
    b += rhs.getB();
    c += rhs.getC();
}