#include <iostream>
using namespace std;

struct NodeTree {
    int data;
    NodeTree* left;
    NodeTree* right;
    NodeTree(int val) : data(val), left(nullptr), right(nullptr) {}
};

void preOrder(NodeTree* node) {
    if (node == nullptr) {
        return;
    }
    cout << node->data << " ";
    preOrder(node->left);
    preOrder(node->right);
}

void inOrder(NodeTree* node) {
    if (node == nullptr) {
        return;
    }
    inOrder(node->left);
    cout << node->data << " ";
    inOrder(node->right);
}

void postOrder(NodeTree* node) {
    if (node == nullptr) {
        return;
    }
    postOrder(node->left);
    postOrder(node->right);
    cout << node->data << " ";
}

NodeTree* deleteBST(NodeTree* root, int key) {//key is the value to be deleted
    if (root == nullptr) {
        return root;
    }
    if (key < root->data) {
        root->left = deleteBST(root->left, key);
    }
    else if (key > root->data) {
        root->right = deleteBST(root->right, key);
    }
    else {
        // Node with only one child or no child
        if (root->left == nullptr && root->right == nullptr) {
            delete root;
            return nullptr;
        }
        else if (root->left == nullptr) {
            NodeTree* temp = root->right;//
            delete root;
            root = temp;
        }
        else if (root->right == nullptr) {
            NodeTree* temp = root->left;
            delete root;
            root = temp;
        }
        // Node with two children: Get the inorder successor (smallest in the right subtree)
        else {
            NodeTree* successor = root->right;//当前节点的右子节点
            while (successor->left != nullptr) {
                successor = successor->left;//用while循环不断往左找到右子树的最小值
            }
            root->data = successor->data;//直接把当前节点的值改成右子树最小值
            // Delete the inorder successor
            root->right = deleteBST(root->right, successor->data);//递归删除右子树的最小值节点
        }
    }

}