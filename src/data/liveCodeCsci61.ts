import type { LiveCodeWalkthrough } from './liveCodeTypes';

export const LIVE_CODE_61: Record<string, LiveCodeWalkthrough> = {
  '61-u1': {
    unitId: '61-u1',
    fileName: 'postfix_and_queue.cpp',
    language: 'cpp',
    titleZh: '从空白文件写起：栈求逆波兰表达式 + 循环数组队列',
    titleEn: 'From Blank File: Postfix Stack Evaluator & Circular Array Queue',
    goalZh: '把刚才讲义里的伪代码一步步翻译成真实 C++：先用 <stack> 实现不会减反的逆波兰求值，再用取模 % 写出零“假溢出”的循环队列！',
    goalEn: 'Translate our pseudocode step-by-step into C++: evaluate Postfix expressions with correct right/left pop order, then build an O(1) Circular Queue using modulo wrap!',
    pseudocodeRecap: `EVAL_POSTFIX(tokens):
  FOR token in tokens:
    if number -> push(number)
    else -> right = pop(), left = pop(), push(left op right)
CIRCULAR_QUEUE:
  enqueue(x): arr[rear] = x; rear = (rear + 1) % CAP; size++
  dequeue():  val = arr[front]; front = (front + 1) % CAP; size--`,
    steps: [
      {
        stepTitleZh: '第 1 步：引入容器并搭出 evalPostfix() 函数骨架',
        stepTitleEn: 'Step 1: Import Headers & Scaffold evalPostfix()',
        explainZh: '先写函数签名：接收一串字符串 token（例如 {"10", "3", "-", "2", "*"}），创建一个空的 std::stack<int> 准备接住数字。',
        explainEn: 'Declare `evalPostfix` taking a list of string tokens and create an empty `std::stack<int>` to hold operands.',
        code: `#include <iostream>
#include <stack>
#include <string>
#include <vector>

int evalPostfix(const std::vector<std::string>& tokens) {
  std::stack<int> st;
  // Loop over tokens next...
  return 0;
}`,
        tokenNotes: [
          {
            token: 'std::stack<int> st;',
            zh: 'STL 栈容器，只开放 push / pop / top / empty，天然强制 LIFO 后进先出。',
            en: 'STL stack adapter exposing push, pop, top, and empty with strict LIFO order.',
          },
        ],
      },
      {
        stepTitleZh: '第 2 步：填满求值核心逻辑（牢记先弹 right 再弹 left！）',
        stepTitleEn: 'Step 2: Fill Evaluation Loop (Pop right First, Then left!)',
        explainZh: '遇到运算符号就弹两次栈：注意先出来的永远是右操作数 right，后出来的才是左操作数 left！否则 "10 3 -" 会算成 3 - 10 = -7！',
        explainEn: 'On an operator, pop twice: remember `st.pop()` returns void so read `st.top()` first! The first popped value is ALWAYS the right operand.',
        code: `#include <iostream>
#include <stack>
#include <string>
#include <vector>

int evalPostfix(const std::vector<std::string>& tokens) {
  std::stack<int> st;
  for (const std::string& tok : tokens) {
    if (tok == "+" || tok == "-" || tok == "*" || tok == "/") {
      int right = st.top(); st.pop();
      int left  = st.top(); st.pop();
      if (tok == "+") st.push(left + right);
      else if (tok == "-") st.push(left - right);
      else if (tok == "*") st.push(left * right);
      else st.push(left / right);
    } else {
      st.push(std::stoi(tok));  // string -> int
    }
  }
  return st.top();
}`,
        tokenNotes: [
          {
            token: 'int right = st.top(); st.pop();',
            zh: 'C++ STL 的 pop() 不返回值（返回 void），必须分两步先 top() 读取再 pop() 弹出！',
            en: 'In C++ STL, pop() returns void — always capture top() BEFORE calling pop().',
          },
          {
            token: 'std::stoi(tok)',
            zh: 'string to int：把文字 "10" 转成可以做加减法的整数 10。',
            en: 'Converts numeric string "10" into integer 10.',
          },
        ],
        trapZh: '如果把 left 和 right 弹出顺序写反，减法和除法结果会完全出错！',
        trapEn: 'Swapping the pop order of right and left silently breaks subtraction and division!',
      },
      {
        stepTitleZh: '第 3 步：手写 O(1) 循环数组队列 + main() 实测跑通',
        stepTitleEn: 'Step 3: Build O(1) CircularQueue with Modulo Wrap & Run main()',
        explainZh: '用固定 4 格数组模拟队列：关键就在 `(rear_ + 1) % CAP` 让下标走到 3 之后自动绕回 0，再加一个 size_ 计数器彻底消除队空/队满歧义！',
        explainEn: 'Wrap array indices using `(rear_ + 1) % CAP` and track `size_` so empty (`size_ == 0`) and full (`size_ == CAP`) are unambiguous in O(1)!',
        code: `#include <iostream>
#include <stack>
#include <string>
#include <vector>

int evalPostfix(const std::vector<std::string>& tokens) {
  std::stack<int> st;
  for (const std::string& tok : tokens) {
    if (tok == "+" || tok == "-" || tok == "*" || tok == "/") {
      int right = st.top(); st.pop();
      int left  = st.top(); st.pop();
      if (tok == "+") st.push(left + right);
      else if (tok == "-") st.push(left - right);
      else if (tok == "*") st.push(left * right);
      else st.push(left / right);
    } else {
      st.push(std::stoi(tok));
    }
  }
  return st.top();
}

class CircularQueue {
  static const int CAP = 4;
  int arr_[CAP];
  int front_ = 0, rear_ = 0, size_ = 0;
public:
  bool enqueue(int x) {
    if (size_ == CAP) return false;
    arr_[rear_] = x;
    rear_ = (rear_ + 1) % CAP;
    ++size_;
    return true;
  }
  int dequeue() {
    int val = arr_[front_];
    front_ = (front_ + 1) % CAP;
    --size_;
    return val;
  }
};

int main() {
  std::vector<std::string> expr = {"10", "3", "-", "2", "*"};
  std::cout << "(10 - 3) * 2 = " << evalPostfix(expr) << "\\n";

  CircularQueue q;
  q.enqueue(1); q.enqueue(2); q.enqueue(3);
  std::cout << "Dequeued: " << q.dequeue() << "\\n";
  q.enqueue(4); q.enqueue(5); // wraps rear_ around to index 0!
  std::cout << "Next out: " << q.dequeue() << "\\n";
  return 0;
}`,
        tokenNotes: [
          {
            token: '(rear_ + 1) % CAP',
            zh: '环形回绕公式：当 rear_ == 3 且 CAP == 4 时，(3 + 1) % 4 == 0，完美回到数组开头！',
            en: 'Modulo wrap: when rear_ hits 3 (with CAP = 4), (3 + 1) % 4 wraps seamlessly back to 0!',
          },
        ],
        terminalOutput: `$ g++ -std=c++11 -Wall postfix_and_queue.cpp -o postfix_and_queue
$ ./postfix_and_queue
(10 - 3) * 2 = 14
Dequeued: 1
Next out: 2`,
      },
    ],
  },

  '61-u2': {
    unitId: '61-u2',
    fileName: 'bst_core.cpp',
    language: 'cpp',
    titleZh: '从空白文件写起：BST 递归插入、有序中序遍历与双孩子删除',
    titleEn: 'From Blank File: BST Recursive Insert, In-Order Print & 2-Child Delete',
    goalZh: '亲手把二叉树“左小右大”法则写成递归代码，重点拆解全章最难的 Case 3（删除有两个孩子的节点：找右子树最小值替换）！',
    goalEn: 'Write a clean Binary Search Tree from scratch: recursive insert, sorted in-order traversal, and the famous 3-case delete with In-Order Successor replacement!',
    pseudocodeRecap: `INSERT(root, key):
  if root == null -> return new Node(key)
  if key < root.val -> root.left  = INSERT(root.left, key)
  else              -> root.right = INSERT(root.right, key)
DELETE(root, key):
  Case 0/1 child -> return the surviving child (or null)
  Case 2 children -> find MIN in right subtree, copy its value, delete it from right!`,
    steps: [
      {
        stepTitleZh: '第 1 步：定义树节点 + 5 行递归 insert()',
        stepTitleEn: 'Step 1: Define TreeNode & 5-Line Recursive insert()',
        explainZh: '树节点和单链表很像，只是从 1 根 next 变成了 left 和 right 两根指针。递归插入非常优美：走到空指针就 new 出新叶子，并把新地址接回父节点！',
        explainEn: 'A BST node simply holds `val`, `left`, and `right`. Recursive `insert` walks left/right until hitting `nullptr`, creates the leaf, and returns it upward to attach!',
        code: `#include <iostream>

struct TreeNode {
  int val;
  TreeNode* left;
  TreeNode* right;
  TreeNode(int v) : val(v), left(nullptr), right(nullptr) {}
};

TreeNode* insert(TreeNode* root, int key) {
  if (!root) return new TreeNode(key);
  if (key < root->val) root->left  = insert(root->left, key);
  else if (key > root->val) root->right = insert(root->right, key);
  return root;
}`,
        tokenNotes: [
          {
            token: 'root->left = insert(root->left, key);',
            zh: '递归返回值接回左指针：这样既能自动挂上新叶子，又不需要复杂的双指针！',
            en: 'Re-attaching the returned pointer automatically links new leaves without parent pointers!',
          },
        ],
      },
      {
        stepTitleZh: '第 2 步：写中序遍历（自动升序）与找右子树最小值助手',
        stepTitleEn: 'Step 2: Add Sorted In-Order Traversal & findMin Helper',
        explainZh: '中序遍历（左 → 根 → 右）对任意 BST 都会天然吐出从小到大的升序序列！同时准备 findMin()：一路向左走到底，为删除双孩子节点做准备。',
        explainEn: 'In-order traversal (Left -> Root -> Right) prints any BST in sorted ascending order. We also write `findMin` (walk left until null) for 2-child deletion.',
        code: `#include <iostream>

struct TreeNode {
  int val;
  TreeNode* left;
  TreeNode* right;
  TreeNode(int v) : val(v), left(nullptr), right(nullptr) {}
};

TreeNode* insert(TreeNode* root, int key) {
  if (!root) return new TreeNode(key);
  if (key < root->val) root->left  = insert(root->left, key);
  else if (key > root->val) root->right = insert(root->right, key);
  return root;
}

void inorder(const TreeNode* root) {
  if (!root) return;
  inorder(root->left);
  std::cout << root->val << " ";
  inorder(root->right);
}

TreeNode* findMin(TreeNode* node) {
  while (node && node->left) node = node->left;
  return node;
}`,
        tokenNotes: [
          {
            token: 'while (node && node->left) node = node->left;',
            zh: '在 BST 里，最小值永远藏在最左下角，一路往左走到没路为止！',
            en: 'The smallest key in any BST subtree always sits at the leftmost node.',
          },
        ],
      },
      {
        stepTitleZh: '第 3 步：攻克 BST 三态删除 remove() + main() 验证',
        stepTitleEn: 'Step 3: Master 3-Case BST Deletion & Verify Sorted Output',
        explainZh: '找到待删节点后分 3 种情况：① 无左孩 → 让右孩顶上；② 无右孩 → 让左孩顶上；③ 左右孩都有 → 找右子树最小接班人（In-Order Successor）把值抄过来，再递归删掉接班人！',
        explainEn: 'Three deletion cases: (1) no left child -> return right; (2) no right child -> return left; (3) two children -> copy `findMin(root->right)->val` and delete that successor!',
        code: `#include <iostream>

struct TreeNode {
  int val;
  TreeNode* left;
  TreeNode* right;
  TreeNode(int v) : val(v), left(nullptr), right(nullptr) {}
};

TreeNode* insert(TreeNode* root, int key) {
  if (!root) return new TreeNode(key);
  if (key < root->val) root->left  = insert(root->left, key);
  else if (key > root->val) root->right = insert(root->right, key);
  return root;
}

void inorder(const TreeNode* root) {
  if (!root) return;
  inorder(root->left);
  std::cout << root->val << " ";
  inorder(root->right);
}

TreeNode* findMin(TreeNode* node) {
  while (node && node->left) node = node->left;
  return node;
}

TreeNode* remove(TreeNode* root, int key) {
  if (!root) return nullptr;
  if (key < root->val) {
    root->left = remove(root->left, key);
  } else if (key > root->val) {
    root->right = remove(root->right, key);
  } else {
    // Found! Handle 0 or 1 child
    if (!root->left)  { TreeNode* r = root->right; delete root; return r; }
    if (!root->right) { TreeNode* l = root->left;  delete root; return l; }
    // Case 3: Two children -> replace with In-Order Successor
    TreeNode* succ = findMin(root->right);
    root->val = succ->val;
    root->right = remove(root->right, succ->val);
  }
  return root;
}

int main() {
  TreeNode* root = nullptr;
  for (int x : {50, 30, 70, 20, 40, 60, 80}) root = insert(root, x);

  std::cout << "Before delete 50: "; inorder(root); std::cout << "\\n";
  root = remove(root, 50); // 60 replaces 50!
  std::cout << "After  delete 50: "; inorder(root); std::cout << "\\n";
  return 0;
}`,
        tokenNotes: [
          {
            token: 'TreeNode* succ = findMin(root->right);',
            zh: '中序后继（右子树最小值）一定大于整棵左子树且小于其余右子树，顶替后完美维持 BST 铁律！',
            en: 'The in-order successor is strictly greater than the entire left subtree and smaller than the rest of the right subtree.',
          },
        ],
        terminalOutput: `$ g++ -std=c++11 -Wall bst_core.cpp -o bst_core
$ ./bst_core
Before delete 50: 20 30 40 50 60 70 80 
After  delete 50: 20 30 40 60 70 80 `,
      },
    ],
  },

  '61-u3': {
    unitId: '61-u3',
    fileName: 'heap_platforms.cpp',
    language: 'cpp',
    titleZh: '从空白文件写起：数组堆 siftDown + 火车站台贪心调度',
    titleEn: 'From Blank File: Array Heap siftDown + Minimum Train Platforms',
    goalZh: '先用 0-indexed 数组公式手写 Max-Heap 的 O(n) 建堆，再用双指针/最小堆思维写出经典“最少火车站台数”算法！',
    goalEn: 'Code Bottom-Up O(n) Heapify using 0-based index math (`2i+1`, `2i+2`), then solve the classic Minimum Train Platforms scheduling problem!',
    pseudocodeRecap: `SIFTDOWN(arr, n, i):
  pick largest among i, left=2i+1, right=2i+2
  if largest != i -> swap and continue sifting down
MIN_PLATFORMS(arrivals, departures):
  SORT arrivals & departures separately
  if next arrival <= next departure -> need +1 platform
  else -> a train left, free -1 platform; track MAX`,
    steps: [
      {
        stepTitleZh: '第 1 步：用 0-indexed 公式手写 siftDown() 与 O(n) 建堆',
        stepTitleEn: 'Step 1: Implement siftDown() & O(n) Bottom-Up buildMaxHeap()',
        explainZh: '完全二叉树根本不需要 left/right 指针！直接用数组下标 `2*i+1` 和 `2*i+2` 找左右孩子，从最后一个非叶子节点 `n/2 - 1` 倒着往下沉，总耗时只需 O(n)！',
        explainEn: 'Complete binary trees live flat inside a vector: children of `i` are `2*i+1` and `2*i+2`. Sifting down from `n/2 - 1` down to `0` builds a heap in linear O(n) time!',
        code: `#include <iostream>
#include <vector>
#include <algorithm>

void siftDown(std::vector<int>& h, int n, int i) {
  while (true) {
    int largest = i;
    int left = 2 * i + 1, right = 2 * i + 2;
    if (left < n && h[left] > h[largest]) largest = left;
    if (right < n && h[right] > h[largest]) largest = right;
    if (largest == i) break;
    std::swap(h[i], h[largest]);
    i = largest;
  }
}

void buildMaxHeap(std::vector<int>& h) {
  int n = static_cast<int>(h.size());
  for (int i = n / 2 - 1; i >= 0; --i) {
    siftDown(h, n, i);
  }
}`,
        tokenNotes: [
          {
            token: 'for (int i = n / 2 - 1; i >= 0; --i)',
            zh: '数组后半段全是叶子节点（天然合法堆），从最后一个内部父节点开始倒着下沉即可！',
            en: 'Indices n/2..n-1 are already valid 1-node leaf heaps; start at the last parent `n/2 - 1`.',
          },
        ],
      },
      {
        stepTitleZh: '第 2 步：写出经典「最少火车站台」贪心算法并运行验证',
        stepTitleEn: 'Step 2: Code Minimum Train Platforms Greedy Algorithm & Run',
        explainZh: '核心顿悟：我们只关心“当前车站里同时停着几辆车”！把到站时间和发车时间分别排序，像时间轴扫描线一样：来一辆车 +1，走一辆车 -1，记录历史最高峰！',
        explainEn: 'Key insight: sort arrivals and departures independently, then sweep time with two pointers — +1 on arrival (even on ties `<=`!), -1 on departure, recording the peak!',
        code: `#include <iostream>
#include <vector>
#include <algorithm>

void siftDown(std::vector<int>& h, int n, int i) {
  while (true) {
    int largest = i, left = 2 * i + 1, right = 2 * i + 2;
    if (left < n && h[left] > h[largest]) largest = left;
    if (right < n && h[right] > h[largest]) largest = right;
    if (largest == i) break;
    std::swap(h[i], h[largest]);
    i = largest;
  }
}

void buildMaxHeap(std::vector<int>& h) {
  int n = static_cast<int>(h.size());
  for (int i = n / 2 - 1; i >= 0; --i) siftDown(h, n, i);
}

int minPlatforms(std::vector<int> arr, std::vector<int> dep) {
  std::sort(arr.begin(), arr.end());
  std::sort(dep.begin(), dep.end());
  int i = 0, j = 0, active = 0, maxNeed = 0;
  int n = static_cast<int>(arr.size());
  while (i < n && j < n) {
    if (arr[i] <= dep[j]) { // Tie means overlap -> need another platform!
      ++active;
      maxNeed = std::max(maxNeed, active);
      ++i;
    } else {
      --active;
      ++j;
    }
  }
  return maxNeed;
}

int main() {
  std::vector<int> nums = {3, 1, 9, 4, 7};
  buildMaxHeap(nums);
  std::cout << "Max-Heap root: " << nums[0] << "\\n";

  std::vector<int> arr = {900, 940, 950, 1100, 1500, 1800};
  std::vector<int> dep = {910, 1200, 1120, 1130, 1900, 2000};
  std::cout << "Minimum platforms needed: " << minPlatforms(arr, dep) << "\\n";
  return 0;
}`,
        tokenNotes: [
          {
            token: 'arr[i] <= dep[j]',
            zh: '特别注意是 `<=` 而不是 `<`：如果 A 车 11:00 刚发车、B 车恰好 11:00 进站，同一瞬间仍需要 2 个站台！',
            en: 'Use `<=` (not `<`): if one train arrives at the exact minute another departs, two platforms are needed.',
          },
        ],
        terminalOutput: `$ g++ -std=c++11 -Wall heap_platforms.cpp -o heap_platforms
$ ./heap_platforms
Max-Heap root: 9
Minimum platforms needed: 3`,
      },
    ],
  },

  '61-u4': {
    unitId: '61-u4',
    fileName: 'btree_split_map.cpp',
    language: 'cpp',
    titleZh: '从空白文件写起：Order-3 B-Tree 节点满载拆裂 + STL map',
    titleEn: 'From Blank File: Order-3 B-Tree Split (Rule 6) & STL map/multimap',
    goalZh: '把抽象的 B-Tree Rule 6 拆裂写成一目了然的 C++ 节点结构：当叶子塞入第 3 个 key 超载时，把中间值上推给父亲、左右拆成两个合法节点！',
    goalEn: 'Demystify B-Tree Rule 6 splitting in clean C++: when an Order-3 node temporarily overflows to 3 keys, promote the middle key upward and split left/right!',
    pseudocodeRecap: `ORDER-3 B-TREE NODE:
  Normal capacity: 1 or 2 keys (2 or 3 children)
  OVERFLOW (3 keys sorted [a, mid, b]):
    Promote 'mid' up to parent
    Left child keeps [a], Right child keeps [b]
STL MAP vs MULTIMAP:
  map: unique keys (supports m[k] = v)
  multimap: duplicate keys allowed (use insert + equal_range)`,
    steps: [
      {
        stepTitleZh: '第 1 步：定义 Order-3 B-Tree 节点与有序插入',
        stepTitleEn: 'Step 1: Define Order-3 BNode & Sorted Key Insertion',
        explainZh: '一个 Order-3 B-Tree 节点最多合法存放 2 个 key；我们用 std::vector<int> 存 keys，这样临时塞进第 3 个数排序后就能清晰看出谁是中间值！',
        explainEn: 'An Order-3 B-Tree node legally holds 1–2 keys. Storing keys in a sorted vector makes the temporary 3-key overflow super transparent!',
        code: `#include <iostream>
#include <vector>
#include <algorithm>
#include <map>
#include <string>

struct BNode {
  std::vector<int> keys;
  std::vector<BNode*> kids;
  bool isLeaf() const { return kids.empty(); }
};

void insertSorted(std::vector<int>& keys, int val) {
  keys.push_back(val);
  std::sort(keys.begin(), keys.end());
}`,
        tokenNotes: [
          {
            token: 'keys.size() == 3',
            zh: 'Order-3 节点的拆裂触发信号（Rule 6）：一旦 keys 达到 3 个，必须立刻分裂！',
            en: 'Overflow trigger for an Order-3 node (max 2 keys): 3 keys means split immediately!',
          },
        ],
      },
      {
        stepTitleZh: '第 2 步：实现叶子满载触发中间值上推拆裂 + STL map 对比',
        stepTitleEn: 'Step 2: Code Middle-Key Promotion Split & STL map/multimap Demo',
        explainZh: '看 splitRoot() 的 6 行代码：当根节点集齐 [10, 20, 30]，把 20 提升为新根，10 和 30 分别落入左右孩子——整棵树所有叶子依然精准处于同一层！',
        explainEn: 'Watch `splitRoot()`: when keys reach `[10, 20, 30]`, 20 rises to become the new root while `[10]` and `[30]` become balanced sibling leaves at the exact same depth!',
        code: `#include <iostream>
#include <vector>
#include <algorithm>
#include <map>
#include <string>

struct BNode {
  std::vector<int> keys;
  std::vector<BNode*> kids;
};

void insertSorted(std::vector<int>& keys, int val) {
  keys.push_back(val);
  std::sort(keys.begin(), keys.end());
}

BNode* splitOverflowRoot(BNode* oldRoot) {
  // oldRoot->keys has 3 sorted elements: [leftKey, midKey, rightKey]
  int midKey = oldRoot->keys[1];
  BNode* leftChild  = new BNode{{oldRoot->keys[0]}, {}};
  BNode* rightChild = new BNode{{oldRoot->keys[2]}, {}};
  BNode* newRoot    = new BNode{{midKey}, {leftChild, rightChild}};
  delete oldRoot;
  return newRoot;
}

int main() {
  BNode* root = new BNode{};
  for (int k : {30, 10, 20}) {
    insertSorted(root->keys, k);
    if (root->keys.size() == 3) {
      root = splitOverflowRoot(root);
    }
  }
  std::cout << "New Root: [" << root->keys[0]
            << "] -> Left:[" << root->kids[0]->keys[0]
            << "] Right:[" << root->kids[1]->keys[0] << "]\\n";

  // STL map (unique keys) vs multimap (duplicate keys)
  std::multimap<std::string, int> scores;
  scores.insert({"Alice", 95});
  scores.insert({"Alice", 99}); // multimap keeps BOTH!
  std::cout << "Alice entries in multimap: " << scores.count("Alice") << "\\n";
  return 0;
}`,
        tokenNotes: [
          {
            token: 'scores.insert({"Alice", 95});',
            zh: '注意 `std::multimap` 没有 `[]` 下标运算符（因为一个键对应多个值），必须用 `.insert()`！',
            en: '`std::multimap` does NOT support `[]` because keys can map to multiple values — always use `.insert()`.',
          },
        ],
        terminalOutput: `$ g++ -std=c++11 -Wall btree_split_map.cpp -o btree_split_map
$ ./btree_split_map
New Root: [20] -> Left:[10] Right:[30]
Alice entries in multimap: 2`,
      },
    ],
  },

  '61-u5': {
    unitId: '61-u5',
    fileName: 'dijkstra_hash.cpp',
    language: 'cpp',
    titleZh: '从空白文件写起：线性探查哈希表 + Dijkstra 最短路松弛',
    titleEn: 'From Blank File: Linear-Probing Hash Table & Dijkstra Shortest Path',
    goalZh: '把 CSCI 61 压轴两大算法亲手写出来：体验哈希冲突取模探查 `(h + 1) % CAP`，以及用小顶堆 `priority_queue` 跑通 Dijkstra 松弛！',
    goalEn: 'Code CSCI 61’s finale algorithms from scratch: open-addressing linear probing and min-heap Dijkstra relaxation!',
    pseudocodeRecap: `LINEAR_PROBE_INSERT(table, key):
  idx = key % CAP
  while table[idx] is occupied: idx = (idx + 1) % CAP
  table[idx] = key
DIJKSTRA(graph, src):
  dist[all] = INF; dist[src] = 0; push (0, src) into MinHeap
  while heap not empty:
    pop smallest (d, u); if d > dist[u] continue (stale entry!)
    for each edge (u -> v, weight w):
      if dist[u] + w < dist[v]: dist[v] = dist[u] + w; push (dist[v], v)`,
    steps: [
      {
        stepTitleZh: '第 1 步：实现 7 槽线性探查哈希表（含冲突绕回）',
        stepTitleEn: 'Step 1: Build a 7-Slot Linear-Probing Hash Table',
        explainZh: '哈希表查找 O(1) 的秘诀是直接用 `key % CAP` 算出槽位！如果撞车（Collision），线性探查就一步步向右找空位 `(idx + 1) % CAP`。',
        explainEn: 'Compute the home slot with `key % CAP`; on collision, step right with `(idx + 1) % CAP` until finding an empty slot (`-1`).',
        code: `#include <iostream>
#include <vector>
#include <queue>
#include <limits>

int insertLinearProbe(std::vector<int>& table, int key) {
  int cap = static_cast<int>(table.size());
  int idx = key % cap;
  while (table[idx] != -1) {
    idx = (idx + 1) % cap; // collision -> probe next slot
  }
  table[idx] = key;
  return idx;
}`,
        tokenNotes: [
          {
            token: 'idx = (idx + 1) % cap;',
            zh: '如果撞车走到表尾，取模 `% cap` 让探查自动绕回下标 0 继续找空位！',
            en: 'Wraps linearly back to index 0 if probing reaches the end of the table.',
          },
        ],
      },
      {
        stepTitleZh: '第 2 步：写出小顶堆版 Dijkstra 松弛算法并测试跑通',
        stepTitleEn: 'Step 2: Write Min-Heap Dijkstra Relaxation & Run Complete Demo',
        explainZh: 'C++ 默认 priority_queue 是大顶堆，加上 `std::greater<>` 就变成小顶堆！牢记两个核心：① 跳过过期条目 `if (d > dist[u]) continue;`；② 边松弛 `dist[u] + w < dist[v]`。',
        explainEn: 'Use `std::greater<Pair>` to turn `priority_queue` into a Min-Heap. Skip stale entries (`if (d > dist[u]) continue;`) and relax every outgoing edge!',
        code: `#include <iostream>
#include <vector>
#include <queue>
#include <limits>

int insertLinearProbe(std::vector<int>& table, int key) {
  int cap = static_cast<int>(table.size());
  int idx = key % cap;
  while (table[idx] != -1) idx = (idx + 1) % cap;
  table[idx] = key;
  return idx;
}

using Pair = std::pair<int, int>; // {distance, vertex}

std::vector<int> dijkstra(int n, const std::vector<std::vector<Pair>>& adj, int src) {
  const int INF = std::numeric_limits<int>::max();
  std::vector<int> dist(n, INF);
  std::priority_queue<Pair, std::vector<Pair>, std::greater<Pair>> pq;

  dist[src] = 0;
  pq.push({0, src});

  while (!pq.empty()) {
    int d = pq.top().first, u = pq.top().second;
    pq.pop();
    if (d > dist[u]) continue; // Skip outdated queue entry!

    for (const auto& edge : adj[u]) {
      int v = edge.first, w = edge.second;
      if (dist[u] + w < dist[v]) {
        dist[v] = dist[u] + w;
        pq.push({dist[v], v});
      }
    }
  }
  return dist;
}

int main() {
  std::vector<int> ht(7, -1);
  std::cout << "10 -> slot " << insertLinearProbe(ht, 10)
            << ", 17 -> slot " << insertLinearProbe(ht, 17) << "\\n";

  // 4-node weighted graph: 0-(4)->1, 0-(1)->2, 2-(2)->1, 1-(1)->3
  std::vector<std::vector<Pair>> adj(4);
  adj[0] = {{1, 4}, {2, 1}};
  adj[2] = {{1, 2}};
  adj[1] = {{3, 1}};

  auto dist = dijkstra(4, adj, 0);
  std::cout << "Shortest 0 -> 3 = " << dist[3] << " (via 0->2->1->3)\\n";
  return 0;
}`,
        tokenNotes: [
          {
            token: 'if (d > dist[u]) continue;',
            zh: '防重复松弛的懒惰删除技巧：同一顶点可能多次入堆，只处理距离最小的那一次！',
            en: 'Lazy-deletion check: ignore stale higher-distance entries for an already-settled vertex.',
          },
        ],
        trapZh: 'Dijkstra 严禁负权边！只要图里出现负权边，已“锁死”的最短距离就可能被后面更便宜的绕路推翻。',
        trapEn: 'Dijkstra breaks on negative edge weights! Use Bellman-Ford if edges can be negative.',
        terminalOutput: `$ g++ -std=c++11 -Wall dijkstra_hash.cpp -o dijkstra_hash
$ ./dijkstra_hash
10 -> slot 3, 17 -> slot 4
Shortest 0 -> 3 = 4 (via 0->2->1->3)`,
      },
    ],
  },
};
