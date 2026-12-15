#include <iostream>
using namespace std;

template <typename T>
class Node {
public:
	Node(const T& d = T(), Node* l = nullptr) : data_(d), link_(l) {}
	T data() const { return data_; }
	Node* link() const { return link_; }
	void set_data(const T& val) { data_ = val; }
	void set_link(Node* new_link) { link_ = new_link; }
private:
	T data_;
	Node* link_;
};

template <typename T>
class LIterator {
public:
	// constructors
	LIterator(Node<T>* curr = nullptr) : curr_(curr) {}

	// accessors
	T operator*() const { return curr_->data(); }
	bool operator!=(const LIterator& rhs) const { return curr_ != rhs.curr_; }
	bool operator==(const LIterator& rhs) const { return curr_ == rhs.curr_; }

	// mutators
	LIterator& operator++() {
		curr_ = curr_->link();
		return *this;
	}

	LIterator operator++(int) {
		Node<T>* old_addr = curr_;
		curr_ = curr_->link();
		return LIterator(old_addr);
	}

private:
	Node<T>* curr_;
	template <typename U>
	friend class Bag;  // Allow Bag to access private members
};

template <typename T>
class Bag {
public:
	Bag() : head_(nullptr), tail_(nullptr) {}

	// Copy constructor
	Bag(const Bag& other) : head_(nullptr), tail_(nullptr) {
		Node<T>* curr = other.head_;
		while (curr != nullptr) {
			insert(curr->data());
			curr = curr->link();
		}
	}

	// Destructor
	~Bag() {
		Node<T>* curr = head_;
		while (curr != nullptr) {
			Node<T>* temp = curr;
			curr = curr->link();
			delete temp;
		}
		head_ = nullptr;
		tail_ = nullptr;
	}

	// Assignment operator (Big Three)
	Bag& operator=(const Bag& other) {
		if (this != &other) {
			// Delete current list
			Node<T>* curr = head_;
			while (curr != nullptr) {
				Node<T>* temp = curr;
				curr = curr->link();
				delete temp;
			}
			head_ = nullptr;
			tail_ = nullptr;

			// Copy from other
			curr = other.head_;
			while (curr != nullptr) {
				insert(curr->data());
				curr = curr->link();
			}
		}
		return *this;
	}

	// Insert element at the end
	void insert(const T& val) {
		Node<T>* new_node = new Node<T>(val);
		if (head_ == nullptr) {
			head_ = new_node;
			tail_ = new_node;
		}
		else {
			tail_->set_link(new_node);
			tail_ = new_node;
		}
	}

	// Check if bag is empty
	bool empty() const { return head_ == nullptr; }

	// Get size
	int size() const {
		int count = 0;
		Node<T>* curr = head_;
		while (curr != nullptr) {
			count++;
			curr = curr->link();
		}
		return count;
	}

	// Iterator code for Bag
	typedef LIterator<T> iterator;

	iterator begin() const { return iterator(head_); }

	iterator end() const { return iterator(nullptr); }

private:
	Node<T>* head_;
	Node<T>* tail_;
};

int main() {
	Bag<int> b;
	b.insert(1); b.insert(2); b.insert(3);
	for (int val : b) {
		cout << val << " ";
	}
	cout << endl;
	return 0;
}