//今天我们来学习迭代器
// 迭代器是一种对象，它使得我们可以遍历容器中的元素，而不需要了解容器的底层实现细节。
// 迭代器提供了一种统一的方式来访问不同类型的容器，如数组、链表、向量等。
// 迭代器的主要类型有以下几种：
// 1. 输入迭代器（Input Iterator）：只能用于读取数据，不能修改数据。
//语法为：
// iterator<input_iterator_tag, T>
// 2. 输出迭代器（Output Iterator）：只能用于写入数据，不能读取数据。
// 语法为：
// iterator<output_iterator_tag, T>
// 3. 双向迭代器（Bidirectional Iterator）：可以在容器中向前和向后移动。
// 语法为：
// iterator<bidirectional_iterator_tag, T>
// 4. 随机访问迭代器（Random Access Iterator）：可以在容器中任意位置快速移动。
// 语法为：
// iterator<random_access_iterator_tag, T>
// 下面是一个简单的例子，展示了如何使用迭代器遍历一个向量容器：
#include <iostream>
#include <vector>
#include <iterator>
using namespace std;
int main() {
	// 创建一个向量容器并初始化
	vector<int> vec = {1, 2, 3, 4, 5};
	// 使用迭代器遍历向量
	cout << "Vector elements: ";
	for (vector<int>::iterator it = vec.begin(); it != vec.end(); it++) {//vector<int>::iterator it = vec.begin()是定义一个迭代器it，并将其初始化为向量vec的起始位置
		cout << *it << " "; // 解引用迭代器以获取元素值
	}
	cout << endl;
	return 0;
}
// 输出结果：Vector elements: 1 2 3 4 5
// 在这个例子中，我们创建了一个包含整数的向量，并使用迭代器遍历了向量中的每个元素。通过解引用迭代器，我们可以访问并打印出每个元素的值。
// 迭代器的优势在于它们提供了一种统一的方式来访问不同类型的容器，使得代码更加通用和灵活。
#include <iostream>
#include "iterator.h"
using namespace std;
int main() {
	Iterator<int> it; // 创建一个整数类型的迭代器对象
	// 假设我们有一个容器，并且已经将一些元素添加到容器中
	// 这里我们只是演示迭代器的使用，具体容器的实现和元素添加过程省略
	cout << "Iterating through elements: ";
	while (it.hasNext()) { // 检查是否还有下一个元素
		int value = it.next(); // 获取下一个元素
		cout << value << " "; // 打印元素值
	}
	cout << endl;
	return 0;
}
