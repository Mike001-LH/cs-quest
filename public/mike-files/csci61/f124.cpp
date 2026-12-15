/*
Write a function bool isLeaf(TreeNode* node) that returns true if the node is a leaf (has no children).
*/
#include <iostream>
using namespace std;

struct TreeNode {
    int val;
    TreeNode* left;
    TreeNode* right;
    TreeNode(int x) : val(x), left(nullptr), right(nullptr) {}
};

bool isLeaf(TreeNode* node) {
    // Write your code here:
    if(node == nullptr) {  // 先检查 node 本身
        return false;  // nullptr 不是 leaf
    }
    return (node->left == nullptr && node->right == nullptr);
}
