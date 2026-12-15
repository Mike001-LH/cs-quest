/*
B树（B-tree）是一种自平衡的树数据结构，广泛应用于数据库和文件系统中。它允许节点有多个子节点，并且每个节点可以存储多个键值，从而提高了搜索效率。
B树的主要特点包括：
1. 每个节点最多可以有 m 个子节点（m 是 B树的阶数），因此每个节点最多可以存储 m-1 个键值。
2. 每个节点至少有 t 个子节点（t 是 B树的最小度数），因此每个节点至少存储 t-1 个键值。
3. 所有叶子节点都在同一层，保证了树的平衡性。
4. B树支持高效的搜索、插入和删除操作，适用于大量数据的存储和管理。

这里是一个b-tree的ascii图示：

          [10, 20]
         /    |    \
       /      |      \
     [5]    [15]    [25, 30]
    /   \     |       /   \
  [3]  [7]  [12]   [22]  [27, 35]
比放说：- 根节点包含键值10和20，分为三个子树。
- 第一个子树包含键值5，分为两个子树，分别包含键值3和7。
- 第二个子树包含键值15，分为一个子树，包含键值12。
- 第三个子树包含键值25和30，分为两个子树，分别包含键值22和27、35。

具体而言，一个节点不是一个值，而是一排值：
[ 10 | 20 | 30 ]
它不是“一个点”，而是一个小数组。
如果这是内部节点，它有 4 个孩子：
          [  10  |  20  |  30  ]
         /       |      |       \
     (<10)   (10~20)  (20~30)   (>30)

那么，接下来遍历要怎么做呢？
假设你要找 25：
          [ 10 | 20 | 30 ]
         /     |    |     \
        [5]   [15]  [25]   [35]
步骤：
1，在当前节点里比较：
10 < 25
20 < 25
30 > 25
2，所以走 20 和 30 中间的 child
3，来到 [25]，找到目标值。
4，如果还没找到，继续比较，直到找到目标值或者到达叶子节点。


接下来是插入（Insert）
例子：一步一步插入
初始（t = 1）
(empty)
插入 10
[10]

插入 20
[10 | 20]

插入 30 （满了！要 split）
split 前（2t = 2 → 超了）
[10 | 20 | 30]
split 规则：
中间 key 上升
左右分开
split 后：
            [20]
           /    \
         [10]   [30]

再插入 25
25 > 20 → 走右边
插入到叶子
        [20]
       /    \
    [10]  [25 | 30]

所以说root split的要求是：当root满了（即有2t-1个key）时，才需要split。而t是B树的最小度数，决定了每个节点的最大键值数量（2t-1）。因此，只有当root节点达到这个最大键值数量时，才需要进行split操作来保持B树的平衡性。


接下来是删除（Delete）
删除的核心目标
删除后，任何非 root 节点都不能少于 t 个 keys
而keys是什么呢？就是节点里存储的键值。每个节点必须至少有 t-1 个键值，除非它是根节点。删除操作需要确保在删除一个键值后，任何非根节点都不会少于 t-1 个键值，以保持B树的平衡性和结构完整性。
删除的步骤：
情况 1：key 在叶子，删完不违规（最简单）
[10 | 20 | 30]
删 20 →
[10 | 30]

情况 2：key 在内部节点
        [20]
       /    \
   [10]    [30]
做法（和 BST 很像）：
用 前驱（左子树最大） 或
后继（右子树最小） 替换
        [30]              [10]
       /    \     或者    /    \
   [10]    [   ]      [   ]    [30]

情况 3：删完不够 t 个 keys（最重要）
方案 A：向兄弟借（rotation）
      [20]
     /    \
 [10]   [30 | 40]
如果左边要删 10 → 不够了
右兄弟有多余的 key → 借！
      [30]
     /    \
 [20]   [40]
方案 B：和兄弟合并（merge）
      [20]
     /    \
 [10]   [30]
如果删 10 → 不够了
右兄弟没有多余的 key → 合并！
      [20 | 30]
     /    \
 [   ]   [   ]
*/
#include <iostream>
using namespace std;

template<typename T>
class BTreeNode {
private:
    T* keys;              // 存储键值的数组，键值是节点存储的数据元素
    BTreeNode** children; // 子节点指针数组     //这里两个*表示children是一个指向指针的指针，或者说是一个存储指针的数组。每一个指针都指向一个BTreeNode对象，代表当前节点的子节点。
    int n;                // 当前键值数量       
    bool isLeaf;          // 是否为叶子节点
    int maxKeys;          // 最大键值数量 (m-1)，m是B树的阶数t的两倍 // 这里的maxKeys是根据B树的阶数t计算得来的，maxKeys = 2*t - 1。因为每个节点最多可以存储m-1个键值，而m是B树的阶数t的两倍，所以maxKeys = 2*t - 1。
public:
    BTreeNode(int degree, bool leaf) : n(0), isLeaf(leaf), maxKeys(2 * degree - 1) {
        keys = new T[maxKeys]; // 分配键值数组
        children = new BTreeNode*[maxKeys + 1]; // 分配子节点指针数组，子节点数量比键值数量多1
    }
    
    // 在未满的节点中插入
    void insertNonFull(T key){
        int i = n - 1; // 从最后一个键值开始
        if (isLeaf) {
            // 如果是叶子节点，直接插入
            while (i >= 0 && keys[i] > key) {
                keys[i + 1] = keys[i]; // 向右移动键值
                i--;
            }
            keys[i + 1] = key; // 插入新键值
            n++;
        } else {
            // 如果不是叶子节点，找到合适的子节点插入
            while (i >= 0 && keys[i] > key) {
                i--;
            }
            i++; // 移动到正确的子节点
            if (children[i]->n == maxKeys) { // 如果子节点满了，先分裂
                splitChild(i, children[i]);
                if (keys[i] < key) {
                    i++; // 分裂后可能需要调整索引
                }
            }
            children[i]->insertNonFull(key); // 递归插入到子节点
        }
    }
    
    // 分裂满节点
    void splitChild(int i, BTreeNode* child){
        BTreeNode* newChild = new BTreeNode(child->maxKeys / 2, child->isLeaf); // 创建新节点
        newChild->n = child->maxKeys / 2 - 1; // 新节点的键值数量
        for (int j = 0; j < newChild->n; j++) {
            newChild->keys[j] = child->keys[j + child->maxKeys / 2]; // 将后半部分键值移动到新节点
        }
        if (!child->isLeaf) {
            for (int j = 0; j <= newChild->n; j++) {
                newChild->children[j] = child->children[j + child->maxKeys / 2]; // 将后半部分子节点指针移动到新节点
            }
        }
        child->n = child->maxKeys / 2 - 1; // 更新原节点的键值数量
        for (int j = n; j >= i + 1; j--) {
            children[j + 1] = children[j]; // 向右移动子节点指针
        }
        children[i + 1] = newChild; // 插入新子节点
        for (int j = n - 1; j >= i; j--) {
            keys[j + 1] = keys[j]; // 向右移动键值
        }
        keys[i] = child->keys[child->maxKeys / 2 - 1]; // 将中间键值提升到父节点
        n++; // 更新父节点的键值数量
    }
    
    // 搜索
    BTreeNode* search(T key){
        int i = 0;
        while (i < n && key > keys[i]) {
            i++;
        }
        if (i < n && keys[i] == key) {
            return this; // 找到键值，返回当前节点
        }
        if (isLeaf) {
            return nullptr; // 到达叶子节点仍未找到，返回nullptr
        }
        return children[i]->search(key); // 递归搜索子节点
    }
};

template<typename T>
class Btree {
private:
    BTreeNode<T>* root; // 根节点
    int degree;         // 最小度数 t (每个节点最少t-1个键)
public:
    BTree(int t) : degree(t), root(nullptr) {}
    
    void insert(T key);
    bool search(T key);
    void remove(T key);
};