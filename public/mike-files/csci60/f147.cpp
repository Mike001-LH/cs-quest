#include <iostream>
using namespace std;

template <typename T>
class Node {
public:
	Node(T val) : link_(nullptr), data_(val) {}
	T data() const { return data_; }
	Node<T>* link() const { return link_; }
	void set_data(const T& val) { data_ = val; }
	void set_link(Node<T>* new_link) { link_ = new_link; }
private:
	Node<T>* link_;
	T data_;
};

// 头插：更新 head，有需要时顺便更新 tail
template <typename T>
void list_insert_head(Node<T>*& head, Node<T>*& tail, const T& value) {
	Node<T>* new_node = new Node<T>(value);
	new_node->set_link(head);
	head = new_node;
	if (tail == nullptr) {   // 空链表时，head 和 tail 都指向第一个节点
		tail = head;
	}
}

// 尾插：真正 O(1) 的版本
template <typename T>
void list_insert_tail(Node<T>*& head, Node<T>*& tail, const T& value) {
	Node<T>* new_node = new Node<T>(value);
	if (head == nullptr) {   // 空链表
		head = tail = new_node;
	}
	else {
		tail->set_link(new_node);
		tail = new_node;
	}
}

// Linked List Bag 类
template <typename T>
class Bag {
public:
	// 构造函数（初始化head指针）
	Bag() : head(nullptr) {}

	// insert() 函数（在头部插入）
	void insert(const T& value) {
		list_insert_head(head, value);
	}

	// size() 函数（计算链表中的节点个数）
	int size() const {
		int count = 0;
		Node<T>* curr = head;
		while (curr != nullptr) {
			count++;
			curr = curr->link();
		}
		return count;
	}

	// remove() 函数（删除所有指定值的节点）
	void remove(const T& value) {
		Node<T>* curr = head;
		Node<T>* prev = nullptr;
		while (curr != nullptr) {
			if (curr->data() == value) {
				if (prev == nullptr) {
					// 当prev为空时，说明curr是head节点
					head = curr->link();
					delete curr;
					curr = head;
				}
				else {
					// prev不为空时，说明删除的是中间或尾部节点
					//比方说原链表是 head -> A -> B ->C ->D -> tail, 现在curr指向B, prev指向A,而我们要删除B节点
					//                      ↑    ↑
					//                    prev  curr
					// 那么我们需要让A节点的link指向C节点，然后删除B         
					prev->set_link(curr->link());
					// 这样就跳过了curr节点，但此时curr仍然指向B节点
					//							 B<-curr
					//                           ↓
					//现在，链表变为 head -> A -> C -> D -> tail 
					//					         ↑    
					//					       prev  
					delete curr;// 释放curr节点
					//现在，链表变为 head -> A -> C -> D -> tail 
					//					         ↑    
					//					       prev  
					curr = prev->link();// 更新curr为下一个节点
					//现在，链表变为 head -> A -> C -> D -> tail 
					//					         ↑    ↑
					//					       prev  curr
				}
			}
			else {
				prev = curr;
				curr = curr->link();
			}
		}
	}

	// 析构函数（释放所有节点）
	~Bag() {
		Node<T>* curr = head;
		while (curr != nullptr) {
			Node<T>* temp = curr;
			curr = curr->link();
			delete temp;
		}
	}

	// 拷贝构造函数（深拷贝）
	Bag(const Bag<T>& other) : head(nullptr) {
		Node<T>* curr = other.head;
		while (curr != nullptr) {
			insert(curr->data());
			curr = curr->link();
		}
		// 反转链表，使顺序与原链表一致
		head = reverse_list(head);
	}

	// 赋值运算符（深拷贝）
	Bag<T>& operator=(const Bag<T>& other) {
		if (this != &other) {
			// 删除当前链表
			Node<T>* curr = head;
			while (curr != nullptr) {
				Node<T>* temp = curr;
				curr = curr->link();
				delete temp;
			}
			// 深拷贝其他链表
			head = nullptr;
			curr = other.head;
			while (curr != nullptr) {
				insert(curr->data());
				curr = curr->link();
			}
			// 反转链表，使顺序与原链表一致
			head = reverse_list(head);
		}
		return *this;
	}

private:
	Node<T>* head;

	// 辅助函数：反转链表
	Node<T>* reverse_list(Node<T>* head) {
		Node<T>* prev = nullptr;
		Node<T>* curr = head;
		while (curr != nullptr) {
			Node<T>* next = curr->link();
			curr->set_link(prev);
			prev = curr;
			curr = next;
		}
		return prev;
	}
};

// 测试代码
int main() {
	Bag<int> bag;

	// 测试 insert
	bag.insert(5);
	bag.insert(10);
	bag.insert(15);
	bag.insert(10);

	cout << "Bag size: " << bag.size() << endl;  // 输出: 4

	// 测试 remove
	bag.remove(10);
	cout << "After removing 10, size: " << bag.size() << endl;  // 输出: 2

	return 0;
}