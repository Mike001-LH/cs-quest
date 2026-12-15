#include <iostream>
using namespace std;
struct Node {
    int data;
    Node* left;
    Node* right;
    Node(int val) : data(val), left(nullptr), right(nullptr) {}
};
//siblings: share same parent
bool areSiblings(Node* root, Node* a, Node* b) {
    if (root==nullptr || a == nullptr || b == nullptr) return false;
    if (root->left == a && root->right == b) return true;//如果当前节点的左右子节点分别是a和b
    if (root->left == b && root->right == a) return true;//如果当前节点的左右子节点分别是b和a
    return areSiblings(root->left, a, b) || areSiblings(root->right, a, b);//递归检查左子树和右子树
}
//helper function: find depth level of node x, root at level = 1
int depth(Node* root, Node* x, int level) {//level starts from 1，之所以不把level设为0，是为了让根节点的深度为1，更符合直观理解。
    if (root == nullptr) return 0;
    if (root == x) return level;
    int left = depth(root->left, x, level + 1);
    if (left != 0) return left;
    return depth(root->right, x, level + 1);
}
//cousins: same depth level, not siblings
bool areCousins(Node* root, Node* a, Node* b) {
    if (root == nullptr|| a == nullptr || b == nullptr) return false;
    int depthA = depth(root, a, 1);
    int depthB = depth(root, b, 1);
    if (depthA == depthB && !areSiblings(root, a, b)) {
        return true;
    }
    return false;
}
int main() {
    Node* root = new Node(1);
    root->left = new Node(2);
    root->right = new Node(3);
    root->left->left = new Node(4);
    root->left->right = new Node(5);
    root->right->left = new Node(6);
    root->right->right = new Node(7);
    Node* a = root->left->left; // Node with value 4
    Node* b = root->right->left; // Node with value 6
    if (areCousins(root, a, b)) {
        cout << a->data << " and " << b->data << " are cousins." << endl;
    } else {
        cout << a->data << " and " << b->data << " are not cousins." << endl;
    }
    return 0;
}
