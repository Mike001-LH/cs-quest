import type { OriginalSlideDeck } from './originalSlidesTypes';

export const ORIGINAL_SLIDES_61: Record<string, OriginalSlideDeck> = {
  '61-u1': {
    unitId: '61-u1',
    deckTitleZh: 'CSCI 61 原创讲义 01：栈（LIFO）、队列（FIFO）与循环数组',
    deckTitleEn: 'CSCI 61 Original Deck 01: Stacks, Queues & Circular Arrays',
    subtitleZh: '慢节奏精讲 · 生活插图 + 伪代码 + 符号词典 + 右结合 ^ 陷阱与随堂小问',
    subtitleEn: 'Gentle Pacing · SVG Visuals, Pseudocode, Symbol Guides, Right-Assoc ^ & Mid-Slide Q&As',
    slides: [
      {
        badgeZh: '生活直觉 & 伪代码',
        badgeEn: 'Intuition & Pseudocode',
        titleZh: '先不看代码：用「一叠盘子」和「奶茶排队」理解栈与队列',
        titleEn: 'Intuition First: Cafeteria Plates (Stack) & Coffee Line (Queue)',
        visualId: 'stack-queue-circular',
        bulletsZh: [
          '学数据结构的第一步不是背 API，而是先在脑海里看到画面：',
          '栈（Stack）= 食堂里一叠刚洗好的盘子：新盘子只能放最上面（`push`），取盘子也只能拿最上面（`pop`）→ **后进先出（LIFO）**！',
          '队列（Queue）= 奶茶店排队买单：新人排队尾（`enqueue`），店员服务队头（`dequeue`）→ **先进先出（FIFO）**！',
          '两者所有核心进出操作都是极速的 **O(1)** 常数时间！',
        ],
        bulletsEn: [
          'Always visualize a data structure before memorizing its C++ API:',
          'Stack = stack of cafeteria plates: add on top (`push`), remove from top (`pop`) -> **Last-In, First-Out (LIFO)**!',
          'Queue = coffee shop checkout line: join at back (`enqueue`), serve from front (`dequeue`) -> **First-In, First-Out (FIFO)**!',
          'All core push/pop/enqueue/dequeue operations run in constant **O(1)** time!',
        ],
        symbols: [
          { symbol: 'O(1)', zh: '大 O 常数时间：无论里面存了 10 个还是 100 万个元素，操作耗时永远一样快！', en: 'Constant time: takes the exact same number of steps whether there are 10 or 1,000,000 items!' },
          { symbol: 'LIFO / FIFO', zh: 'LIFO = Last-In First-Out（后进先出）；FIFO = First-In First-Out（先进先出）。', en: 'LIFO = Last-In First-Out (Stack); FIFO = First-In First-Out (Queue).' },
        ],
        codeOrDiagram: {
          labelZh: '后缀表达式求值 · 6 行伪代码（先手动走通逻辑！）',
          labelEn: 'Postfix Evaluation · 6-Line Pseudocode (Hand-Trace First!)',
          content: `ALGORITHM EvaluatePostfix(tokens):
    CREATE empty Stack S
    FOR each token in tokens:
        IF token is a number:  S.push(number)
        ELSE (operator op):
            right = S.pop()    // FIRST pop is RIGHT operand!
            left  = S.pop()    // SECOND pop is LEFT operand!
            S.push(left op right)
    RETURN S.pop()`,
        },
        quickCheck: {
          questionZh: '按上面的伪代码手算一下后缀表达式 `"10 3 - 2 *"`，最终栈里剩下的答案是多少？',
          questionEn: 'Hand-trace the pseudocode on `"10 3 - 2 *"`. What final number remains on the stack?',
          hintZh: '遇到 `-` 时，先弹出来的是 3（right），后弹出来的是 10（left）！',
          hintEn: 'At `-`, 3 pops first (`right`) and 10 pops second (`left`)!',
          answerZh: '答案是 **`14`**！步骤：压 10 → 压 3 → 遇到 `-` 弹出 right=3, left=10，压入 `10 - 3 = 7` → 压 2 → 遇到 `*` 算出 `7 * 2 = 14`！',
          answerEn: '**`14`**! Push 10, push 3, at `-` compute `10 - 3 = 7`, push 2, at `*` compute `7 * 2 = 14`!',
        },
        takeawayZh: '减法和除法千万记牢：先弹出的是右操作数（right），后弹出的是左操作数（left）！',
        takeawayEn: 'For `-` and `/`, the FIRST pop is ALWAYS the right operand and the SECOND pop is left!',
      },
      {
        badgeZh: '表达式转换 · 调车场',
        badgeEn: 'Shunting-Yard',
        titleZh: '中缀转后缀（Infix → Postfix）核心规则与右结合 `^` Boss',
        titleEn: 'Infix -> Postfix Rules & The Right-Associative `^` Trap',
        bulletsZh: [
          '为什么电脑爱用后缀（Postfix）？因为后缀**彻底不需要括号，也不需要记先乘除后加减**，从左到右扫一遍就能直接算！',
          '转换规则：数字直接输出；`(` 直接压栈；`)` 不断弹栈输出直到丢弃匹配的 `(`。',
          '遇到运算符 `op`：只要栈顶优先级**更高**，或者「**同级且 op 为左结合**（`+`, `-`, `*`, `/`）」，就先把栈顶弹出来输出，再把 `op` 压栈。',
          '右结合 Boss 陷阱：乘方 `2 ^ 3 ^ 2` 意思是 `2^(3^2) = 512`（从右往左算）！遇到第二个 `^` 时同级**不弹出**，直接压栈 → 输出 `2 3 2 ^ ^`！',
        ],
        bulletsEn: [
          'Computers love Postfix because it needs ZERO parentheses and evaluates in a single left-to-right pass!',
          'Rules: numbers go straight to output; `(` pushes to stack; `)` pops to output until discarding matching `(`.',
          'For operator `op`: pop stack top while it has higher precedence, OR equal precedence AND `op` is left-associative (`+`, `-`, `*`, `/`).',
          'Right-associative Boss: `2 ^ 3 ^ 2` means `2^(3^2)`! Do NOT pop an equal-precedence `^` — push it directly -> `2 3 2 ^ ^`!',
        ],
        symbols: [
          { symbol: '^ (右结合)', zh: '幂运算从右向左结合：`a ^ b ^ c` = `a ^ (b ^ c)`，与减法左结合 `(a - b) - c` 正好相反！', en: 'Right-associative exponentiation: `a ^ b ^ c = a ^ (b ^ c)`, unlike left-associative `(a - b) - c`!' },
          { symbol: 'st.top() / st.pop()', zh: 'C++ STL `<stack>` 中 `pop()` 返回 `void` 不返回值！永远先 `top()` 读取再 `pop()`！', en: 'In C++ STL `<stack>`, `pop()` returns `void` — always read `top()` before calling `pop()`!' },
        ],
        codeOrDiagram: {
          labelZh: '手写数组栈常见 1 字之差陷阱',
          labelEn: 'Array-Backed Stack One-Character Trap',
          content: `// Suppose topIdx points to current top item (-1 when empty):
int popGood() { return arr[topIdx--]; } // OK: reads top, THEN decrements!
int popBug()  { return arr[--topIdx]; } // BUG: skips the top item completely!`,
        },
        quickCheck: {
          questionZh: '把中缀表达式 `3 + 4 * 2` 转成后缀（Postfix）是什么？为什么 `*` 没有把 `+` 弹出来？',
          questionEn: 'What is `3 + 4 * 2` in Postfix? Why doesn’t `*` pop `+` off the operator stack?',
          answerZh: '结果是 **`3 4 2 * +`**！因为 `*` 的优先级高于栈顶的 `+`，不能弹出低优先级的 `+`，所以 `*` 直接压在 `+` 上面；扫描结束后依次弹出 `*` 和 `+`。',
          answerEn: '**`3 4 2 * +`**! Because `*` has HIGHER precedence than `+`, `+` stays on the stack until the end, so `*` executes first!',
        },
        takeawayZh: '调车场口诀：高（或同级左结合）先出，右结合 `^` 同级不弹直接压！',
        takeawayEn: 'Pop strictly higher (or equal left-assoc); push equal right-assoc `^` without popping!',
      },
      {
        badgeZh: '循环队列 · Modulo %',
        badgeEn: 'Circular Queue · %',
        titleZh: '循环数组队列：用取模 `%` 一行代码消灭“假溢出”',
        titleEn: 'Circular Array Queue: Fixing False Overflow with Modulo `%`',
        bulletsZh: [
          '普通数组队列不断出队后，数组前半段空出很多位置，但 `rear` 撞到末尾却报错“队满”——这就是**假溢出（False Overflow）**！',
          '解法绝妙：把数组首尾弯成一个圆环！入队写 `rear = (rear + 1) % CAP`，出队写 `front = (front + 1) % CAP`，全程 **O(1)** 不挪动任何数据！',
          '再维护一个整数 `size_`（当前元素个数）：`size_ == 0` 就是空，`size_ == CAP` 就是满，彻底消除 `front == rear` 分不清是空还是满的经典困扰！',
        ],
        bulletsEn: [
          'Plain array queues hit the back wall even when front slots are empty (“False Overflow”).',
          'Bend the array into a ring with modulo: `rear = (rear + 1) % CAP` and `front = (front + 1) % CAP` — pure O(1), zero shifting!',
          'Track an explicit `size_` counter so empty (`size_ == 0`) and full (`size_ == CAP`) are 100% unambiguous!',
        ],
        symbols: [
          { symbol: '% (Modulo)', zh: '取余/取模运算符：除以 CAP 后的余数，当 `3 + 1 = 4` 时 `4 % 4 = 0`，自动绕回数组开头！', en: 'Modulo (remainder): wraps index `(3 + 1) % 4` cleanly back to `0`!' },
        ],
        codeOrDiagram: {
          labelZh: '循环队列入队 / 出队核心代码（仅 6 行！）',
          labelEn: 'Circular Queue Enqueue & Dequeue (6 Lines!)',
          content: `void enqueue(int x) {
  arr_[rear_] = x;
  rear_ = (rear_ + 1) % CAP;  // wrap around!
  ++size_;
}
int dequeue() {
  int val = arr_[front_];
  front_ = (front_ + 1) % CAP;
  --size_;
  return val;
}`,
        },
        quickCheck: {
          questionZh: '假设循环队列容量 `CAP = 5`，当前 `rear = 4`（最后一个格子），再调用一次 `enqueue` 后 `rear` 会变成多少？',
          questionEn: 'In a circular queue with `CAP = 5` and `rear = 4`, what does `rear` become after one `enqueue`?',
          answerZh: '变成 **`0`**！因为 `(4 + 1) % 5 = 5 % 5 = 0`，完美绕回数组第 0 格继续利用前面出队空出来的槽位！',
          answerEn: '**`0`**! `(4 + 1) % 5 = 0`, wrapping seamlessly back to slot 0!',
        },
        takeawayZh: '记牢取模回绕 `(idx + 1) % CAP` 与独立计数器 `size_`，循环队列永不出错！',
        takeawayEn: 'Modulo wrap `(idx + 1) % CAP` + explicit `size_` makes Circular Queues clean and bug-free!',
      },
    ],
  },

  '61-u2': {
    unitId: '61-u2',
    deckTitleZh: 'CSCI 61 原创讲义 02：二叉树术语、四大遍历与 BST 三态删除',
    deckTitleEn: 'CSCI 61 Original Deck 02: Binary Trees, 4 Traversals & BST Deletion',
    subtitleZh: '慢节奏精讲 · 图解高度/深度、中序升序魔法、退化成链陷阱与 Case 3 接班人替换',
    subtitleEn: 'Gentle Pacing · Tree SVG Diagram, Height vs Depth, Skew Trap & 3-Case BST Delete Q&A',
    slides: [
      {
        badgeZh: '树结构术语',
        badgeEn: 'Tree Anatomy',
        titleZh: '看图一次分清：Height vs Depth、Full vs Complete 二叉树',
        titleEn: 'Visual Guide: Height vs Depth & Full vs Complete Binary Trees',
        visualId: 'bst-anatomy',
        bulletsZh: [
          'Depth（深度，从上往下数）：从根节点走到当前节点经过几条边（**根的 Depth = 0**）。',
          'Height（高度，从下往上数）：当前节点往下到最远叶子经过几条边（**叶子的 Height = 0**，空树为 -1）。',
          'Full Binary Tree：每个节点要么 **0 个孩子**，要么 **2 个孩子**（绝不能只有 1 个独生子）。',
          'Complete Binary Tree（完全二叉树）：除最后一层外全满，且最后一层节点**严格靠左连续对齐**（这就是下一章 Heap 能塞进数组的秘密！）。',
        ],
        bulletsEn: [
          'Depth (top-down): number of edges from the Root down to this node (**Root Depth = 0**).',
          'Height (bottom-up): number of edges down to the farthest leaf (**Leaf Height = 0**, empty tree = -1).',
          'Full Binary Tree: every node has either **0 or 2 children** (never 1).',
          'Complete Binary Tree: all levels full except possibly the last, which fills strictly **left-to-right** (key to Heap arrays!).',
        ],
        symbols: [
          { symbol: 'h = O(log n)', zh: '平衡二叉树的高度是对数级别：100 万个节点也只需走约 20 步就能找到目标！', en: 'Balanced tree height is logarithmic: searching 1,000,000 nodes takes only ~20 steps!' },
        ],
        quickCheck: {
          questionZh: '看上面的图：节点 `30` 的 Depth（深度）是多少？Height（高度）又是多少？',
          questionEn: 'Look at the tree diagram above: what is the Depth and Height of node `30`?',
          answerZh: '节点 `30` 的 **Depth = 1**（从根 50 往下走 1 条边），**Height = 1**（往下走到叶子 20 或 40 经过 1 条边）！',
          answerEn: 'Node `30` has **Depth = 1** (1 edge from root 50) and **Height = 1** (1 edge down to leaves 20/40)!',
        },
        takeawayZh: '记口诀：Depth 看头顶（离根多远），Height 看脚底（离最远叶子多高）！',
        takeawayEn: 'Depth looks UP to the root; Height looks DOWN to the farthest leaf!',
      },
      {
        badgeZh: '四大遍历',
        badgeEn: '4 Tree Traversals',
        titleZh: '前序、中序、后序与层序：只要记住「什么时候打印根」！',
        titleEn: 'Pre / In / Post / Level-Order: Just Watch WHEN You Visit Root!',
        bulletsZh: [
          '三种深度遍历（DFS）其实只差一行位置，看单词前缀就知道根排第几：',
          '• **Pre-order（前序：根 → 左 → 右）**：适合复制/序列化整棵树结构。',
          '• **In-order（中序：左 → 根 → 右）**：对任意 BST，天然输出**从小到大严格升序**！',
          '• **Post-order（后序：左 → 右 → 根）**：释放树内存（`delete` 节点）**必须用后序**，先把左右孩子释放干净最后才能删自己！',
          '• **Level-order（层序）**：用 **Queue 队列**按层从上到下、从左到右遍历！',
        ],
        bulletsEn: [
          'The 3 recursive traversals differ by just 1 line — the prefix tells you WHEN Root runs:',
          '• **Pre-order (Root -> L -> R)**: clones/serializes tree structure.',
          '• **In-order (L -> Root -> R)**: prints any BST in **strict ascending sorted order**!',
          '• **Post-order (L -> R -> Root)**: MANDATORY for freeing tree memory (delete children BEFORE parent)!',
          '• **Level-order**: uses a **Queue (BFS)** to visit level by level!',
        ],
        codeOrDiagram: {
          labelZh: '3 行后序析构树（防止内存泄漏与 Use-After-Free）',
          labelEn: 'Safe Post-Order Tree Destructor (3 Lines)',
          content: `void destroyTree(TreeNode* root) {
  if (!root) return;
  destroyTree(root->left);   // 1. free left subtree first
  destroyTree(root->right);  // 2. free right subtree next
  delete root;               // 3. free root LAST!
}`,
        },
        quickCheck: {
          questionZh: '如果把上面 `destroyTree` 改成前序（先把 `delete root;` 写在第一行），会发生什么严重 Bug？',
          questionEn: 'What serious bug happens if you put `delete root;` FIRST (Pre-order) inside `destroyTree`?',
          answerZh: 'Use-After-Free 崩溃！你先把 `root` 销毁了，下一行再去读 `root->left` 和 `root->right` 就在访问已释放的非法内存！所以删树**永远只能用后序**！',
          answerEn: 'Use-After-Free crash! Once `root` is deleted, reading `root->left` and `root->right` touches freed memory — ALWAYS use Post-order to destroy trees!',
        },
        takeawayZh: 'BST 排序找中序，删树释放找后序，逐层打印找队列（层序）！',
        takeawayEn: 'Sorted BST -> In-order; Free tree -> Post-order; Level-by-level -> Queue!',
      },
      {
        badgeZh: 'BST 删除与退化',
        badgeEn: 'BST Delete & Skew',
        titleZh: 'BST 三态删除（Case 3 接班人）与有序插入退化陷阱',
        titleEn: '3-Case BST Deletion & The Sorted-Insert Degeneration Trap',
        bulletsZh: [
          'BST 铁律：左子树**所有**节点 < 根 < 右子树**所有**节点（注意不只是直接左右孩子！）。',
          '删除节点分三类：① 叶子（直接删）；② 独生子（唯一孩子顶替）；③ **双孩子** → 找**右子树最小值（In-Order Successor）**或左子树最大值把数值抄过来，再递归删掉那个最多只有 1 个孩子的接班人！',
          '致命弱点：若按已排好序的 `10, 20, 30, 40, 50` 依次插入普通 BST，树会彻底歪成一条单链表！查找退化为 **O(n)**——这正是后面学习 B-Tree 自平衡的原因！',
        ],
        bulletsEn: [
          'BST Invariant: EVERY key in the left subtree < root < EVERY key in the right subtree.',
          '3 Deletion Cases: (1) Leaf -> delete; (2) 1 Child -> promote that child; (3) **2 Children** -> copy the **In-Order Successor** (min of right subtree) into root, then delete that successor!',
          'Achilles’ heel: inserting sorted data `10, 20, 30, 40, 50` skews a plain BST into a linked list, degrading lookup to **O(n)**!',
        ],
        codeOrDiagram: {
          labelZh: 'Case 3 双孩子删除核心 3 行代码',
          labelEn: 'Case 3 Two-Child Deletion (3 Core Lines)',
          content: `// Inside remove(root, key) when both root->left and root->right exist:
TreeNode* succ = findMin(root->right);       // leftmost node in right subtree
root->val = succ->val;                       // copy successor’s key up
root->right = remove(root->right, succ->val);// delete successor (at most 1 child!)`,
        },
        quickCheck: {
          questionZh: '右子树最小值 `succ`（中序后继）最多可能有几个孩子？为什么？',
          questionEn: 'At most how many children can the In-Order Successor `succ` (min of right subtree) have, and why?',
          answerZh: '最多只有 **1 个孩子（只能有右孩子）**！因为 `succ` 是右子树一路往左走到底找到的最小值，它绝不可能再有左孩子了，所以递归删它必定落入简单的 Case 1 或 Case 2！',
          answerEn: 'At most **1 child (a right child only)**! Because `succ` is the leftmost node of the right subtree, it CANNOT have a left child — so deleting it is trivially Case 1 or 2!',
        },
        takeawayZh: '普通 BST 平衡时 O(log n)，有序插入退化为 O(n)；双孩删除记牢「右最小顶替」！',
        takeawayEn: 'Plain BSTs are O(log n) balanced, O(n) skewed; 2-child delete always promotes the right-subtree minimum!',
      },
    ],
  },

  '61-u3': {
    unitId: '61-u3',
    deckTitleZh: 'CSCI 61 原创讲义 03：堆（Heap）、优先队列与站台调度',
    deckTitleEn: 'CSCI 61 Original Deck 03: Heaps, Priority Queues & Scheduling',
    subtitleZh: '慢节奏精讲 · 图解数组↔树双向映射、O(n) 自底向上建堆与贪心站台算法',
    subtitleEn: 'Gentle Pacing · Tree<->Array SVG Diagram, O(n) Heapify Proof & Greedy Platforms Q&A',
    slides: [
      {
        badgeZh: '堆的双重视角',
        badgeEn: 'Heap Dual View',
        titleZh: '逻辑上是完全二叉树，内存里却是 0 指针的连续数组！',
        titleEn: 'Complete Binary Tree in Mind, Pointer-Free Flat Array in RAM!',
        visualId: 'heap-array-bridge',
        bulletsZh: [
          'Max-Heap 只需满足两条铁律：① 结构上是**完全二叉树**；② 每个父节点 `>=` 它的左右孩子（注意：左右兄弟之间**不比大小**，堆不是 BST！）。',
          '因为完全二叉树没有任何“空洞”，直接按层从左到右装进 `vector<int>`，靠三条小学算数公式就能 O(1) 找亲戚（0-indexed）：',
          '• 左孩子：`2*i + 1`  |  右孩子：`2*i + 2`  |  父节点：`(i - 1) / 2`（整数除法自动向下取整！）。',
        ],
        bulletsEn: [
          'A Max-Heap obeys 2 rules: (1) **Complete Binary Tree** shape; (2) every parent `>=` its children (siblings are NOT ordered — a Heap is NOT a BST!).',
          'Because Complete Trees have zero gaps, store them flat in a `vector<int>` with 3 arithmetic formulas (0-indexed):',
          '• Left child: `2*i + 1`  |  Right child: `2*i + 2`  |  Parent: `(i - 1) / 2` (integer floor division!).',
        ],
        symbols: [
          { symbol: '(i - 1) / 2', zh: 'C++ 整数除法自动舍弃小数：不管左孩 `i=3` (`2/2=1`) 还是右孩 `i=4` (`3/2=1`)，都能精准算回同一个爸爸 `1`！', en: 'Integer division floors automatically: both left (`3`) and right (`4`) compute parent index `1`!' },
        ],
        quickCheck: {
          questionZh: '在 0-indexed 堆数组中，下标 `i = 2` 的左孩子和右孩子分别在哪个下标？',
          questionEn: 'In a 0-indexed Heap array, what are the array indices of the left and right children of `i = 2`?',
          answerZh: '左孩子是 `2*2 + 1 = 5`，右孩子是 `2*2 + 2 = 6`！反过来检验：`(5-1)/2 = 2`，`(6-1)/2 = 2`，分毫不差！',
          answerEn: 'Left child = `2*2 + 1 = 5`, Right child = `2*2 + 2 = 6`! Double check: `(5-1)/2 = 2` and `(6-1)/2 = 2`!',
        },
        takeawayZh: '堆只保证「根是最大（或最小）的」，不保证整体有序——拿最大值只要 O(1)！',
        takeawayEn: 'Heaps guarantee instant O(1) access to the max/min at root — no pointers needed!',
      },
      {
        badgeZh: '核心操作 · 建堆',
        badgeEn: 'Push, Pop & Heapify',
        titleZh: '插入上浮、删顶下沉，以及为什么自底向上建堆只要 O(n)？',
        titleEn: 'Sift-Up, Sift-Down & Why Bottom-Up Build-Heap Takes Only O(n)!',
        bulletsZh: [
          '**插入（Push · O(log n)）**：新数塞进数组末尾 → 只要比爸爸大就跟爸爸交换（**Sift-Up 上浮**）。',
          '**删除最大值（ExtractMax · O(log n)）**：把数组**最后一个叶子**搬到根 `[0]` 顶替（维持完全二叉树形状！）→ 不断与**较大的孩子**交换下沉（**Sift-Down 下沉**）！',
          '**神奇结论（常考！）**：把乱序数组变成堆，如果逐个插入需要 O(n log n)；但从最后一个非叶子节点 `n/2 - 1` 倒着向下 `siftDown` 到 `0`，因为底层一半节点根本不用沉，总时间收敛为严格的 **O(n)**！',
        ],
        bulletsEn: [
          '**Push (O(log n))**: append at array end -> swap upward with parent while larger (**Sift-Up**).',
          '**ExtractMax (O(log n))**: move the LAST array element to root `[0]` (keeps Complete shape!) -> swap downward with the LARGER child (**Sift-Down**)!',
          '**Exam Favorite**: Inserting n items one-by-one costs O(n log n), but Bottom-Up `siftDown` from `n/2 - 1` down to `0` runs in strict linear **O(n)**!',
        ],
        codeOrDiagram: {
          labelZh: '为什么删顶要与“较大的孩子”交换？',
          labelEn: 'Why ExtractMax Swaps with the LARGER Child',
          content: `// Suppose root is 20, left child = 75, right child = 60:
// Swap 20 with 75 (the LARGER child) -> new root 75 >= 60 AND 75 >= 20!
// If you swapped with 60 instead -> 60 < 75 VIOLATES Max-Heap property!`,
        },
        quickCheck: {
          questionZh: '用 C++ STL 写一个**小顶堆（Min-Heap）**优先队列（让最小数字先出队），需要加哪两个模板参数？',
          questionEn: 'C++ `std::priority_queue<int>` is a Max-Heap by default. How do you declare a **Min-Heap**?',
          answerZh: '写 `std::priority_queue<int, std::vector<int>, std::greater<int>> minHeap;`！其中 `std::greater<int>` 把比较方向反转，让最小值稳坐堆顶！',
          answerEn: '`std::priority_queue<int, std::vector<int>, std::greater<int>> minHeap;` — `std::greater<int>` puts the smallest element on top!',
        },
        takeawayZh: 'HeapSort 先 O(n) 建大顶堆，再反复把根换到末尾下沉，原地 O(n log n) 排序且不需额外空间！',
        takeawayEn: 'HeapSort: O(n) buildMaxHeap + n times extractMax in-place = O(n log n) time and O(1) extra space!',
      },
      {
        badgeZh: '贪心应用 · 站台调度',
        badgeEn: 'Greedy · Min Platforms',
        titleZh: '经典面试/课堂题：最少火车站台数（贪心 + 最小堆思维）',
        titleEn: 'Classic Problem: Minimum Train Platforms (Greedy + Min-Heap)',
        bulletsZh: [
          '题目：给你一堆火车的到站时间 `arr[]` 和发车时间 `dep[]`，求车站最少要修几个站台才能绝不撞车？',
          '暴力对比每两辆车要 O(n²)；用**最小堆（Min-Heap）**按到站时间排序后，堆里只存“当前停站火车的最早发车时间”：新车到达如果 `>` 堆顶最早发车时间，就复用那个空站台（pop 再 push）！',
          '或者更简洁的双指针扫描线：把 `arr` 和 `dep` 分别排好序，按时间轴推进：来一辆 `active++`，走一辆 `active--`，记录峰值，总耗时 **O(n log n)**！',
        ],
        bulletsEn: [
          'Problem: Given train arrival & departure times, find the minimum platforms needed so no trains overlap.',
          'Min-Heap approach: sort by arrival; keep active departures in a Min-Heap — if `arrival > heap.top()`, reuse that freed platform!',
          'Even cleaner two-pointer sweep: sort `arr` and `dep` separately; `+1` on arrival (`<=`), `-1` on departure, track the max -> **O(n log n)**!',
        ],
        quickCheck: {
          questionZh: '如果 A 车 11:00 整离站，B 车正好 11:00 整进站（时间相等），同一瞬间需要 1 个还是 2 个站台？代码里应该写 `<` 还是 `<=`？',
          questionEn: 'If Train A departs at 11:00 and Train B arrives at 11:00 (exact tie), do we need 1 or 2 platforms? Use `<` or `<=`?',
          answerZh: '需要 **2 个站台**（同一分钟内两车都在站）！所以判断重叠时必须写 `arr[i] <= dep[j]`（包含等号），先算进站 `active++`！',
          answerEn: '**2 platforms**! Exact boundary overlap counts as occupied, so write `arr[i] <= dep[j]` (counting arrival before freeing the platform)!',
        },
        takeawayZh: '只要遇到「动态找当前最早结束 / 最小代价 / Top-K」，第一时间想到堆（Priority Queue）！',
        takeawayEn: 'Whenever a problem needs dynamic “earliest finish / smallest cost / Top-K”, think Heap / Priority Queue!',
      },
    ],
  },

  '61-u4': {
    unitId: '61-u4',
    deckTitleZh: 'CSCI 61 原创讲义 04：Order-3 B-Tree 平衡铁律与 Maps / Multimaps',
    deckTitleEn: 'CSCI 61 Original Deck 04: Order-3 B-Trees & STL Maps / Multimaps',
    subtitleZh: '慢节奏精讲 · 图解 Rule 6 满载上推拆裂、为什么数据库爱用 B-Tree 与 map 易错点',
    subtitleEn: 'Gentle Pacing · Rule 6 Split SVG Diagram, Why Databases Use B-Trees & Map vs Multimap Q&As',
    slides: [
      {
        badgeZh: '为什么学 B-Tree',
        badgeEn: 'Why B-Trees?',
        titleZh: '从 BST 退化到多路平衡树：Order-3 B-Tree（2-3 树）六大铁律',
        titleEn: 'Beyond Plain BSTs: Order-3 B-Tree (2-3 Tree) Core Rules',
        visualId: 'btree-split',
        bulletsZh: [
          '为什么数据库（MySQL / PostgreSQL）和文件系统都用 B-Tree 而不是普通 BST？因为每个节点能装**多个键**，树极其“矮胖”，读写硬盘次数降到最低，而且**永远强制平衡**！',
          '我们重点掌握 **Order-3 B-Tree（M = 3，又称 2-3 树）**：',
          '• 每个合法节点（根以外）存 **1 ~ 2 个键**，对应 **2 ~ 3 个孩子**（孩子数永远比键数多 1！）。',
          '• **所有叶子节点永远在同一层**！新元素永远先插到叶子，如果叶子满载达到 **3 个键（超载！）**，立刻触发 **Rule 6 拆裂**：**中间值上推**给爸爸，左右各成新节点！',
        ],
        bulletsEn: [
          'Why do databases & filesystems use B-Trees? Multi-key nodes keep trees short and wide (minimal disk reads) AND strictly balanced!',
          'Focus on **Order-3 B-Trees (M = 3 / 2-3 Trees)**:',
          '• Every valid node holds **1 to 2 keys** and (if internal) **2 to 3 children** (`children = keys + 1`).',
          '• **All leaves sit at the EXACT same depth!** Inserts always land in a leaf; hitting **3 keys** triggers **Rule 6 Split**: promote the MIDDLE key upward and split left/right!',
        ],
        symbols: [
          { symbol: 'Order M = 3', zh: '阶数 M = 最大孩子数（3 个孩子），因此每个节点最多合法存放 `M - 1 = 2` 个键！', en: 'Order M = max children per node (3), meaning max `M - 1 = 2` keys per node!' },
          { symbol: 'Rule 6 Split', zh: '超载拆裂铁律：排序后的 3 个键 `[小, 中, 大]` → `中` 往上升，`[小]` 放左，`[大]` 放右！', en: 'Overflow split rule: sorted `[low, mid, high]` -> `mid` moves UP, `[low]` left, `[high]` right!' },
        ],
        quickCheck: {
          questionZh: '把 `10, 20, 30, 40, 50` 按升序依次插入一棵空的 Order-3 B-Tree：插完 `30` 后根变成了 `[20]`（左 `[10]` 右 `[30]`）。请问再依次插入 `40` 和 `50` 后，根节点会变成什么？',
          questionEn: 'After inserting `10, 20, 30`, the Order-3 B-Tree has root `[20]` with leaves `[10]` and `[30]`. After inserting `40` and `50`, what keys are in the root?',
          hintZh: '`40` 和 `50` 都大于 `20`，都会落进右叶子 `[30]` → 右叶子变成 `[30, 40, 50]` 超载！谁会上推给根 `[20]`？',
          hintEn: '`40` and `50` both enter right leaf `[30]` -> `[30, 40, 50]` overflows! Which key promotes up to root `[20]`?',
          answerZh: '根节点变成 **`[20 | 40]`**（拥有 3 个叶子孩子 `[10]`、`[30]`、`[50]`）！因为右叶子 `[30, 40, 50]` 拆裂把中间值 `40` 上推并入根 `[20]`，完美平衡无退化！',
          answerEn: 'Root becomes **`[20 | 40]`** with 3 leaves `[10]`, `[30]`, `[50]`! `[30, 40, 50]` splits and promotes `40` into root `[20]`!',
        },
        takeawayZh: '普通树向下长容易长歪；B-Tree 通过“满载上推拆裂”向上长高，天生 100% 平衡！',
        takeawayEn: 'B-Trees grow UPWARD via root splits — guaranteeing O(log n) height even on sorted inputs!',
      },
      {
        badgeZh: '关联容器 · Map',
        badgeEn: 'STL Map & Multimap',
        titleZh: 'STL `map` vs `multimap` vs `unordered_map` 考场避坑指南',
        titleEn: 'STL `map` vs `multimap` vs `unordered_map` Pitfall Guide',
        bulletsZh: [
          '`std::map<K, V>` 底层是自平衡红黑树（Key 唯一且自动升序，增删查均为严格 **O(log n)**）。',
          '**隐形大坑**：对不存在的键直接写 `if (m["ghost"] == 0)`，下标 `m[k]` 会**偷偷把 `"ghost"` 插进 map 并赋默认值 0**，导致 `m.size()` 莫名 +1！安全查询请用 `m.find(k) != m.end()` 或 `m.count(k)`！',
          '`std::multimap<K, V>` 允许同一个 Key 重复出现多次（如一个学生多门成绩）；正因一 Key 对多 Value，它**禁用 `[]` 下标**，必须用 `.insert({k, v})` 插入，并用 `.equal_range(k)` 拿出该 Key 的所有记录！',
        ],
        bulletsEn: [
          '`std::map<K, V>` uses a balanced Red-Black Tree (unique sorted keys, strict **O(log n)** ops).',
          '**Silent Trap**: reading `m["missing"]` via `[]` **auto-inserts `"missing"` with value 0**, inflating `m.size()`! Check membership safely with `m.find(k) != m.end()` or `m.count(k)`!',
          '`std::multimap<K, V>` allows duplicate keys — so `[]` is disabled! Use `.insert({k, v})` and `.equal_range(k)` to iterate all values for key `k`.',
        ],
        codeOrDiagram: {
          labelZh: '安全查询 map & 遍历 multimap 同一键的所有值',
          labelEn: 'Safe `map::find` & Iterating `multimap::equal_range`',
          content: `// Safe lookup (does NOT accidentally insert key!):
if (scores.find("Alex") != scores.end()) { /* exists! */ }

// Iterate all entries matching key "Alice" in a multimap:
auto range = mm.equal_range("Alice");
for (auto it = range.first; it != range.second; ++it) {
  std::cout << it->second << "\\n";
}`,
        },
        quickCheck: {
          questionZh: '一个空的 `std::map<std::string, int> m;` 执行完一行 `int x = m["hello"];` 之后，`m.size()` 等于 0 还是 1？',
          questionEn: 'On an empty `std::map<std::string, int> m;`, after running `int x = m["hello"];`, is `m.size()` 0 or 1?',
          answerZh: '等于 **`1`**！哪怕你只是想“读”它，`m["hello"]` 发现键不存在就会自动插入 `{"hello", 0}`！只查不插一定要用 `m.find("hello")`！',
          answerEn: '**`1`**! Even on a read, `operator[]` default-inserts `{"hello", 0}`! Use `m.find()` whenever you only want to check existence.',
        },
        takeawayZh: '口诀：查存在用 `find/count` 别用 `[]`；重复键找 `multimap` 配 `equal_range`！',
        takeawayEn: 'Check membership with `find`/`count` (not `[]`); use `multimap` + `equal_range` for duplicate keys!',
      },
    ],
  },

  '61-u5': {
    unitId: '61-u5',
    deckTitleZh: 'CSCI 61 原创讲义 05：排序算法全景、哈希冲突与 Dijkstra 最短路',
    deckTitleEn: 'CSCI 61 Original Deck 05: Sorting, Hashing & Dijkstra’s Algorithm',
    subtitleZh: '慢节奏精讲 · 图解线性探查哈希撞车与 Dijkstra 松弛、排序稳定性对比与随堂小问',
    subtitleEn: 'Gentle Pacing · Hash Probing & Dijkstra SVG Diagram, Sorting Stability Matrix & Q&As',
    slides: [
      {
        badgeZh: '哈希表 · 冲突处理',
        badgeEn: 'Hashing & Collisions',
        titleZh: 'O(1) 哈希表的核心挑战：撞车（Collision）怎么处理？',
        titleEn: 'Inside O(1) Hash Tables: Resolving Collisions Cleanly',
        visualId: 'hash-dijkstra',
        bulletsZh: [
          '哈希函数把任意键映射成数组下标（如 `h(k) = k % CAP`）。当两个不同键算出同一个下标（例如 `10 % 7 == 3` 和 `17 % 7 == 3`），就发生了**哈希冲突（Collision）**！',
          '解法① **Separate Chaining（拉链法）**：每个桶挂一条链表，撞车的键直接挂在同一桶的链表里。',
          '解法② **Open Addressing（开放定址）**：数组里原地找下一个空位！**Linear Probing** 依次试 `(h + 1) % CAP`（易形成扎堆 Primary Clustering）；**Quadratic Probing** 按 `(h + i²) % CAP` 跳着找缓解扎堆。',
          '负载因子 `α = 元素个数 n / 桶总数 m`：一旦 `α > 0.7`，开放定址性能会急剧恶化，必须扩容并 **Rehash**！',
        ],
        bulletsEn: [
          'A hash function maps keys to array indices (`k % CAP`). When two keys hit the same slot (`10 % 7 == 17 % 7 == 3`), that’s a **Collision**!',
          'Strategy 1 — **Separate Chaining**: each bucket holds a linked list/vector of colliding keys.',
          'Strategy 2 — **Open Addressing**: probe inside the same array! **Linear Probing** tries `(h + i) % CAP` (causes Primary Clustering); **Quadratic Probing** tries `(h + i²) % CAP`.',
          'Load factor `α = n / m`: when `α > 0.7`, expand table size and **Rehash** every key!',
        ],
        symbols: [
          { symbol: 'α = n / m', zh: '负载因子（Load Factor）：装入元素数 ÷ 槽位总数，衡量哈希表有多“拥挤”。', en: 'Load Factor = stored items / total buckets; measures how crowded the hash table is.' },
          { symbol: 'Tombstone', zh: '墓碑标记：开放定址删除元素时不能直接清空成 Empty，否则会截断后面冲突元素的查找链，需留墓碑！', en: 'Lazy-deletion marker in open addressing so probing chains for later colliding keys aren’t broken!' },
        ],
        quickCheck: {
          questionZh: '在 7 槽线性探查哈希表中，先插入 10（槽 3）、再插入 17（撞车落入槽 4）。如果此时把 10 删掉直接把槽 3 标成“从未用过（Empty）”，再查找 17 会发生什么？',
          questionEn: 'In a 7-slot linear-probing table holding 10 (slot 3) and 17 (slot 4), if deleting 10 resets slot 3 to plain Empty, what happens when searching for 17?',
          answerZh: '**查找 17 会误报“不存在”！**因为查 17 先看 `17 % 7 = 3`，看到槽 3 是“从未用过”就提前停下来了，根本走不到槽 4！所以开放定址删除必须放一个 **Tombstone（已删除墓碑）**，告诉查找继续往后看！',
          answerEn: '**Lookup falsely says 17 is NOT FOUND!** Searching 17 checks slot 3, sees Empty, and stops early! That’s why open addressing needs a **Tombstone** marker!',
        },
        takeawayZh: '记牢三大关键词：拉链法 vs 线性/二次探查、负载因子 α 扩容、开放定址删除留墓碑！',
        takeawayEn: 'Chaining vs Probing, Rehash when α gets high, and Tombstones for open-addressing deletes!',
      },
      {
        badgeZh: '排序算法全景',
        badgeEn: 'Sorting Landscape',
        titleZh: '五大核心排序对比：复杂度、空间与稳定性（Stability）',
        titleEn: '5 Essential Sorts: Speed, Memory & Stability Compared',
        bulletsZh: [
          '**Insertion Sort（插入排序）**：最坏 O(n²)，但对**几乎已排好序的小数组**竟是惊人的 **O(n)** 且稳定！',
          '**Merge Sort（归并排序）**：无论数据多乱都稳稳 **O(n log n)** 且**稳定**，缺点是需要 O(n) 额外合并数组。',
          '**Quick Sort（快速排序）**：实战缓存局部性极佳、平均 **O(n log n)** 原地排，但选枢轴（pivot）最倒霉时退化 O(n²)（用随机 pivot 或三数取中防退化！）且**不稳定**。',
          '**Heap Sort（堆排序）**：最坏也是 **O(n log n)** 且 O(1) 原地，但**不稳定**。',
          '**稳定性（Stable）含义**：两个成绩相同的学生排序后，原本排在前面的依然排在前面！',
        ],
        bulletsEn: [
          '**Insertion Sort**: O(n²) worst case, but **O(n)** on nearly-sorted small arrays and **Stable**!',
          '**Merge Sort**: guaranteed **O(n log n)** even worst-case and **Stable**, at the cost of O(n) extra memory.',
          '**Quick Sort**: blazing average **O(n log n)** in-place, but O(n²) worst-case on bad pivots (fix with random/median-of-3 pivot); **Unstable**.',
          '**Heap Sort**: guaranteed **O(n log n)** and O(1) space; **Unstable**.',
          '**Stable** means ties preserve their original relative order (vital for multi-key sorting!).',
        ],
        codeOrDiagram: {
          labelZh: '面试/考试高频速查表',
          labelEn: 'Quick Exam Comparison Matrix',
          content: `Algorithm       | Best       | Average    | Worst      | Extra Space | Stable?
----------------+------------+------------+------------+-------------+--------
Insertion Sort  | O(n)       | O(n^2)     | O(n^2)     | O(1)        | YES
Merge Sort      | O(n log n) | O(n log n) | O(n log n) | O(n)        | YES
Quick Sort      | O(n log n) | O(n log n) | O(n^2)     | O(log n)    | NO
Heap Sort       | O(n log n) | O(n log n) | O(n log n) | O(1)        | NO`,
        },
        quickCheck: {
          questionZh: '你要先按“姓名”排好学生名单，再按“分数”排序，且要求同分学生依然保持按姓名顺序排列——应该选 Merge Sort 还是 Quick Sort？',
          questionEn: 'You sorted students by Name, and now want to sort by Score while keeping tied scores in alphabetical Name order — Merge Sort or Quick Sort?',
          answerZh: '必须选 **Merge Sort（稳定排序）**！因为 Quick Sort 不稳定，可能会把同分学生的姓名相对顺序打乱！',
          answerEn: '**Merge Sort** (because it is **Stable**)! Quick Sort is unstable and can scramble the order of tied scores.',
        },
        takeawayZh: '要最坏保证+稳定选 Merge；要极致原地速度选随机 Quick；小数组/近有序选 Insertion！',
        takeawayEn: 'Guaranteed + Stable -> Merge; Fast in-place -> Randomized Quick; Nearly-sorted -> Insertion!',
      },
      {
        badgeZh: '图论 · Dijkstra',
        badgeEn: 'Graphs · Dijkstra',
        titleZh: '带权图最短路：Dijkstra 贪心松弛与“严禁负权边”铁律',
        titleEn: 'Weighted Shortest Paths: Dijkstra Relaxation & Non-Negative Rule',
        bulletsZh: [
          '无权图最短路（每步权重相同）用 BFS；一旦每条公路距离/耗时不同（**带权图**），就轮到 **Dijkstra 算法**登场！',
          '核心动作叫**边松弛（Relaxation）**：如果 `dist[u] + weight(u, v) < dist[v]`，说明经由 `u` 绕路去 `v` 更便宜，立刻刷新 `dist[v]` 并塞进小顶堆（Min-Heap）！',
          '搭配二叉小顶堆，总时间复杂度为 **O((V + E) log V)**。',
          '**严禁负权边**：Dijkstra 一旦把当前最小距离的顶点弹出就认为它已“永久锁死”——若后面藏着负数权重的路，就会把锁死的答案推翻！',
        ],
        bulletsEn: [
          'Unweighted graphs use BFS; weighted road networks with **non-negative weights** use **Dijkstra’s Algorithm**!',
          'Core step — **Edge Relaxation**: if `dist[u] + w(u, v) < dist[v]`, update `dist[v]` and push `{dist[v], v}` onto the Min-Heap!',
          'With a binary Min-Heap, total runtime is **O((V + E) log V)**.',
          '**No Negative Weights**: once Dijkstra settles the closest vertex, a future negative edge could retroactively shorten an already-settled path!',
        ],
        codeOrDiagram: {
          labelZh: 'Dijkstra 边松弛核心 4 行代码',
          labelEn: 'Dijkstra Edge Relaxation (4 Core Lines)',
          content: `if (d > dist[u]) continue;  // skip stale heap entry
for (auto [v, w] : adj[u]) {
  if (dist[u] + w < dist[v]) {
    dist[v] = dist[u] + w;
    pq.push({dist[v], v});
  }
}`,
        },
        quickCheck: {
          questionZh: '看上一页右边那张 Dijkstra 插图：为什么顶点 0 到顶点 1 的最短距离不是直达边 `w = 4`，而是 `3`？',
          questionEn: 'In the Dijkstra graph diagram on Slide 1, why is shortest distance `0 -> 1` equal to `3` instead of the direct edge `4`?',
          answerZh: '因为先弹出距离更小的顶点 `2`（`d = 1`），通过边 `2 -> 1 (w = 2)` 松弛得到 `1 + 2 = 3 < 4`，于是直接把 `dist[1]` 从 4 刷新成了更优的 `3`！',
          answerEn: 'Because vertex `2` (`d = 1`) settles before `1`, and relaxing edge `2 -> 1 (w = 2)` finds `1 + 2 = 3 < 4`, replacing 4 with `3`!',
        },
        takeawayZh: '无权最短找 BFS，非负带权找 Dijkstra，有负权边找 Bellman-Ford！',
        takeawayEn: 'Unweighted -> BFS; Non-negative weighted -> Dijkstra; Negative weights -> Bellman-Ford!',
      },
    ],
  },
};
