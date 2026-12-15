#include <iostream>
using namespace std;

struct treeNode {
    int val;
    treeNode* left;
    treeNode* right;
    treeNode(int x) : val(x), left(nullptr), right(nullptr) {}
};

//Write a recursive function to count the number of nodes in a binary tree that have exactly one child.
int countNodes(treeNode* root) {
    if (root == nullptr) {
        return 0;
    }
    int count = 0;
    if ((root->left != nullptr && root->right == nullptr) || (root->left == nullptr && root->right != nullptr)) {
        count = 1;
    }
    return count + countNodes(root->left) + countNodes(root->right);
}