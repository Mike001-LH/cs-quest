#include <iostream>
using namespace std;

const int MINIMUM = 1;

// ==================== B-Tree Node ====================
template <typename T>
struct BTreeNode {
    int count;
    T entries[2 * MINIMUM];
    BTreeNode* subtrees[2 * MINIMUM + 1];

    BTreeNode() : count(0) {
        for (int i = 0; i < 2 * MINIMUM + 1; i++) {
            subtrees[i] = nullptr;
        }
    }

    bool isLeaf() const {
        return subtrees[0] == nullptr;
    }
};

// ==================== SEARCH ====================
template <typename T>
bool search(const T& target, const BTreeNode<T>* root) {
    if (root == nullptr) {
        return false;
    }
    
    int i = 0;
    while (i < root->count && target > root->entries[i]) {
        i++;
    }
    
    if (i < root->count && target == root->entries[i]) {
        return true;
    }
    
    if (root->isLeaf()) {
        return false;
    }
    
    return search(target, root->subtrees[i]);
}

// ==================== INSERT ====================

// 分裂满节点
template <typename T>
void splitChild(BTreeNode<T>* parent, int childIndex) {
    BTreeNode<T>* fullChild = parent->subtrees[childIndex];
    BTreeNode<T>* newChild = new BTreeNode<T>();
    
    newChild->count = MINIMUM;
    
    // 复制右半部分条目
    for (int i = 0; i < MINIMUM; i++) {
        newChild->entries[i] = fullChild->entries[i + MINIMUM + 1];
    }
    
    // 如果不是叶子，复制子树指针
    if (!fullChild->isLeaf()) {
        for (int i = 0; i <= MINIMUM; i++) {
            newChild->subtrees[i] = fullChild->subtrees[i + MINIMUM + 1];
        }
    }
    
    fullChild->count = MINIMUM;
    
    // 在父节点中腾出空间
    for (int i = parent->count; i > childIndex; i--) {
        parent->subtrees[i + 1] = parent->subtrees[i];
    }
    parent->subtrees[childIndex + 1] = newChild;
    
    for (int i = parent->count - 1; i >= childIndex; i--) {
        parent->entries[i + 1] = parent->entries[i];
    }
    
    // 提升中间值
    parent->entries[childIndex] = fullChild->entries[MINIMUM];
    parent->count++;
}

// 在非满节点中插入
template <typename T>
void insertNonFull(BTreeNode<T>* node, const T& newEntry) {
    int i = node->count - 1;
    
    if (node->isLeaf()) {
        // 找位置并移动
        while (i >= 0 && newEntry < node->entries[i]) {
            node->entries[i + 1] = node->entries[i];
            i--;
        }
        node->entries[i + 1] = newEntry;
        node->count++;
    } else {
        // 找到正确的子树
        while (i >= 0 && newEntry < node->entries[i]) {
            i--;
        }
        i++;
        
        // 如果子节点满了，先分裂
        if (node->subtrees[i]->count == 2 * MINIMUM) {
            splitChild(node, i);
            if (newEntry > node->entries[i]) {
                i++;
            }
        }
        insertNonFull(node->subtrees[i], newEntry);
    }
}

// 主插入函数
template <typename T>
void insert(const T& newEntry, BTreeNode<T>*& root) {
    if (root == nullptr) {
        root = new BTreeNode<T>();
        root->entries[0] = newEntry;
        root->count = 1;
        return;
    }
    
    if (root->count == 2 * MINIMUM) {
        BTreeNode<T>* newRoot = new BTreeNode<T>();
        newRoot->subtrees[0] = root;
        splitChild(newRoot, 0);
        insertNonFull(newRoot, newEntry);
        root = newRoot;
    } else {
        insertNonFull(root, newEntry);
    }
}

// ==================== DELETE ====================

// 从叶子节点删除
template <typename T>
void removeFromLeaf(BTreeNode<T>* node, int index) {
    for (int i = index; i < node->count - 1; i++) {
        node->entries[i] = node->entries[i + 1];
    }
    node->count--;
}

// 获取前驱
template <typename T>
T getPredecessor(BTreeNode<T>* node) {
    while (!node->isLeaf()) {
        node = node->subtrees[node->count];
    }
    return node->entries[node->count - 1];
}

// 获取后继
template <typename T>
T getSuccessor(BTreeNode<T>* node) {
    while (!node->isLeaf()) {
        node = node->subtrees[0];
    }
    return node->entries[0];
}

// 从左兄弟借
template <typename T>
void borrowFromLeft(BTreeNode<T>* parent, int childIndex) {
    BTreeNode<T>* child = parent->subtrees[childIndex];
    BTreeNode<T>* leftSibling = parent->subtrees[childIndex - 1];
    
    // 移动子节点的条目
    for (int i = child->count; i > 0; i--) {
        child->entries[i] = child->entries[i - 1];
    }
    
    if (!child->isLeaf()) {
        for (int i = child->count + 1; i > 0; i--) {
            child->subtrees[i] = child->subtrees[i - 1];
        }
    }
    
    // 从父节点拉下
    child->entries[0] = parent->entries[childIndex - 1];
    
    // 从左兄弟推上
    parent->entries[childIndex - 1] = leftSibling->entries[leftSibling->count - 1];
    
    if (!child->isLeaf()) {
        child->subtrees[0] = leftSibling->subtrees[leftSibling->count];
    }
    
    child->count++;
    leftSibling->count--;
}

// 从右兄弟借
template <typename T>
void borrowFromRight(BTreeNode<T>* parent, int childIndex) {
    BTreeNode<T>* child = parent->subtrees[childIndex];
    BTreeNode<T>* rightSibling = parent->subtrees[childIndex + 1];
    
    // 从父节点拉下
    child->entries[child->count] = parent->entries[childIndex];
    
    if (!child->isLeaf()) {
        child->subtrees[child->count + 1] = rightSibling->subtrees[0];
    }
    
    // 从右兄弟推上
    parent->entries[childIndex] = rightSibling->entries[0];
    
    // 移动右兄弟的条目
    for (int i = 0; i < rightSibling->count - 1; i++) {
        rightSibling->entries[i] = rightSibling->entries[i + 1];
    }
    
    if (!rightSibling->isLeaf()) {
        for (int i = 0; i < rightSibling->count; i++) {
            rightSibling->subtrees[i] = rightSibling->subtrees[i + 1];
        }
    }
    
    child->count++;
    rightSibling->count--;
}

// 合并
template <typename T>
void merge(BTreeNode<T>* parent, int childIndex) {
    BTreeNode<T>* child = parent->subtrees[childIndex];
    BTreeNode<T>* rightSibling = parent->subtrees[childIndex + 1];
    
    // 从父节点拉下
    child->entries[child->count] = parent->entries[childIndex];
    
    // 复制右兄弟的条目
    for (int i = 0; i < rightSibling->count; i++) {
        child->entries[child->count + 1 + i] = rightSibling->entries[i];
    }
    
    if (!child->isLeaf()) {
        for (int i = 0; i <= rightSibling->count; i++) {
            child->subtrees[child->count + 1 + i] = rightSibling->subtrees[i];
        }
    }
    
    child->count += rightSibling->count + 1;
    
    // 移动父节点的条目
    for (int i = childIndex; i < parent->count - 1; i++) {
        parent->entries[i] = parent->entries[i + 1];
        parent->subtrees[i + 1] = parent->subtrees[i + 2];
    }
    
    parent->count--;
    delete rightSibling;
}

// 填充
template <typename T>
void fill(BTreeNode<T>* parent, int childIndex) {
    if (childIndex > 0 && parent->subtrees[childIndex - 1]->count > MINIMUM) {
        borrowFromLeft(parent, childIndex);
    } else if (childIndex < parent->count && parent->subtrees[childIndex + 1]->count > MINIMUM) {
        borrowFromRight(parent, childIndex);
    } else {
        if (childIndex < parent->count) {
            merge(parent, childIndex);
        } else {
            merge(parent, childIndex - 1);
        }
    }
}

// 辅助删除函数
template <typename T>
void removeHelper(const T& target, BTreeNode<T>* node) {
    int i = 0;
    while (i < node->count && target > node->entries[i]) {
        i++;
    }
    
    // 情况1：目标在当前节点
    if (i < node->count && target == node->entries[i]) {
        if (node->isLeaf()) {
            removeFromLeaf(node, i);
        } else {
            if (node->subtrees[i]->count > MINIMUM) {
                T predecessor = getPredecessor(node->subtrees[i]);
                node->entries[i] = predecessor;
                removeHelper(predecessor, node->subtrees[i]);
            } else if (node->subtrees[i + 1]->count > MINIMUM) {
                T successor = getSuccessor(node->subtrees[i + 1]);
                node->entries[i] = successor;
                removeHelper(successor, node->subtrees[i + 1]);
            } else {
                merge(node, i);
                removeHelper(target, node->subtrees[i]);
            }
        }
    }
    // 情况2：目标不在当前节点
    else {
        if (node->isLeaf()) {
            return;
        }
        
        bool isInLastChild = (i == node->count);
        
        if (node->subtrees[i]->count == MINIMUM) {
            fill(node, i);
        }
        
        if (isInLastChild && i > node->count) {
            removeHelper(target, node->subtrees[i - 1]);
        } else {
            removeHelper(target, node->subtrees[i]);
        }
    }
}

// 主删除函数
template <typename T>
void remove(const T& target, BTreeNode<T>*& root) {
    if (root == nullptr) {
        return;
    }
    
    removeHelper(target, root);
    
    // 如果根为空，更新根
    if (root->count == 0) {
        BTreeNode<T>* temp = root;
        if (!root->isLeaf()) {
            root = root->subtrees[0];
        } else {
            root = nullptr;
        }
        delete temp;
    }
}

// ==================== 测试代码 ====================
int main() {
    BTreeNode<int>* root = nullptr;
    
    cout << "=== 插入测试 ===" << endl;
    int values[] = {10, 20, 5, 6, 12, 30, 7, 17};
    for (int val : values) {
        insert(val, root);
        cout << "插入 " << val << endl;
    }
    
    cout << "\n=== 搜索测试 ===" << endl;
    int searchVals[] = {6, 15, 30};
    for (int val : searchVals) {
        cout << "搜索 " << val << ": " 
             << (search(val, root) ? "找到" : "未找到") << endl;
    }
    
    cout << "\n=== 删除测试 ===" << endl;
    int deleteVals[] = {6, 12, 10};
    for (int val : deleteVals) {
        remove(val, root);
        cout << "删除 " << val << endl;
        cout << "验证 " << val << " 是否还存在: " 
             << (search(val, root) ? "是" : "否") << endl;
    }
    
    return 0;
}
