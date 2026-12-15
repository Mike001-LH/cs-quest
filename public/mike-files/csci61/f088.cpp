#include <iostream>
using namespace std;

struct TreeNode {
    int val;
    TreeNode* left;
    TreeNode* right;
    
    TreeNode(int x) : val(x), left(nullptr), right(nullptr) {}
};

class BST {
private:
    TreeNode* root;
    
    // TODO: 实现私有辅助函数
    TreeNode* insertHelper(TreeNode* node, int value) {
        if (node == nullptr) {
            return new TreeNode(value);
        }
        if (value < node->val) {//如果插入值小于当前节点值，则递归插入左子树
            node->left = insertHelper(node->left, value);
        } else if (value > node->val) {//如果插入值大于当前节点值，则递归插入右子树
            node->right = insertHelper(node->right, value);
        }
        return node;//返回当前节点指针
    }
    bool searchHelper(TreeNode* node, int value){
        if (node == nullptr) {
            return false;
        }
        if (value == node->val) {
            return true;
        } else if (value < node->val) {
            return searchHelper(node->left, value);
        } else {
            return searchHelper(node->right, value);
        }
    }
    TreeNode* findMinHelper(TreeNode* node){
        if (node == nullptr) {
            return nullptr;
        }
        while (node->left != nullptr) {
            node = node->left;
        }
        return node;
    }
    TreeNode* findMaxHelper(TreeNode* node){
        if (node == nullptr) {
            return nullptr;
        }
        while (node->right != nullptr) {
            node = node->right;
        }
        return node;
    }
    
public:
    BST() : root(nullptr) {}
    
    void insert(int value) {
        root = insertHelper(root, value);
    }
    
    bool search(int value) {
        return searchHelper(root, value);
    }
    
    int findMin() {
        TreeNode* minNode = findMinHelper(root);
        if (minNode == nullptr) {
            cout << "Tree is empty!" << endl;
            return -1;
        }
        return minNode->val;
    }
    
    int findMax() {
        TreeNode* maxNode = findMaxHelper(root);
        if (maxNode == nullptr) {
            cout << "Tree is empty!" << endl;
            return -1;
        }
        return maxNode->val;
    }
};

int main() {
    BST bst;
    
    // Test Case 1: Insert elements
    bst.insert(50);
    bst.insert(30);
    bst.insert(70);
    bst.insert(20);
    bst.insert(40);
    bst.insert(60);
    bst.insert(80);
    
    // Test Case 2: Search
    cout << "Search 40: " << (bst.search(40) ? "Found" : "Not Found") << endl;
    cout << "Search 25: " << (bst.search(25) ? "Found" : "Not Found") << endl;
    
    // Test Case 3: Find Min/Max
    cout << "Min value: " << bst.findMin() << endl;  // 应该输出 20
    cout << "Max value: " << bst.findMax() << endl;  // 应该输出 80
    
    return 0;
}


// **期望输出：**
// ```
// Search 40: Found
// Search 25: Not Found
// Min value: 20
// Max value: 80