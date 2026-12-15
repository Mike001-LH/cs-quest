#include <iostream>
using namespace std;

template <class Item>
class binaryTreeNode {
public:
    Item data;
    binaryTreeNode* left;
    binaryTreeNode* right;
    binaryTreeNode(const Item& item) : data(item), left(nullptr), right(nullptr) {};
};

template <class Item>
int countLeaves(binaryTreeNode<Item>* root) {
    if (root == nullptr) {
        return 0;
    }
    if (root->left == nullptr && root->right == nullptr) {
        return 1;
    }
    return countLeaves(root->left) + countLeaves(root->right);
}