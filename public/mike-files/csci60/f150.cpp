#include <iostream>
#include "Bag.h"
using namespace std;

int main() {
    Bag<int> b;
    for (int i = 1; i <= 15; i++) {
        b.insert(i);
    }
    cout << "Size: " << b.size() << endl;
    cout << "Bag: " << b << endl;

    // 测试erase_one
    b.erase_one(5);
    cout << "After erase 5, count of 5: " << b.count(5) << endl;
    cout << "Bag: " << b << endl;

    // 测试拷贝构造
    Bag<int> b2 = b;
    cout << "b2 (copy of b): " << b2 << endl;

    // 修改b不影响b2
    b.insert(100);
    cout << "After b.insert(100):" << endl;
    cout << "b: " << b << endl;
    cout << "b2: " << b2 << endl;

    // 测试赋值
    Bag<int> b3;
    b3 = b;
    cout << "b3 (assigned from b): " << b3 << endl;

    // 测试自赋值
    b = b;  // 应该不崩溃
    cout << "After self assignment: " << b << endl;

    return 0;
}