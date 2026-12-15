#include <iostream>
using namespace std;
int main() {
    //题目5: 画内存图，追踪以下代码：
	int x = 5;// stack: x=5
	int* p = &x;// stack: p -> x
	int* q = p;// stack: q -> x <- p
    *q = 10;//stack: q -> x=10 <- p
    int y = *p;// stack: y=10
    cout << "x: " << x << ", y: " << y << endl; // stack: outputs x=10, y=10
    cout << "Memory Diagram updated" << endl; // additional output for clarity
    cout << "Pointer p points to: " << *p << endl; // indicating value through pointer p
    cout << "Pointer q points to: " << *q << endl; // indicating value through pointer q
    cout << "Address of x: " << &x << endl; // showing address of x
    cout << "Address of p: " << p << endl; // showing address stored in pointer p
    cout << "Address of q: " << q << endl; // showing address stored in pointer q
    cout << "Memory Diagram updated" << endl; // additional output for clarity

    //题目6: 指针运算和数组：
    int arr[5] = { 1, 2, 3, 4, 5 };
	int* p = arr;// stack: p -> arr[0]
	cout << *(p + 2) << endl;// outputs 3
	p++;// stack: p -> arr[1]
	cout << *p << endl;// outputs 2
    return 0;
}