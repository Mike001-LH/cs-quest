// Interface and implementation for BST nodes and associated functionality.
// Your Name, Today's Date

#ifndef NODE_H
#define NODE_H
#include <iostream>
#include <algorithm>  // for std::max

template<typename T>
class node {
public:
	// ========== 构造函数 ==========

	// 完整构造函数：接收数据和左右子指针
	node(const T& d, node<T>* l, node<T>* r) : data_(d), left_(l), right_(r) {}

	// 简化构造函数：只接收数据，左右子自动为 nullptr
	node(const T& d = T()) : node(d, nullptr, nullptr) {}

	// ========== 访问器（Accessors） ==========

	// 读取数据
	T data() const { return data_; }

	// 读取左子树指针
	node<T>* left() const { return left_; }

	// 读取右子树指针
	node<T>* right() const { return right_; }

	// ========== 修改器（Mutators） ==========

	// 修改数据
	void set_data(const T& newdata) { data_ = newdata; }

	// 修改左子树
	void set_left(node<T>* newlink) { left_ = newlink; }

	// 修改右子树
	void set_right(node<T>* newlink) { right_ = newlink; }

private:
	T data_;
	node<T>* left_, * right_;
};

// ========== 函数 1: 输出函数 ==========
// 任务：实现中序遍历输出
// 中序遍历顺序：左子树 → 自己 → 右子树
// 对 BST 会按升序输出所有值
//
// 参数：
//   out - 输出流（cout）
//   root - 树的根节点指针
// 返回：输出流（支持链式调用）
//
// 示例：
//   node<int>* root = ... (某个树)
//   std::cout << root;  // 输出树中所有值
template<typename T>
std::ostream& operator <<(std::ostream& out, const node<T>* root) {
	// TODO: 实现中序遍历输出
	// 1. 基础情况：如果 root 是 nullptr，返回 out（什么都不做）
	// 2. 输出左子树
	// 3. 输出当前节点的数据（后面加空格）
	// 4. 输出右子树
	// 5. 返回 out
	if (root == nullptr) return out;
	out << root->left();
	out << root->data() << " ";
	out << root->right(); 
	return out;
	// 代码框架：
	// if (root==nullptr) return out;
	// ...
}

// ========== 函数 2: 计数函数 ==========
// 任务：计算树中有多少个节点
// 
// 参数：
//   root - 树的根节点指针
// 返回：节点总数
//
// 示例：
//   tree_size(root) 返回 7（如果树有 7 个节点）
//
// 递推公式：
//   如果树为空 → 0 个节点
//   如果树非空 → 左子树节点数 + 1 + 右子树节点数
template<typename T>
std::size_t tree_size(const node<T>* root) {
	// TODO: 实现计数
	// 1. 基础情况：如果 root 是 nullptr，返回 0
	// 2. 递推情况：返回 tree_size(左) + 1 + tree_size(右)
	if (root == nullptr) return 0;
	return tree_size(root->left()) + 1 + tree_size(root->right());
}

// ========== 函数 3: 搜索函数 ==========
// 任务：在 BST 中搜索某个值
//
// 参数：
//   val - 要搜索的值
//   root - 树的根节点指针
// 返回：true 如果找到，false 否则
//
// 示例：
//   bst_search(5, root) 返回 true/false
//
// 算法：利用 BST 性质
//   - 如果 val == root 的值 → 找到了
//   - 如果 val < root 的值 → 去左子树找
//   - 如果 val > root 的值 → 去右子树找
//   - 如果到达空节点 → 找不到
template<typename T>
bool bst_search(const T& val, const node<T>* root) {
	// TODO: 实现搜索
	// 1. 基础情况 1：如果 root 是 nullptr，返回 false
	// 2. 如果 val < root->data()，递归搜索左子树
	// 3. 如果 val > root->data()，递归搜索右子树
	// 4. 否则（val == root->data()），返回 true
	if (root == nullptr) return false;
	if (val == root->data()) return true;
	if (val < root->data()) return bst_search(val, root->left());
	else return bst_search(val, root->right());
}

// ========== 函数 4: 插入函数 ==========
// 任务：将一个值插入 BST 中
//
// 参数：
//   val - 要插入的值
//   root - 子树的根节点指针
// 返回：修改后的子树根节点指针（关键！）
//
// 示例：
//   root = bst_insert(5, root);  // 必须用返回值更新 root
//
// 算法：
//   - 如果 root 是 nullptr → 创建新节点，返回它
//   - 如果 val < root 的值 → 递归在左子树插入，重新连接左子树
//   - 如果 val > root 的值 → 递归在右子树插入，重新连接右子树
//   - 如果 val == root 的值 → 重复值，不插入，直接返回 root
template<typename T>
node<T>* bst_insert(const T& val, node<T>* root) {
	// TODO: 实现插入
	// 1. 基础情况：如果 root 是 nullptr
	//    返回 new node<T>(val)
	//
	// 2. 如果 val < root->data()
	//    a. 递归调用：rootOfModifiedLeftSubtree = bst_insert(val, root->left())
	//    b. 重新连接：root->set_left(rootOfModifiedLeftSubtree)
	//
	// 3. 如果 val > root->data()
	//    a. 递归调用并重新连接：root->set_right(bst_insert(val, root->right()))
	//
	// 4. 返回 root
	if (root == nullptr) return new node<T>(val);
	if (val < root->data()) {//如果val小于当前节点的值，则递归插入到左子树
		node<T>* leftSubtree = bst_insert(val, root->left());//创建一个指针，指向插入后的左子树根节点，因为二分查找树的原理是把所有值插入到根节点
		root->set_left(leftSubtree);//将插入后的左子树根节点连接到当前节点的左子树
	}
	else if (val > root->data()) {
		root->set_right(bst_insert(val, root->right()));//如果val大于当前节点的值，则递归插入到右子树，并重新连接右子树
	}
	return root;//返回当前节点的地址，即子树的根节点，目的是为了更新父节点的子树指针
}

// ========== 函数 5: 找最小值（NEW - 你需要实现） ==========
// 任务：找到 BST 中的最小值
//
// 参数：
//   root - 树的根节点指针
// 返回：最小值
//
// 示例：
//   bst_min(root) 返回树中最小的值
//
// 提示：最小值在哪里？
//   在 BST 中，左子树的所有值都小于根
//   所以最小值肯定在最左边！
//   一直往左走，直到没有左子树，那个节点就是最小值
template<typename T>
T bst_min(const node<T>* root) {
	// TODO: 实现找最小值
	// 1. 如果 root->left() 是 nullptr
	//    → root 就是最小值，返回 root->data()
	// 2. 否则
	//    → 递归在左子树中找最小值
	//       return bst_min(root->left());
	if (root->left() == nullptr) {
		return root->data();
	}
	else {
		return bst_min(root->left());
	}
}

// ========== 函数 6: 找最大值（NEW - 你需要实现） ==========
// 任务：找到 BST 中的最大值
//
// 参数：
//   root - 树的根节点指针
// 返回：最大值
//
// 示例：
//   bst_max(root) 返回树中最大的值
//
// 提示：最大值在哪里？
//   在 BST 中，右子树的所有值都大于根
//   所以最大值肯定在最右边！
template<typename T>
T bst_max(const node<T>* root) {
	// TODO: 实现找最大值
	// 1. 如果 root->right() 是 nullptr
	//    → root 就是最大值，返回 root->data()
	// 2. 否则
	//    → 递归在右子树中找最大值
	if (root->right() == nullptr) {
		return root->data();
	}
	else {
		return bst_max(root->right());
	}
}

// ========== 函数 7: 计算高度（NEW - 你需要实现） ==========
// 任务：计算树的高度
//
// 定义：
//   空树的高度：-1
//   单个节点的高度：0
//   一般树的高度：max(左子树高度, 右子树高度) + 1
//
// 参数：
//   root - 树的根节点指针
// 返回：树的高度
//
// 示例：
//   tree_height(root) 返回树的高度
template<typename T>
int tree_height(const node<T>* root) {
	// TODO: 实现计算高度
	// 1. 基础情况：如果 root 是 nullptr，返回 -1
	// 2. 递推情况：
	//    a. 计算左子树高度：leftH = tree_height(root->left())
	//    b. 计算右子树高度：rightH = tree_height(root->right())
	//    c. 返回 max(leftH, rightH) + 1
	//    d. 提示：使用 std::max(a, b)
	if (root == nullptr) return -1;
	int leftH = tree_height(root->left());
	int rightH = tree_height(root->right());
	return std::max(leftH, rightH) + 1;
}

#endif // NODE_H