#include <iostream>
using namespace std;

struct TreeNode {
    int val;
    TreeNode* left;
    TreeNode* right;
    TreeNode(int x) : val(x), left(nullptr), right(nullptr) {}
};

void mirror(TreeNode* root) {//自底向上shell交换每个节点的左右子树
    // Write your code here:
    if(root == nullptr) {
        return;
    }
    mirror(root->left);
    mirror(root->right);
    TreeNode* temp = root->left;
    root->left = root->right;
    root->right = temp;
}

void printInOrder(TreeNode* root) {
    if(root == nullptr) return;
    printInOrder(root->left);
    cout << root->val << " ";
    printInOrder(root->right);
}

int main() {
    TreeNode* root = new TreeNode(1);
    root->left = new TreeNode(2);
    root->right = new TreeNode(3);
    root->left->left = new TreeNode(4);
    
    cout << "Before mirror: ";
    printInOrder(root);  // 4 2 1 3
    cout << endl;
    
    mirror(root);
    
    cout << "After mirror: ";
    printInOrder(root);  // 3 1 2 4
    cout << endl;
    
    return 0;
}