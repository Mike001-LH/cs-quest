#include <iostream>
#include <queue>
using namespace std;

struct TreeNode {
    int val;
    TreeNode* left;
    TreeNode* right;
    TreeNode(int x) : val(x), left(nullptr), right(nullptr) {}
};

void levelOrder(TreeNode* root) {
    // Write your code here:
    if(root == nullptr) {
        return;
    }
    queue<TreeNode*> q;
    q.push(root);//从根节点开始入队列
    while (!q.empty()) {
        TreeNode* curr = q.front();//获取队列头节点
        q.pop();//出队列

        cout << curr->val << " ";//访问当前节点

        if (curr->left != nullptr)//左子节点不为空，入队列
            q.push(curr->left);
        if (curr->right != nullptr)//右子节点不为空，入队列
            q.push(curr->right);
    }
}

int main() {
    TreeNode* root = new TreeNode(1);
    root->left = new TreeNode(2);
    root->right = new TreeNode(3);
    root->left->left = new TreeNode(4);
    root->left->right = new TreeNode(5);
    
    levelOrder(root);  // 1 2 3 4 5
    cout << endl;
    
    return 0;
}