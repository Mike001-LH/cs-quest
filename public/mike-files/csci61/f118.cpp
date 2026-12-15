#include <iostream>
using namespace std;

struct TreeNode {
    int val;
    TreeNode* left;
    TreeNode* right;
    TreeNode(int x) : val(x), left(nullptr), right(nullptr) {}
};

void printLeaves(TreeNode* root) {
    // Write your code here:
    if(root == nullptr) {
        return;
    }
    if(root->left == nullptr && root->right == nullptr) {
        cout << root->val << " ";
        return;
    }
    printLeaves(root->left);
    printLeaves(root->right);
}

int main() {
    TreeNode* root = new TreeNode(1);
    root->left = new TreeNode(2);
    root->right = new TreeNode(3);
    root->left->left = new TreeNode(4);
    root->left->right = new TreeNode(5);
    
    printLeaves(root);  // Should print: 4 5 3
    cout << endl;
    
    return 0;
}
