#include <iostream>
using namespace std;

struct TreeNode {
    int val;
    TreeNode* left;
    TreeNode* right;
    TreeNode(int x) : val(x), left(nullptr), right(nullptr) {}
};

int height(TreeNode* root) {
    // Write your code here:
    if (root == nullptr) {
        return 0;  // 空树高度为0
    }
    int leftHeight = height(root->left);
    int rightHeight = height(root->right);
    return 1 + max(leftHeight, rightHeight);  
}

int main() {
    TreeNode* root = new TreeNode(1);
    root->left = new TreeNode(2);
    root->right = new TreeNode(3);
    root->left->left = new TreeNode(4);
    
    cout << "Height: " << height(root) << endl;  // 3
    
    return 0;
}
/*
代码运行过程如下：
1. 创建一个二叉树，结构如下：
        1
       / \
      2   3
     /
    4
2. 调用 height 函数计算树的高度。
3. 递归计算左子树高度：节点 2 的左子树高度为 1（节点 4），右子树高度为 0，因此节点 2 的高度为 2。
4. 递归计算右子树高度：节点 3 的左右子树均为空，高度为 0，因此节点 3 的高度为 1。
5. 根节点 1 的左子树高度为 2，右子树高度为 1，因此整棵树的高度为 3。
6. 输出结果 Height: 3。
*/