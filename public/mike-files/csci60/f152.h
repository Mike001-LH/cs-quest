// Node.h
#ifndef NODE_H
#define NODE_H

class Node {
public:
    Node(int d=0) : data_(d), link_(nullptr) {}
	int& data() { return data_; }// 返回data的引用以便修改
    Node* link() { return link; }
	void set_data(int value) { data_ = value; }
	void set_link(Node* link) { link_ = link; }
private:
    Node* link_;
    int data_;
};

#endif

