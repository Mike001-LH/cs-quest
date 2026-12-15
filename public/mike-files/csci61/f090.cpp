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
    
    TreeNode* findMin(TreeNode* node) {
        while (node->left != nullptr) {
            node = node->left;
        }
        return node;
    }
    
    // 插入辅助函数
    TreeNode* insertHelper(TreeNode* node, int value) {
        if (node == nullptr) {//如果当前节点为空，创建新节点
            return new TreeNode(value);
        }
        
        if (value < node->val) {//如果插入值小于当前节点值，则递归插入左子树
            node->left = insertHelper(node->left, value);
        } else if (value > node->val) {//如果插入值大于当前节点值，则递归插入右子树
            node->right = insertHelper(node->right, value);
        }
        
        return node;
    }
    
    // 删除辅助函数
    TreeNode* deleteNodeHelper(TreeNode* node, int value) {
        // 1. 基础情况：节点为空
        if (node == nullptr) {
            return nullptr;
        }
        
        // 2. 递归查找要删除的节点
        if (value < node->val) {
            node->left = deleteNodeHelper(node->left, value);
        } 
        else if (value > node->val) {
            node->right = deleteNodeHelper(node->right, value);
        } 
        // 3. 找到要删除的节点
        else {
            // 情况1: 叶子节点（无子节点）
            if (node->left == nullptr && node->right == nullptr) {
                delete node;
                return nullptr;
            }
            
            // 情况2a: 只有右子节点
            if (node->left == nullptr) {
                TreeNode* temp = node->right;
                delete node;
                return temp;
            }
            
            // 情况2b: 只有左子节点
            if (node->right == nullptr) {
                TreeNode* temp = node->left;
                delete node;
                return temp;
            }
            
            // 情况3: 有两个子节点
            // 找到右子树的最小值（中序后继）
            TreeNode* temp = findMin(node->right);
            
            // 用中序后继的值替换当前节点的值
            node->val = temp->val;
            
            // 删除中序后继节点
            node->right = deleteNodeHelper(node->right, temp->val);
        }
        
        return node;  // ⚠️ 关键：必须返回节点！
    }
    
    void inorder(TreeNode* node) {
        if (node == nullptr) return;
        inorder(node->left);
        cout << node->val << " ";
        inorder(node->right);
    }
    
public:
    BST() : root(nullptr) {}
    
    void insert(int value) {
        root = insertHelper(root, value);
    }
    
    void deleteNode(int value) {
        root = deleteNodeHelper(root, value);
    }
    
    void display() {
        inorder(root);
        cout << endl;
    }
    
    // 析构函数：清理内存
    ~BST() {
        clear(root);
    }
    
    void clear(TreeNode* node) {
        if (node == nullptr) return;
        clear(node->left);
        clear(node->right);
        delete node;
    }
};

int main() {
    BST bst;
    
    // 构建BST: 50, 30, 70, 20, 40, 60, 80
    bst.insert(50);
    bst.insert(30);
    bst.insert(70);
    bst.insert(20);
    bst.insert(40);
    bst.insert(60);
    bst.insert(80);
    
    cout << "Original BST: ";
    bst.display();  // 20 30 40 50 60 70 80
    
    // Test Case 1: 删除叶子节点
    bst.deleteNode(20);
    cout << "After deleting 20: ";
    bst.display();  // 30 40 50 60 70 80
    
    // Test Case 2: 删除有一个子节点的节点
    bst.deleteNode(30);
    cout << "After deleting 30: ";
    bst.display();  // 40 50 60 70 80
    
    // Test Case 3: 删除有两个子节点的节点
    bst.deleteNode(50);
    cout << "After deleting 50: ";
    bst.display();  // 40 60 70 80
    
    return 0;
}