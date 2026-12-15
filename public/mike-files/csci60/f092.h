// Interface and implementation for BST nodes and associated functionality.
// Course Instructor, 12/5/25

#ifndef NODE_H
#define NODE_H
#include <iostream>

template<typename T>
class node {
public:
  // constructors
  node(const T& d, node<T>* l, node<T>* r) : data_(d), left_(l), right_(r) {}
  node(const T& d = T()) : node(d,nullptr,nullptr) {}

  // accessors
  T data() const { return data_; }
  node<T>* left() const { return left_; }//这是左子树的link()函数，返回下一个节点的地址
  node<T>* right() const { return right_; }//这是右子树的link()函数，返回下一个节点的地址

  // mutators
  void set_data(const T& newdata) { data_ = newdata; }
  void set_left(node<T>* newlink) { left_ = newlink; }//同理，这是左子树的set_link()函数，设置左子树的根节点
  void set_right(node<T>* newlink) { right_ = newlink; }//这是右子树的set_link()函数，设置右子树的根节点
private:
  T data_;
  node<T> *left_, *right_; // nodes in binary trees have up to two children each
  //left是左子树的根节点，right是右子树的根节点
};

// output all nodes in the subtree with specified root
template<typename T>
std::ostream& operator <<(std::ostream& out, const node<T>* root) {
  if (root==nullptr) return out;
  out << root->left(); // recursive call
  out << root->data() << " "; // insert a T value into the ostream
  out << root->right(); // recursive call
  return out;
  //return out << root->left() << root->data() << " " << root->right(); // all at once
}

// return the number of nodes in the subtree with specified root
template<typename T>
std::size_t tree_size(const node<T>* root) {
  if (root==nullptr) return 0; // empty subtree has size zero
  return tree_size(root->left())+1+tree_size(root->right()); // nonempty subtree consists of its root and two subtrees
}

// return whether the value is in the subtree with specified root
template<typename T>
bool bst_search(const T& val, const node<T>* root) {
  if (root==nullptr) return false; // identify that there is no subtree to search
  if (val<root->data()) return bst_search(val,root->left()); // search left subtree
  if (val>root->data()) return bst_search(val,root->right()); // search right subtree
  return true; // found the value at the root of the current subtree
}

// insert the value in the subtree with specified root (and return the root)
template<typename T>
node<T>* bst_insert(const T& val, node<T>* root) {//插入一个值为val的节点到以root为根节点的子树中
  if (root==nullptr) return new node<T>(val);//当前子树为空，创建一个新节点
  if (val < root->data()) {//如果val小于当前节点的值，递归地在左子树中插入
	node<T>* rootOfModifiedLeftSubtree = bst_insert(val, root->left()); // find where the new node should go in the left subtree, add it (or do nothing if already there), return rootOf
    root->set_left(rootOfModifiedLeftSubtree); // reset the link of the calling subtree to reflect maybe modified left subtree
  }
  if (val > root->data()) root->set_right(bst_insert(val, root->right()));//同理，如果val大于当前节点的值，递归地在右子树中插入
  return root; // return the root of the unmodified tree after locating the value already present
}

#endif // NODE_H
