/*
题目 2: 实现 Bag 数据结构（数组版本）
问题描述：请实现一个简单的 Bag 数据结构，它通过数组存储数据，并实现以下功能：
使用默认构造函数创建一个空 Bag。
使用带有初始化数组的构造函数创建一个 Bag。
实现 count 函数，返回指定元素在 Bag 中的出现次数。
实现 erase 函数，删除 Bag 中所有指定元素并返回删除的数量。
*/
#include <iostream>
using namespace std;

class Bag {
public:
	static const size_t CAPACITY = 1000;// Maximum capacity of the Bag
	Bag() : size_(0) {}// Default constructor
	Bag(int a[], size_t n) : size_(0) {  //这里我们使用初始化列表将size_初始化为0，然后在构造函数体内调用insert方法将数组元素插入Bag中
		for (size_t i = 0; i < n; i++) {
			insert(a[i]);//调用insert方法插入元素
        }
    }
	//对这个2参数构造函数的解释：
	//1. Bag(int a[], size_t n) 是构造函数的声明，表示它接受一个整数数组a和一个大小n作为参数
	//2. : size_(0) 是初始化列表，用于在构造函数体执行前初始化成员变量size_为0
    // size_(0) 的作用是 在创建 Bag 对象时将 size_ 初始化为 0，表示初始时 Bag 中没有任何元素。
    //每次插入元素时，size_ 会增加，确保 size_ 始终记录 Bag 中实际存储的元素个数。也就是说，size_是bag里面元素的数量
	//3. { for (size_t i = 0; i < n; i++) { insert(a[i]); } } 是构造函数的主体部分，它遍历传入的数组a，将每个元素通过调用insert方法插入到Bag中
	//4. 最后会得到一个包含数组a中前n个元素的Bag对象

	// Insert an element into the Bag, 传入一个整数值val，将其插入到Bag中
    void insert(int val) {
        if (size_ < CAPACITY) {
			data_[size_++] = val;//将val插入到data_数组的下一个位置，并将size_加1，这样才能正确记录Bag中元素的数量
        }
    }
    
	// Count occurrences of val in the Bag, 返回指定元素val在Bag中出现的次数
	size_t count(int val) const {// const表示这个方法不会修改Bag的状态
		size_t counter = 0;//计数器初始化为0
        for (size_t i = 0; i < size_; i++) {
			if (data_[i] == val) counter++;//如果当前元素等于val，计数器加1
        }
		return counter;//返回计数器的值
    }

	// Erase all occurrences of val from the Bag, 删除Bag中所有指定元素val并返回删除的数量
    size_t erase(int val) {
		size_t counter = 0;//计数器初始化为0//用于记录删除的元素数量
		for (size_t i = 0; i < size_; i++) {//遍历Bag中的每个元素//size_在0-arg constructor里面声明过了，表示Bag中当前存储的元素数量
            if (data_[i] == val) {
                // Shift elements to delete the value
				for (size_t j = i; j < size_ - 1; j++) {//一旦找到匹配的元素，就通过内层循环将后续元素向前移动一位，覆盖掉要删除的元素
					data_[j] = data_[j + 1];//将后续元素向前移动一位
                }
				size_--;//减少Bag中的元素数量
				counter++;//增加删除计数器
				i--; // Re-check the shifted element//因为元素被向前移动了一位，所以需要将i减1，以便在下一次循环中重新检查当前位置的元素
            }
        }
		return counter;//返回删除的元素数量
	}//此时，删除后最外层的垃圾数据仍然存在于数组中，但size_已经更新，表示Bag中有效元素的数量，因此这些垃圾数据不会被访问到

	// For debugging: print the contents of the Bag
    void print() const {
        for (size_t i = 0; i < size_; i++) {
			cout << data_[i] << " ";//打印Bag中的每个元素
        }
        cout << endl;
    }

private:
	int data_[CAPACITY];// Array to store Bag elements
	size_t size_;// Current number of elements in the Bag
};

int main() {
	int arr[] = { 5, 4, 5, 5, 1 };//初始化数组
	Bag b(arr, 5);//调用2参数构造函数创建Bag对象

    cout << "Bag contents: ";
	b.print();//调用print函数打印Bag内容

	cout << "Count of 5: " << b.count(5) << endl;//调用count函数统计5的出现次数
	cout << "Erasing 5..." << endl;
	b.erase(5);//调用erase函数删除所有5

    cout << "Bag contents after erasure: ";
	b.print();//打印删除后的Bag内容

    return 0;
}
