#include <iostream>
#include <climits>
using namespace std;

struct TreeNode {
    int val;
    TreeNode* left;
    TreeNode* right;
    
    TreeNode(int x) : val(x), left(nullptr), right(nullptr) {}
};

// TODO: 实现这个函数
bool isValidBST(TreeNode* node, long long low, long long high) {
    if (!node) return true;
    if (node->val <= low || node->val >= high) return false;

    return isValidBST(node->left, low, node->val) &&
           isValidBST(node->right, node->val, high);
}

bool isValidBST(TreeNode* root) {
    return isValidBST(root, LLONG_MIN, LLONG_MAX);
}


int main() {
    // Test Case 1: Valid BST
    //       50
    //      /  \
    //    30    70
    //   /  \
    //  20  40
    TreeNode* root1 = new TreeNode(50);
    root1->left = new TreeNode(30);
    root1->right = new TreeNode(70);
    root1->left->left = new TreeNode(20);
    root1->left->right = new TreeNode(40);
    
    cout << "Test 1 (Valid BST): " 
         << (isValidBST(root1) ? "YES" : "NO") << endl;  // 应该输出 YES
    
    // Test Case 2: Invalid BST
    //       50
    //      /  \
    //    30    70
    //   /  \
    //  20  60  <- 60 > 50, 不应该在左子树
    TreeNode* root2 = new TreeNode(50);
    root2->left = new TreeNode(30);
    root2->right = new TreeNode(70);
    root2->left->left = new TreeNode(20);
    root2->left->right = new TreeNode(60);  // 错误！
    
    cout << "Test 2 (Invalid BST): " 
         << (isValidBST(root2) ? "YES" : "NO") << endl;  // 应该输出 NO
    
    return 0;
}


// **期望输出：**
// ```
// Test 1 (Valid BST): YES
// Test 2 (Invalid BST): NO