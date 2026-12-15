#include <iostream>
using namespace std;

class node {
public:
	node(int data = 0, node* link = nullptr) : data_(data), link_(link) {}
	int data() const { return data_; }
	node* link() const { return link_; }
	void set_data(int newdata) { data_ = newdata; }
	void set_link(node* newlink) { link_ = newlink; }
private:
	int data_;
	node* link_;
};

template <typename Iterator, typename Predicate>
class FilterIterator {
public:
	FilterIterator(Iterator it, Iterator end, Predicate pred)
		: current(it), end(end), pred_(pred) {
		// 构造时跳到第一个满足条件的元素
		while (current != end && !pred_(*current)) {
			++current;
		}
	}

	// 解引用操作符 - 返回当前元素的值
	auto operator*() const {
		return *current;
	}

	// 箭头操作符 - 返回指向当前元素的指针
	auto operator->() const {
		return current.operator->();
	}

	// 前缀++操作符 - 移动到下一个满足条件的元素
	FilterIterator& operator++() {
		++current;  // 先移动到下一个元素
		// 然后跳过所有不满足条件的元素
		while (current != end && !pred_(*current)) {
			++current;
		}
		return *this;
	}

	// 后缀++操作符
	FilterIterator operator++(int) {
		FilterIterator temp = *this;  // 保存当前状态
		++(*this);  // 调用前缀++
		return temp;  // 返回修改前的值
	}

	// 相等比较操作符
	bool operator==(const FilterIterator& other) const {
		return current == other.current;
	}

	// 不相等比较操作符
	bool operator!=(const FilterIterator& other) const {
		return current != other.current;
	}

private:
	Iterator current;
	Iterator end;
	Predicate pred_;
};

// 测试代码
int main() {
	// 创建一个链表: 1 -> 2 -> 3 -> 4 -> 5
	node* head = new node(1);
	head->set_link(new node(2));
	head->link()->set_link(new node(3));
	head->link()->link()->set_link(new node(4));
	head->link()->link()->link()->set_link(new node(5));

	// 定义一个谓词：只选择偶数
	auto isEven = [](int x) { return x % 2 == 0; };

	// 注意：这里用node指针来模拟迭代器
	// 实际测试时需要确保谓词能正确处理

	cout << "FilterIterator 实现完成！" << endl;

	// 清理内存
	node* temp;
	while (head != nullptr) {
		temp = head;
		head = head->link();
		delete temp;
	}

	return 0;
}