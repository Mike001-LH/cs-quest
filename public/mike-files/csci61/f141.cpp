#include <iostream>
using namespace std;

template <class Item>
class binary_tree_node {
public:
    Item data_field;
    binary_tree_node* left_field;
    binary_tree_node* right_field;

    binary_tree_node(const Item& item)
        : data_field(item), left_field(nullptr), right_field(nullptr) {}
};

// Insert a value into the binary tree using level-order insertion
template <class Item>
void insert(binary_tree_node<Item>*& root, const Item& val) {
    if (root == nullptr) {
        root = new binary_tree_node<Item>(val);
        return;
    }

    queue<binary_tree_node<Item>*> nodeQueue;
    nodeQueue.push(root);

    while (!nodeQueue.empty()) {
        binary_tree_node<Item>* current = nodeQueue.front();
        nodeQueue.pop();

        if (current->left_field == nullptr) {
            current->left_field = new binary_tree_node<Item>(val);
            return;
        } else {
            nodeQueue.push(current->left_field);
        }

        if (current->right_field == nullptr) {
            current->right_field = new binary_tree_node<Item>(val);
            return;
        } else {
            nodeQueue.push(current->right_field);
        }
    }
}
