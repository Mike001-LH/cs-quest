// fractionmain.cpp
#include <iostream>
#include "fraction.h"
using namespace std;

int main() {
    // Milestone 1 tests
    Fraction f1(6, 9);
    cout << "f1 = " << f1 << endl;  // Should output: 2/3

    // Milestone 2 tests
    Fraction f2(1, 2);
    Fraction f3(1, 3);
    Fraction f4 = f2 + f3;
    cout << f2 << " + " << f3 << " = " << f4 << endl;  // 1/2 + 1/3 = 5/6

    // Milestone 3 tests
    Fraction f5(2, 4);
    cout << (f2 == f5) << endl;  // Should output: 1 (true)
    cout << (f2 > f3) << endl;   // Should output: 1 (true)

    return 0;
}