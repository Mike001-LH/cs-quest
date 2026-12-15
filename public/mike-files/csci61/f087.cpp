#include <iostream>
using namespace std;

class binaryTreeNode {
public:
    int data;
    binaryTreeNode* left;
    binaryTreeNode* right;

    binaryTreeNode(const int& value) : data(value), left(nullptr), right(nullptr) {}
};
void swap(int& a, int& b) {
    int temp = a;
    a = b;
    b = temp;
}
void remove(binaryTreeNode*& root, const int& target) {
    if (root == nullptr) {
        return; // Tree is empty or target not found
    }
    if (target < root->data) {
        remove(root->left, target);
    }
    if (target > root->data) {
        remove(root->right, target);
    }
    else {
        if (root->left == nullptr && root->right == nullptr) {
            delete root;
            root = nullptr;
        }
        else if (root->left == nullptr) {
            binaryTreeNode* temp = root;
            root = root->right;
            delete temp;
        }
        else if (root->right == nullptr) {
            binaryTreeNode* temp = root;
            root = root->left;
            delete temp;
        }
        else {
            binaryTreeNode* successor = root->right;//当前节点的右子节点
            while (successor->left != nullptr) {
                successor = successor->left;//用while循环不断往左找到右子树的最小值
            }
            root->data = successor->data;
            remove(root->right, successor->data);//递归删除右子树中的最小值节点
        }
    }
}