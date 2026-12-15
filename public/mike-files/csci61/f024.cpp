/*
B-Tree Rules:
Every B-tree depends on a positive constant integer called MINIMUM.
B-tree Rule 1: The root may have as few as one entry; 
every other node has at least MINIMUM entries.
B-tree Rule 2: The maximum number of entries in a node is twice the value of MINIMUM
B-tree Rule 3: The entries of each B-tree node are stored in a partially filled array, 
stored from the smallest entry (at index 0) to the largest entry (at the final used position of the array).
B-tree Rule 4: The number of subtrees below a non-leaf node is always one more than the number of entries in the node.
Max #children = Maximum + 1
B-tree Rule 5: For any non-leaf node:
a) An entry at index i is greater than all the entries in subtree number i of the node
b) An entry at index i is less than all the entries in subtree number i + 1 of the node
B-tree Rule 6: Every leaf in a B-tree has the same depth
*/
#include <iostream>
using namespace std;

const int MINIMUM = 1; // Minimum number of entries in a node (except for the root)

//Definition of a B-Tree Node
template <typename T>
struct BTreeNode
{
    int count; //number of entries in the node
    T entries[2 * MINIMUM]; //array of entries
    BTreeNode* subtrees[2 * MINIMUM + 1]; //array of pointers to subtrees//每个节点最多有2*MINIMUM个条目和2*MINIMUM + 1个子树指针

    //Constructor to initialize a BTreeNode
    BTreeNode() : count(0) {
        for (int i = 0; i < 2 * MINIMUM + 1; i++) {//每个节点最多有2*MINIMUM个条目和2*MINIMUM + 1个子树指针，所以我们需要初始化所有的子树指针
            subtrees[i] = nullptr; // Initialize all subtree pointers to nullptr
        }
    }
};

//Searching for an Item in a B-Tree
template <typename T>
bool search(const T& target, const BTreeNode<T>* root){
    //如果树是空的，返回false
    if (root == nullptr) {
        return false; // Base case: target not found
    }
    int i = 0;//i是用来遍历当前节点的条目的索引，初始值为0
    // Find the first entry greater than or equal to target
    while (i < root->count && target > root->entries[i]) {//遍历当前节点的条目，直到找到第一个大于或等于目标的条目
        i++;
    }
    if (i < root->count && target == root->entries[i]) {//如果找到了目标，返回true
        return true; // Target found
    }
    if (root->subtrees[i] == nullptr) {//如果当前节点的子树指针为nullptr，说明目标不在树中，返回false
        return false; // Target not found in leaf node
    }
    return search(target, root->subtrees[i]); // Recur on the appropriate subtree//root->subtrees[i]是当前节点的第i个子树指针，递归调用search函数在该子树中继续搜索目标
}
/*
例子如下：假设我们有一个B树，MINIMUM = 1，具体如下
               [6     ,     17]
              /       |       \
           4         12        [19  ,  22]
        /   \       /   \      /    |    \
   [2 , 3]   5     10   16    18    20   25
   find 10:
   step 1: 找 i，target = 10
   开始：
   entries[0] = 6
   entries[1] = 17
   比较10和6，10 > 6，i++
   比较10和17，10 < 17，停止，i = 1
   所以i = 1，target < entries[i]，所以我们应该在subtrees[1]中继续搜索

   step 2: 在subtrees[1]中继续搜索
   这棵子树的根是：[12], entries[0] = 12
   比较10和12，10 < 12，i = 0
   target < entries[i]，所以我们应该在subtrees[0]中继续搜索

   step 3: 在subtrees[0]中继续搜索
   这棵子树的根是：[10], entries[0] = 10
   比较10和10，10 == 10，找到了目标，返回true
*/

//Inserting an Item into a B-Tree
template <typename T>
void insert(const T& newEntry, BTreeNode<T>*& root) {
    //如果树是空的，创建一个新的根节点并插入新条目
    if (root == nullptr) {
        root = new BTreeNode<T>(); // Create a new root if the tree is empty//创建一个新的根节点
        root->entries[0] = newEntry; // Insert the new entry into the root//将新条目插入根节点
        root->count = 1; // Update the count of entries in the root//更新根节点中的条目数量为1，因为我们刚刚插入了一个条目
        return;
    }
    //如果根节点已满，需要分裂根节点，向上创建一个新的根节点
    if (root->count == 2 * MINIMUM) {
        // Root is full, need to split
        BTreeNode<T>* newRoot = new BTreeNode<T>(); // Create a new root
        newRoot->subtrees[0] = root; // Old root becomes the first subtree of the new root
        splitChild(newRoot, 0); // Split the old root
        insertNonFull(newRoot, newEntry); // Insert the new entry into the new root
        root = newRoot; // Update the root pointer
    } else {
        insertNonFull(root, newEntry); // Insert the new entry into the existing root
    }
}

//Deleting an Item from a B-Tree
template <typename T>
void remove(const T& target, BTreeNode<T>*& root) {
    if (root == nullptr) {
        return; // Base case: tree is empty
    }
    if (root->count == 0) {
        return; // Base case: tree is empty
    }
    if (root->count == 1 && root->subtrees[0] == nullptr) {
        // Root is a leaf node with only one entry
        if (root->entries[0] == target) {
            delete root; // Delete the root node
            root = nullptr; // Set root to nullptr
        }
        return;
    }
    if (root->subtrees[0] == nullptr) {
        // Root is a leaf node        int i = 0;
        while (i < root->count && target > root->entries[i]) {
            i++;
        }
        if (i < root->count && root->entries[i] == target) {
            // Shift entries to fill the gap
            for (int j = i; j < root->count - 1; j++) {
                root->entries[j] = root->entries[j + 1];
            }
            root->count--; // Decrease the count of entries
        }
        return;
    }
    // Root is a non-leaf node
    int i = 0;
    while (i < root->count && target > root->entries[i]) {
        i++;
    }
    if (i < root->count && root->entries[i] == target) {
        // Target found in a non-leaf node
        if (root->subtrees[i] != nullptr) {
            // Replace target with the largest entry in the left subtree
            BTreeNode<T>* leftSubtree = root->subtrees[i];
            while (leftSubtree->subtrees[leftSubtree->count] != nullptr) {
                leftSubtree = leftSubtree->subtrees[leftSubtree->count];
            }
            root->entries[i] = leftSubtree->entries[leftSubtree->count - 1]; // Replace target with the largest entry in the left subtree
            remove(root->entries[i], root->subtrees[i]); // Remove the largest entry from the left subtree
        } else if (root->subtrees[i + 1] != nullptr) {
            // Replace target with the smallest entry in the right subtree
            BTreeNode<T>* rightSubtree = root->subtrees[i + 1];
            while (rightSubtree->subtrees[0] != nullptr) {
                rightSubtree = rightSubtree->subtrees[0];
            }
            root->entries[i] = rightSubtree->entries[0]; // Replace target with the smallest entry in the right subtree
            remove(root->entries[i], root->subtrees[i + 1]); // Remove the smallest entry from the right subtree
        } else {
            // Both subtrees are empty, simply remove the target
            for (int j = i; j < root->count - 1; j++) {
                root->entries[j] = root->entries[j + 1];
            }
            root->count--; // Decrease the count of entries
        }
        return;
    }
    if (root->subtrees[i] == nullptr) {
        return; // Target not found in the tree
    }
    if (root->subtrees[i]->count == MINIMUM) {
        // The child subtree is at minimum capacity, need to ensure it has enough entries before recursing
        if (i > 0 && root->subtrees[i - 1]->count > MINIMUM) {
            // Borrow an entry from the left sibling
            BTreeNode<T>* leftSibling = root->subtrees[i - 1];
            BTreeNode<T>* child = root->subtrees[i];
            // Shift entries in the child to the right
            for (int j = child->count; j > 0; j--) {
                child->entries[j] = child->entries[j - 1];
            }
            child->entries[0] = root->entries[i - 1]; // Move the entry from the parent to the child
            root->entries[i - 1] = leftSibling->entries[leftSibling->count - 1]; // Move the last entry from the left sibling to the parent
            child->count++; // Increase the count of entries in the child
            leftSibling->count--; // Decrease the count of entries in the left sibling
        } else if (i < root->count && root->subtrees[i + 1]->count > MINIMUM) {
            // Borrow an entry from the right sibling
            BTreeNode<T>* rightSibling = root->subtrees[i + 1];
            BTreeNode<T>* child = root->subtrees[i];
            child->entries[child->count] = root->entries[i]; // Move the entry from the parent to the child
            root->entries[i] = rightSibling->entries[0]; // Move the first entry from the right sibling to the parent
            // Shift entries in the right sibling to the left
            for (int j = 0; j < rightSibling->count - 1; j++) {
                rightSibling->entries[j] = rightSibling->entries[j + 1];
            }
            child->count++; // Increase the count of entries in the child
            rightSibling->count--; // Decrease the count of entries in the right sibling
        } else {
            // Both siblings are at minimum capacity, need to merge with a sibling
            if (i < root->count) {
                // Merge with the right sibling
                BTreeNode<T>* rightSibling = root->subtrees[i + 1];
                BTreeNode<T>* child = root->subtrees[i];
                child->entries[child->count] = root->entries[i]; // Move the entry from the parent to the child
                for (int j = 0; j < rightSibling->count; j++) {
                    child->entries[child->count + 1 + j] = rightSibling->entries[j]; // Move entries from the right sibling to the child
                }
                child->count += 1 + rightSibling->count; // Update the count of entries in the child
                // Shift entries in the parent to fill the gap
                for (int j = i; j < root->count - 1; j++) {
                    root->entries[j] = root->entries[j + 1];
                    root->subtrees[j + 1] = root->subtrees[j + 2];
                }
                root->count--; // Decrease the count of entries in the parent
                delete rightSibling; // Delete the right sibling
            } else {
                // Merge with the left sibling
                BTreeNode<T>* leftSibling = root->subtrees[i - 1];
                BTreeNode<T>* child = root->subtrees[i];
                leftSibling->entries[leftSibling->count] = root->entries[i - 1]; // Move the entry from the parent to the left sibling
                for (int j = 0; j < child->count; j++) {
                    leftSibling->entries[leftSibling->count + 1 + j] = child->entries[j]; // Move entries from the child to the left sibling
                }
                leftSibling->count += 1 + child->count; // Update the count of entries in the left sibling
                // Shift entries in the parent to fill the gap
                for (int j = i - 1; j < root->count - 1; j++) {
                    root->entries[j] = root->entries[j + 1];
                    root->subtrees[j + 1] = root->subtrees[j + 2];
                }
                root->count--; // Decrease the count of entries in the parent
                delete child; // Delete the child
            }
        }
    }
    remove(target, root->subtrees[i]); // Recur on the appropriate subtree
}
