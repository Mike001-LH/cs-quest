/*
题目 3: Bag 操作符重载
问题描述：请实现 Bag 类中的以下功能：
重载 += 运算符，允许将一个 Bag 的内容添加到另一个 Bag 中。
重载 + 运算符，返回一个新的 Bag，它包含两个 Bag 的内容。
*/
#include <iostream>
using namespace std;

class Bag {
public:
    static const size_t CAPACITY = 1000;
    Bag() : size_(0) {}
    void insert(int val) {
        if (size_ < CAPACITY) {
            data_[size_++] = val;
        }
    }

	//重载 += 运算符，允许将一个 Bag 的内容添加到另一个 Bag 中
    void operator +=(const Bag& rhs) {//重载 += 运算符
        for (size_t i = 0; i < rhs.size_; i++) {//遍历另一个 Bag 的元素
            insert(rhs.data_[i]);//将另一个 Bag 的每个元素插入到当前 Bag 中
		}
    }
	//反正记住，在类里面或者隶属这个类的命名空间里面重载运算符的时候，只需要在括号里面传入rhs就行了，lhs是隐含的，就是当前对象本身

	//重载 + 运算符，返回一个新的 Bag，它包含两个 Bag 的内容
    Bag operator +(const Bag& rhs) {
		Bag result;//创建一个新的 Bag 对象用于存储结果 //这里Bag result;会调用默认构造函数，创建一个空的 Bag 对象
        for (size_t i = 0; i < size_; i++) {
			result.insert(data_[i]);//将当前 Bag 的元素插入到结果 Bag 中
        }
        for (size_t i = 0; i < rhs.size_; i++) {
			result.insert(rhs.data_[i]);//将另一个 Bag 的元素插入到结果 Bag 中
        }
        return result;
    }