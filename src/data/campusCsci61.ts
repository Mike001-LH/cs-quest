import type { CampusUnit } from '../types';

export const CSCI61_UNITS: CampusUnit[] = [
  {
    id: '61-u1',
    course: 'csci61',
    weekLabel: 'Week 1–3',
    title: 'Stack 栈、Queue 队列与循环数组',
    englishTitle: 'Stacks (Infix→Postfix), Queues (Circular Array, Deque) & Quiz 1',
    summary: '深入受限线性结构 LIFO/FIFO：掌握 Infix→Postfix 转换与求值、循环队列消除“假溢出”，并体验教授课件里的《老友记》冰淇淋找零与 CPU 时间片调度！',
    linkedLabId: 'w61-shunting',
    keyTakeaways: [
      'STL stack/queue 的 pop() 返回 void！必须先 top()/front() 取值再 pop()，空容器调用会未定义崩溃',
      'Infix → Postfix 核心规则：操作数直接输出；运算符若栈顶优先级更高或（同级且左结合）则先弹出；右结合 ^ 同级不弹！',
      '普通数组队列不断 dequeue 会造成前方空洞“假溢出”，Circular Array 用 (tail + 1) % CAP 实现 O(1) 环形复用',
      'Deque（双端队列）两端都支持 O(1) 入队和出队，可同时充当栈和队列',
    ],
    mikeNotes: [
      'Mike 在 HW01 Q1_InfixToPostfix.cpp 里写了 37 条注释并给 4 组表达式手推了完整的栈演变表！',
      '在 NewPractise/QUEUE/fix code/CircularQueue.cpp 里专门修复了循环队列入队指针更新顺序；在模拟考 4 里也特别复盘了 arr[--top] vs arr[top--] 的 off-by-one 坑！',
      '经典题 Hot Potato（约瑟夫环）：把队头 pop 再 push 回队尾模拟传土豆，传 k 次后直接淘汰队头！',
    ],
    lectureMaterials: [
      { title: '1_Introduction Annotated Slides', path: 'CSCI61/Annotated Slides/1_Introduction.pdf', badge: '课件PDF' },
      { title: '2_Stack (Full Annotated Deck)', path: 'CSCI61/Annotated Slides/2_Stack.pdf', badge: '课件PDF' },
      { title: '2A_Stack Annotated Slides', path: 'CSCI61/Annotated Slides/2A_Stack.pdf', badge: '课件PDF' },
      { title: '2B_Stack_Implementation Slides', path: 'CSCI61/Annotated Slides/2B_Stack_Implementation.pdf', badge: '课件PDF' },
      { title: '3_Queues Annotated Slides', path: 'CSCI61/Annotated Slides/3_Queues.pdf', badge: '课件PDF' },
      { title: '官方教材：Main & Savitch (4th Ed.) PDF', path: 'CSCI61/课本/Data Structures and Other Objects Using C++ (4th Edition) (Michael Main, Walter Savitch) (Z-Library).pdf', badge: '官方教材' },
    ],
    practiceCodeRefs: [
      { title: 'Circular Array 教授代码（15 批注）', path: 'CSCI61/professor code/Queue/circular_array.cpp', badge: '批注代码' },
      { title: 'Deque 教授代码', path: 'CSCI61/professor code/Queue/deque.cpp', badge: '批注代码' },
      { title: 'Mike 全家桶自测 main.cpp（61 批注）', path: 'CSCI61/OLD PRACTISE/我的测试/main.cpp', badge: '个人神作' },
    ],
    practiceQuestions: [
      {
        id: '61-u1-p1',
        prompt: '中缀表达式 2 ^ 3 ^ 2（^ 为右结合指数运算）转换成后缀表达式（Postfix）是什么？',
        options: ['2 3 ^ 2 ^', '2 3 2 ^ ^', '2 2 3 ^ ^', '^ ^ 2 3 2'],
        correctIndex: 1,
        explanation: '因为 ^ 是右结合（2^(3^2) = 512），遇到第二个 ^ 时不能弹出栈顶的第一个 ^，而是直接压栈，最终得到 2 3 2 ^ ^！',
      },
      {
        id: '61-u1-p2',
        prompt: '数组实现栈时，top 指向当前栈顶元素索引（空栈为 -1）。下面哪行代码能正确弹出并返回原栈顶元素？',
        options: ['return arr[--top];', 'return arr[top--];', 'return arr[++top];', 'return arr[top++];'],
        correctIndex: 1,
        explanation: 'arr[top--] 先取当前 top 处的元素再将 top 减 1；arr[--top] 会跳过栈顶返回次顶元素（Mike 在模拟卷 4 曾踩过这个坑）！',
        mikeTip: '去 Interactive Lab 的「符号调车场 & 循环队列」亲手操盘一遍吧！',
      },
    ],
    lab: {
      title: '课堂实训：Monica 冰淇淋找零 & 栈排序 Debug',
      description: '用队列模拟 Monica 卖 $5 冰淇淋找零，同时排查 Mike 在 sortStackByMySelf.cpp 里遇到过的双栈死循环陷阱。',
      materialRefs: [
        { title: 'sortStackByMySelf.cpp（踩坑原版）', path: 'CSCI61/NewPractise/STACK/hard/stack/sortStackByMySelf.cpp', badge: '踩坑原件' },
        { title: 'sortStack.cpp（标准修复版）', path: 'CSCI61/NewPractise/STACK/hard/stack/sortStack.cpp', badge: '修复版' },
      ],
      steps: [
        {
          title: 'Step 1 · 双栈排序为什么不能边弹 helper 边压回 helper？',
          instruction: '如果把找到的最小值直接 push 回正在弹出的 helper 栈顶，下一轮 while 循环会立刻再次把它弹出来陷入死循环！',
          commandOrHint: '正确做法：把大于 temp 的元素暂移回原栈，腾出位置后再把 temp 压入有序辅助栈',
        },
        {
          title: 'Step 2 · 循环队列判满与回绕公式',
          instruction: '维护 count（或牺牲一个空位）后，每次入队 tail = (tail + 1) % CAP，出队 head = (head + 1) % CAP。',
          commandOrHint: 'if (size == CAP) return false; tail = (tail + 1) % CAP; arr[tail] = val; size++;',
        },
      ],
    },
    homework: {
      title: 'HW01：Infix → Postfix 转换器 & Office Hours 队列模拟',
      scenario: 'HW01 Q1 实现完整中缀转后缀表达式，Q3 用 STL queue 模拟教授 Office Hours 先来先答疑。',
      specPath: 'CSCI61/homework/HW01/HW01.docx',
      solutionPaths: [
        { title: 'Q1_InfixToPostfix.cpp（37 批注）', path: 'CSCI61/homework/HW01/STACK(Q1-Q2)/Q1_InfixToPostfix.cpp', badge: '作业源码' },
        { title: 'HW01 Q2 Stack 解答 PDF', path: 'CSCI61/homework/HW01/STACK(Q1-Q2)/Q2.pdf', badge: 'Q2 PDF' },
        { title: 'HW01 Q4 Queue 解答 PDF', path: 'CSCI61/homework/HW01/QUEUE(Q3-Q4)/Q4.pdf', badge: 'Q4 PDF' },
        { title: 'Q1 运行截图', path: 'CSCI61/homework/HW01/STACK(Q1-Q2)/Q1_screen_shot.png', badge: '截图' },
        { title: 'Q3 运行截图', path: 'CSCI61/homework/HW01/QUEUE(Q3-Q4)/Q3_screen_shot.png', badge: '截图' },
      ],
      pitfallSummary: 'Postfix 求值遇到减法或除法时（例如 5 2 -），先 pop 出来的是右操作数 b=2，后 pop 出来的是左操作数 a=5，必须算 a - b 而非 b - a！',
      codeSnippet: `// Postfix 求值：计算 "10 3 -"
int right = st.top(); st.pop(); // 3
int left  = st.top(); st.pop(); // 10
st.push(left - right);          // 7`,
      challengePrompt: '求值后缀表达式 "8 2 / 3 -" 的正确结果是？',
      options: ['-1', '1', '5', '13'],
      correctIndex: 1,
      explanation: '先算 8 / 2 = 4 压栈，再遇到 3 压栈，最后算 4 - 3 = 1。',
    },
    exam: {
      title: 'Quiz 1 模拟考（Stack & Queue）',
      durationMinutes: 10,
      sourceRef: { title: 'Quiz 1 模拟考试 1', path: 'CSCI61/quiz/模拟考试/模拟考试1.docx', badge: '模拟卷' },
      questions: [
        {
          id: '61-u1-e1',
          prompt: '对表达式 A + B * C - D 转为 Postfix，正确结果是？',
          options: ['A B + C * D -', 'A B C * + D -', 'A B C * D - +', '+ A * B C - D'],
          correctIndex: 1,
          explanation: '* 优先级高于 +，所以先产出 B C *，再与 A 结合成 A B C * +，最后遇到同级左结合 - 弹出 +，得到 A B C * + D -。',
        },
        {
          id: '61-u1-e2',
          prompt: '容量为 5 的循环队列当前 head=3, tail=1（有效元素索引 3, 4, 0, 1），此时再 enqueue 一个元素后 tail 变为？',
          options: ['2', '5', '0', '溢出失败'],
          correctIndex: 0,
          explanation: '当前只有 4 个元素未满，tail = (1 + 1) % 5 = 2，正好填满第 5 个槽位！',
        },
      ],
    },
  },
  {
    id: '61-u2',
    course: 'csci61',
    weekLabel: 'Week 4–5',
    title: '二叉树、遍历、BST 删除与 Exam 1',
    englishTitle: 'Trees, Pre/In/Post/Level Traversal, BST 3-Case Delete & Exam 1',
    summary: '掌握树术语、完全二叉树数组索引、四种遍历、以及 BST 最关键的 3 种删除情况（尤其双孩子节点的 Inorder Successor 替换）。',
    linkedLabId: 'w61-bst',
    keyTakeaways: [
      'Full Binary Tree（每节点 0 或 2 孩子）vs Complete Binary Tree（除最后一层全满且最后一层靠左对齐）',
      '完全二叉树数组映射（0-indexed）：父 (i-1)/2，左子 2i+1，右子 2i+2',
      'BST 删除 Case 3（双孩子）：用右子树的最小值（Inorder Successor）或左子树最大值覆盖当前节点，再递归删除该替换节点',
      '验证 isValidBST 不能只查 left < root < right！必须传递全局上下界 (minVal, maxVal)',
    ],
    mikeNotes: [
      'Mike 在 quiz/模拟期中/deleteBST.cpp 和 isValidBST.cpp 做了超细致的中文标注，重点演练了“左子树里藏着一个比根节点还大的孙子节点”的反例！',
      '《老友记》经典题：Monica, Chandler and Joey’s Party 用 BST 快速查找宾客号牌，并用 cin.peek() 处理分行输入。',
    ],
    lectureMaterials: [
      { title: '4_Trees Annotated Slides', path: 'CSCI61/Annotated Slides/4_Trees.pdf', badge: '课件PDF' },
      { title: '4B_Tree_Traversal Slides', path: 'CSCI61/Annotated Slides/4B_Tree_Traversal.pdf', badge: '课件PDF' },
      { title: '4C_BSTrees Annotated Slides', path: 'CSCI61/Annotated Slides/4C_BSTrees.pdf', badge: '课件PDF' },
      { title: 'Exam1_Review.pdf（期中总复习）', path: 'CSCI61/Annotated Slides/Exam1_Review.pdf', badge: '考试复习' },
    ],
    practiceCodeRefs: [
      { title: 'BST.cpp（教授代码 + 14 批注）', path: 'CSCI61/professor code/tree/BST.cpp', badge: '批注代码' },
      { title: 'deleteBST.cpp（21 批注）', path: 'CSCI61/quiz/模拟期中/deleteBST.cpp', badge: '期中练习' },
      { title: 'isValidBST.cpp', path: 'CSCI61/quiz/模拟期中/isValidBST.cpp', badge: '期中练习' },
    ],
    practiceQuestions: [
      {
        id: '61-u2-p1',
        prompt: '在 BST 中删除一个同时拥有左、右两个子树的节点 50，它的右子树为 70（左子 60，右子 80；其中 60 有右子 65）。标准 Inorder Successor 替换法会用哪个值替换 50？',
        options: ['70', '60', '65', '80'],
        correctIndex: 1,
        explanation: 'Inorder Successor 是右子树中一路向左找到的最小值，即 60（然后把 60 原位置用它的右孩子 65 接上）。',
      },
      {
        id: '61-u2-p2',
        prompt: '完全二叉树用 0-indexed 数组存储，索引 i = 6 的节点的父节点和左孩子索引分别是？',
        options: ['父 3，左子 12', '父 2，左子 13', '父 2，左子 12', '父 3，左子 13'],
        correctIndex: 1,
        explanation: '父节点 = floor((6 - 1) / 2) = 2；左孩子 = 2 * 6 + 1 = 13。',
      },
    ],
    lab: {
      title: '期中前树形专项：遍历手推与 BST 全局合法性验证',
      description: '掌握由遍历反推树结构和递归上下界校验，攻克 Exam 1 高频手算题。',
      materialRefs: [
        { title: 'Exam1_Review.pdf', path: 'CSCI61/Annotated Slides/Exam1_Review.pdf', badge: '复习PDF' },
        { title: 'bstTransversal.cpp', path: 'CSCI61/quiz/模拟期中/bstTransversal.cpp', badge: '代码' },
      ],
      steps: [
        {
          title: 'Step 1 · 牢记三种 DFS 遍历口诀',
          instruction: 'Pre-order: 根左右；In-order: 左根右（BST 得升序）；Post-order: 左右根（析构树必用）。',
          commandOrHint: 'Level-order 用 Queue，Pre/In/Post 用递归或 Stack',
        },
        {
          title: 'Step 2 · 验证 BST 的上下界陷阱',
          instruction: '根为 10，左子 5，5 的右子是 12：局部看 12 > 5 似乎合法，但它位于 10 的左子树，违背全局上界 < 10！',
          commandOrHint: 'bool valid(Node* n, long lo, long hi)',
        },
      ],
    },
    homework: {
      title: 'HW02 Part 1：Tree Traversals & Friends Party BST',
      scenario: '实现二叉树的构建与遍历，并在 Friends 派对中用 BST 高效核验受邀宾客名单。',
      specPath: 'CSCI61/homework/HW02/homework questions.docx',
      solutionPaths: [
        { title: 'BST 教授参考实现', path: 'CSCI61/professor code/tree/BST.cpp', badge: '源码' },
        { title: 'deleteBST 练习源码', path: 'CSCI61/quiz/模拟期中/deleteBST.cpp', badge: '练习' },
      ],
      pitfallSummary: '当把有序数组 1, 2, 3, 4, 5, 6 依次插入普通 BST 时，树高退化为 n，搜索从 O(log n) 退化到 O(n)——这直接引出了后续的 B-Tree！',
      codeSnippet: `bool isValidBST(Node* root, long minV, long maxV) {
  if (!root) return true;
  if (root->val <= minV || root->val >= maxV) return false;
  return isValidBST(root->left, minV, root->val)
      && isValidBST(root->right, root->val, maxV);
}`,
      challengePrompt: '若只检查 root->left->val < root->val && root->right->val > root->val 而不用 minV/maxV，会漏检哪种非法树？',
      options: [
        '根节点为空的树',
        '右子树里藏了一个比根节点更小的孙子节点（或左子树里藏了比根节点更大的孙子节点）',
        '只有两个节点的树',
        '完全二叉树',
      ],
      correctIndex: 1,
      explanation: '局部父子检查无法约束跨层祖孙关系，必须靠区间 (minV, maxV) 向下传递全局约束！',
    },
    exam: {
      title: 'CSCI 61 Exam 1 综合模拟考',
      durationMinutes: 15,
      sourceRef: { title: 'Exam1_Review.pdf', path: 'CSCI61/Annotated Slides/Exam1_Review.pdf', badge: '官方复习' },
      questions: [
        {
          id: '61-u2-e1',
          prompt: '一棵树中，某节点到根节点的边数称为 Depth，到最远叶子的边数称为 Height。一个单独的叶子节点，其 Height 为？',
          options: ['0', '1', '-1', '等于树的 Depth'],
          correctIndex: 0,
          explanation: '叶子节点到自身（最远叶子）的边数为 0，因此叶子高度为 0（空树高度常定义为 -1）。',
        },
        {
          id: '61-u2-e2',
          prompt: '向空 BST 依次插入 15, 10, 20, 8, 12, 17，前序遍历（Pre-order）的结果是？',
          options: ['8 10 12 15 17 20', '15 10 8 12 20 17', '8 12 10 17 20 15', '15 10 20 8 12 17'],
          correctIndex: 1,
          explanation: '根 15 → 左子树 (10, 8, 12) → 右子树 (20, 17)，因此前序为 15 10 8 12 20 17。',
        },
      ],
    },
  },
  {
    id: '61-u3',
    course: 'csci61',
    weekLabel: 'Week 5–6',
    title: '堆、堆排序与优先队列（火车站台调度）',
    englishTitle: 'Heaps, BuildHeap, HeapSort & Priority Queues',
    summary: '把数组与完全二叉树融为一体！掌握 Heapify Up/Down、自底向上 O(n) 建堆、原地 O(n log n) 堆排序，以及用 Min-Heap 攻克火车站最少站台调度！',
    linkedLabId: 'w61-heap',
    keyTakeaways: [
      'Max-Heap 任意父节点 >= 左右孩子（但左右孩子之间无大小约束！），堆顶 A[0] 永远是全局最大值',
      'Insert：放末尾后 Heapify Up（O(log n)）；ExtractMax：用末尾覆盖堆顶、size-- 后 Heapify Down（O(log n)）',
      'BuildMaxHeap 从最后一个非叶节点 n/2 - 1 倒序下滤，总时间复杂度为惊人的 O(n)！',
      'C++ priority_queue 默认是 Max-Heap；想要 Min-Heap 必须写反比较器（如 a.depart > b.depart 或 std::greater<int>）',
    ],
    mikeNotes: [
      'Mike 在 MinimumPlatform2.0.cpp 中把课堂题升级成了“双最小堆”架构，还专门备注了 priority_queue 比较器要反着写的坑！',
      '额外加练的 Top-K.cpp 和 数据流中位数.cpp（大小双堆平衡）是面试王牌题！',
    ],
    lectureMaterials: [
      { title: '4D_Heaps Annotated Slides', path: 'CSCI61/Annotated Slides/4D_Heaps.pdf', badge: '课件PDF' },
      { title: '4E_PriorityQueue Slides', path: 'CSCI61/Annotated Slides/4E_PriorityQueue.pdf', badge: '课件PDF' },
      { title: 'HeapSort 课堂代码（32 批注）', path: 'CSCI61/homework/课堂作业，期中考前的复习/HeapSort.cpp', badge: '批注代码' },
    ],
    practiceCodeRefs: [
      { title: 'MinimumPlatform2.0.cpp（Mike 升级版）', path: 'CSCI61/课堂模拟/MinimumPlatform2.0.cpp', badge: '个人进阶' },
      { title: 'Top-K.cpp（个人加练）', path: 'CSCI61/professor code/heap/补充/这里面是个人补充题目/Top-K.cpp', badge: '加练' },
      { title: '数据流中位数.cpp（双堆）', path: 'CSCI61/professor code/heap/补充/这里面是个人补充题目/数据流中位数.cpp', badge: '加练' },
    ],
    practiceQuestions: [
      {
        id: '61-u3-p1',
        prompt: '使用自底向上（从 n/2 - 1 倒序调用 heapifyDown）构建 Max-Heap 的紧致时间复杂度是多少？',
        options: ['O(1)', 'O(log n)', 'O(n)', 'O(n log n)'],
        correctIndex: 2,
        explanation: '因为底层一半的叶子节点不需要下滤，越靠近底层的节点越多但下滤高度越小，级数求和收敛为严格的 O(n)！',
      },
      {
        id: '61-u3-p2',
        prompt: '在火车站最少站台问题（Minimum Railway Platforms）中，按到达时间排序后，Min-Heap 里应该存什么？',
        options: [
          '每趟火车的到达时间',
          '当前所有已占用站台的火车发车时间（堆顶即最早空出来的站台！）',
          '站台编号',
          '火车的车厢数',
        ],
        correctIndex: 1,
        explanation: '新火车到达时，只需看堆顶（最早发车时间）：若新到达时间 >= 堆顶发车时间，就可以 pop 复用该站台，否则必须新开站台！',
        mikeTip: '去 Interactive Lab 的「堆塔建筑师 & 火车站站台大亨」亲自当一回调度员！',
      },
    ],
    lab: {
      title: '堆排序 & 双堆流式算法实战',
      description: '理解原地 HeapSort 的两阶段流程，并检查 priority_queue 自定义比较器的方向。',
      materialRefs: [
        { title: 'PriorityQueue 练习（32 批注）', path: 'CSCI61/NewPractise/heap/PriorityQueue.cpp', badge: '源码' },
        { title: 'train.cpp 站台模拟（30 批注）', path: 'CSCI61/quiz/模拟期中/模拟2/train.cpp', badge: '模拟' },
      ],
      steps: [
        {
          title: 'Step 1 · 原地 HeapSort 升序为何用 Max-Heap？',
          instruction: '建完 Max-Heap 后把最大元素 A[0] 换到数组末尾 A[i] 锁定，然后缩小堆尺寸对新堆顶下滤——这样无需任何额外数组就得到升序！',
          commandOrHint: 'for (int i = n - 1; i > 0; --i) { swap(A[0], A[i]); heapifyDown(A, i, 0); }',
        },
        {
          title: 'Step 2 · 牢记 priority_queue 的反向比较器',
          instruction: 'C++ priority_queue 中 comp(a, b) 返回 true 表示 a 的优先级低于 b（a 沉下去、b 浮上来）。所以 a > b 会把小元素浮到堆顶！',
          commandOrHint: 'priority_queue<int, vector<int>, greater<int>> minHeap;',
        },
      ],
    },
    homework: {
      title: 'HW02 Part 2：Max/Min Heapify & 餐厅点餐优先队列',
      scenario: '手写 MaxHeapify / buildMinHeap，并用自定义 struct FoodOrder 的 operator< 驱动 STL priority_queue 按优先级出餐。',
      specPath: 'CSCI61/homework/HW02/homework questions.docx',
      solutionPaths: [
        { title: 'HeapPractise.cpp（21 批注）', path: 'CSCI61/quiz/模拟期中/HeapPractise.cpp', badge: '源码' },
        { title: 'MinimumPlatform2.0.cpp', path: 'CSCI61/课堂模拟/MinimumPlatform2.0.cpp', badge: '进阶源码' },
      ],
      pitfallSummary: '插入单个新元素到堆末尾时应调用 O(log n) 的 heapifyUp，不要每次 push 都重新调 O(n) 的 buildMaxHeap！',
      codeSnippet: `struct CompareTime {
  bool operator()(int a, int b) {
    return a > b; // 谁小谁浮到堆顶 -> Min-Heap!
  }
};`,
      challengePrompt: '若要在数据流中以 O(log n) 实时维护中位数，应该用哪两个堆配合？',
      options: [
        '两个 Max-Heap',
        '左半部分用 Max-Heap（存较小的一半），右半部分用 Min-Heap（存较大的一半），保持两堆大小差 <= 1',
        '两个 Min-Heap',
        '一个栈和一个队列',
      ],
      correctIndex: 1,
      explanation: '左 Max-Heap 的堆顶是较小半边的最大值，右 Min-Heap 的堆顶是较大半边的最小值，中位数直接 O(1) 从两堆顶读出！',
    },
    exam: {
      title: 'Unit 3 随堂测验（Heap & Priority Queue）',
      durationMinutes: 10,
      questions: [
        {
          id: '61-u3-e1',
          prompt: '从 Max-Heap [90, 70, 80, 30, 50, 20] 中执行一次 ExtractMax 后，新数组是？',
          options: ['[80, 70, 20, 30, 50]', '[70, 50, 80, 30, 20]', '[80, 70, 50, 30, 20]', '[70, 80, 30, 50, 20]'],
          correctIndex: 0,
          explanation: '末尾 20 搬到堆顶得 [20, 70, 80, 30, 50]，20 与较大孩子 80（索引 2）交换得 [80, 70, 20, 30, 50]，20 已是叶子停止！',
        },
        {
          id: '61-u3-e2',
          prompt: 'HeapSort 的最坏时间复杂度和额外空间复杂度分别是？',
          options: ['O(n²), O(1)', 'O(n log n), O(n)', 'O(n log n), O(1)', 'O(n), O(log n)'],
          correctIndex: 2,
          explanation: 'HeapSort 最好/平均/最坏全为 O(n log n)，且原地交换无需临时数组，空间 O(1)！',
        },
      ],
    },
  },
  {
    id: '61-u4',
    course: 'csci61',
    weekLabel: 'Week 7–8',
    title: 'B-Trees 多路平衡树 & Maps / Multimaps',
    englishTitle: 'B-Trees (Loose Insert/Remove, Rule 6) & STL Map/Multimap',
    summary: '攻克全课最硬核的平衡树——Order-3 B-Tree 分裂、借调与合并，同时彻底扫清 STL map::operator[] 与 multimap::equal_range 的考试高频陷阱！',
    linkedLabId: 'w61-btree',
    keyTakeaways: [
      'B-Tree 6 条铁律（以 MINIMUM=1, MAXIMUM=2 即 Order 3 为例）：每个非根节点至少 1 个 key、最多 2 个 key；所有叶子节点必须在完全相同的深度（Rule 6）！',
      'Loose Insertion：允许暂时 3 个 key，然后 fix_excess 把中间 key 上浮给父节点并左右分裂；若根溢出则树高 +1',
      'Loose Removal：允许暂时 0 个 key，然后 fix_shortage：先尝试向富余的左右兄弟借（旋转），兄弟也不够才拉父 key 合并；根空时树高 -1',
      'std::map 的 m[key] 在 key 不存在时会偷偷插入一个默认值条目！查存在性必须用 m.find(key) != m.end()',
      'std::multimap 禁用 operator[]，遍历同键全部记录必须用 equal_range(key) 返回的半开区间 [first, second)',
    ],
    mikeNotes: [
      'Mike 在 homework/HW03/B-TREES.jpg 工整手绘了整页 Order-3 B-Tree 插入 F,D,B,A,C,E 与逆序删除的每一步！',
      '期末模拟 1 删 35 踩过经典坑：把右叶和父 key 合并导致右子树变矮违背 Rule 6！本平台的 B-Tree 法庭专门为这个问题设了实时红线警报。',
      'Ross Grading Papers（HW03 MAPS.cpp）：先用 map<string, int> 累加学生总分，再倒进 multimap<int, string> 按分升序排且允许同分！',
    ],
    lectureMaterials: [
      { title: '4F_B_trees Overview Slides', path: 'CSCI61/Annotated Slides/4F_B_trees.pdf', badge: '课件PDF' },
      { title: '4FA_B_trees_Insert Slides', path: 'CSCI61/Annotated Slides/4FA_B_trees_Insert.pdf', badge: '课件PDF' },
      { title: '4FB_B_trees_Delete Slides', path: 'CSCI61/Annotated Slides/4FB_B_trees_Delete.pdf', badge: '课件PDF' },
      { title: '5A_Maps Annotated Slides', path: 'CSCI61/Annotated Slides/5A_Maps.pdf', badge: '课件PDF' },
      { title: '5B_Multimaps Annotated Slides', path: 'CSCI61/Annotated Slides/5B_Multimaps 2.pdf', badge: '课件PDF' },
      { title: 'Mike 手绘 B-Tree 完整笔记照片', path: 'CSCI61/homework/HW03/B-TREES.jpg', badge: '手绘' },
    ],
    practiceCodeRefs: [
      { title: 'btree_operations.cpp（76 条批注！）', path: 'CSCI61/professor code/b-tree/btree_operations.cpp', badge: '精华批注' },
      { title: 'B-trees2.0.cpp（Mike 预习版）', path: 'CSCI61/NewPractise/B-trees/预习/B-trees2.0.cpp', badge: '预习' },
      { title: 'Map 陷阱输出预测 output3.cpp', path: 'CSCI61/quiz/quiz3模拟/模拟3/output3.cpp', badge: '陷阱题' },
    ],
    practiceQuestions: [
      {
        id: '61-u4-p1',
        prompt: '对于初始为空的 map<string, int> m; 执行 m["Ross"] = 90; if (m["Joey"] == 0) {} 后，m.size() 是多少？',
        options: ['1', '2', '0', '编译错误'],
        correctIndex: 1,
        explanation: 'm["Joey"] 访问不存在的键时会自动默认构造插入 {"Joey", 0}！因此 size 偷偷变成了 2！',
        mikeTip: 'Mike 在 output3.cpp 里给这种陷阱疯狂加了 // ← 注意！ 批注！',
      },
      {
        id: '61-u4-p2',
        prompt: '对 Order-3（每节点最多 2 个 key）B-Tree 执行插入，当一个节点暂时拥有 3 个 key [A, B, C] 时，fix_excess 应该怎么处理？',
        options: [
          '把最小的 A 踢出去，留 [B, C]',
          '把中间键 B 上浮到父节点，原节点裂成左节点 [A] 和右节点 [C]',
          '把 C 塞到右兄弟节点',
          '直接报错不允许插入',
        ],
        correctIndex: 1,
        explanation: '中间键上浮、左右各留一半，如果父节点也满到 3 个键则继续向上级联分裂，直到根分裂令树高 +1！',
      },
    ],
    lab: {
      title: 'B-Tree 手算特训 & Multimap equal_range 半开区间辨析',
      description: '对照 Mike 手绘的 B-TREES.jpg 演练分裂与删除，并彻底厘清 multimap::equal_range 的 [first, second) 边界。',
      materialRefs: [
        { title: '5B_Multimaps 2.pdf', path: 'CSCI61/Annotated Slides/5B_Multimaps 2.pdf', badge: '课件PDF' },
        { title: 'HW03 B-TREES.jpg', path: 'CSCI61/homework/HW03/B-TREES.jpg', badge: '手绘' },
      ],
      steps: [
        {
          title: 'Step 1 · 永远先查 Rule 6（叶节点同深度）',
          instruction: 'B-Tree 绝不会在底部长出长短不一的叶子！树高只会在根节点分裂（+1）或根节点被合并变空（-1）时整体变化。',
          commandOrHint: '进入「B-Tree 平衡法庭」亲手体验删除 35 时的借调与合并！',
        },
        {
          title: 'Step 2 · equal_range 返回半开区间 [first, second)',
          instruction: 'range.second 指向最后一个匹配元素的下一个位置（可能是下一个不同键，或 end()），所以循环条件写 it != range.second。',
          commandOrHint: 'auto [first, last] = mm.equal_range(key); for (auto it = first; it != last; ++it) ...',
        },
      ],
    },
    homework: {
      title: 'HW03：Order-3 B-Tree 推演 & Ross 改卷系统（Map + Multimap）',
      scenario: 'Ross 收到多位同学多次交卷加分，需要累计每个人的总分并按最终分数升序打印（允许同分多人）。',
      solutionPaths: [
        { title: 'HW03 MAPS.cpp（Ross 改卷源码）', path: 'CSCI61/homework/HW03/MAPS.cpp', badge: '作业源码' },
        { title: 'HW03 B-TREES.jpg', path: 'CSCI61/homework/HW03/B-TREES.jpg', badge: '手绘作业' },
      ],
      pitfallSummary: '如果把总分作为 std::map<int, string> 的键，同分学生会互相覆盖！必须用 std::multimap<int, string> 允许重复分数键。',
      codeSnippet: `map<string, int> totals;
totals[name] += score; // 累计每个学生的总分

multimap<int, string> byScore;
for (const auto& [student, sum] : totals) {
  byScore.insert({sum, student}); // 按总分自动升序且允许同分
}`,
      challengePrompt: '为什么要组合使用 map<string, int> 和 multimap<int, string>，而不是只用一个 map<int, string>？',
      options: [
        '因为 map 不能存 string 作为 value',
        '因为 map 要求键唯一：用学生名做键方便累加，用分数做键时不同学生可能同分，必须用 multimap 避免覆盖',
        '因为 multimap 查找比 map 快 O(1)',
        '因为 C++ 不允许修改 map 的 value',
      ],
      correctIndex: 1,
      explanation: '按人名累加需人名唯一（map），按分数排序需允许重复分数（multimap），两者配合是 STL 关联容器的经典范式！',
    },
    exam: {
      title: 'Quiz 2 模拟考（B-Tree & Map/Multimap）',
      durationMinutes: 12,
      sourceRef: { title: 'Quiz 3 模拟 1.docx', path: 'CSCI61/quiz/quiz3模拟/模拟1/模拟1.docx', badge: '模拟卷' },
      questions: [
        {
          id: '61-u4-e1',
          prompt: '对 multimap<int, string> mm = {{1,"A"}, {1,"B"}, {2,"C"}}; 调用 auto r = mm.equal_range(1);，r.second 指向哪个元素？',
          options: ['(1, "B")', '(2, "C")', '(1, "A")', 'mm.end()'],
          correctIndex: 1,
          explanation: 'equal_range 返回左闭右开区间 [first, second)，r.second 是第一个严格大于 1 的元素，即 (2, "C")。',
        },
        {
          id: '61-u4-e2',
          prompt: '在 multimap 中调用 mm.erase(1) vs mm.erase(mm.find(1)) 的区别是？',
          options: [
            '完全一样，都只删第一个',
            'mm.erase(1) 删除所有键为 1 的条目；mm.erase(mm.find(1)) 只删除找到的那一条！',
            '后者会删除全部',
            'multimap 不支持 erase(key)',
          ],
          correctIndex: 1,
          explanation: '按 key 删除会删掉该 key 对应的所有副本；若只想删其中一个，必须先 find(key) 再按迭代器删除！',
        },
      ],
    },
  },
  {
    id: '61-u5',
    course: 'csci61',
    weekLabel: 'Week 9–10',
    title: '查找、哈希冲突、五大排序与 Dijkstra（Exam 2）',
    englishTitle: 'Searching, Hashing, 5 Sorting Algorithms, Graphs & Exam 2',
    summary: '冲刺期末：攻克二分查找变体、Hashing 线性探测聚集 vs 双重哈希、五大排序手算与 $5 移动成本、以及 Dijkstra 最短路径！',
    linkedLabId: 'w61-sort-hash',
    keyTakeaways: [
      'Linear Probing 易产生主聚集（Clustering，连续拥堵块）；Double Hashing 用步长 h2(k) 分散跳跃，Chaining 用链表挂载',
      'Sorting 全景：Selection/Insertion O(n²)；Merge 稳 O(n log n) 需 O(n) 空间；Quick 平均 O(n log n) 最坏 O(n²)；Heap 稳 O(n log n) 且 O(1) 空间',
      '课程 QuickSort 划分：pivot = data[0]，tbi 从 1 向右找 > pivot，tsi 从 n-1 向左找 <= pivot，交错后交换 data[0] 与 data[tsi]！',
      'Dijkstra 贪心松弛：每次选未访问距离最小节点 CN，若 dist[CN] + w < dist[nb] 则更新（要求边权非负）',
    ],
    mikeNotes: [
      'Quiz 3 Q4 经典题：Insertion Sort 每次改写数组位置收 $5——若元素原本就比左边大（无需右移），直接留在原地不收费！',
      'Exam 2 封面 Mike 还手写加注了 GRAPHS 提醒自己别漏掉 8_Graphs.pdf 里的 Dijkstra 手算！',
    ],
    lectureMaterials: [
      { title: '6A_Searching (Linear & Binary Search)', path: 'CSCI61/Annotated Slides/6A_Searching.pdf', badge: '课件PDF' },
      { title: '6B_Hashing (Probing & Double Hashing)', path: 'CSCI61/Annotated Slides/6B_Hashing.pdf', badge: '课件PDF' },
      { title: '7_Sorting_1 (Selection/Insertion)', path: 'CSCI61/Annotated Slides/7_Sorting_1.pdf', badge: '课件PDF' },
      { title: '7_Sorting_2 (Merge Sort)', path: 'CSCI61/Annotated Slides/7_Sorting_2.pdf', badge: '课件PDF' },
      { title: '7_Sorting_3 (QuickSort tbi/tsi)', path: 'CSCI61/Annotated Slides/7_Sorting_3.pdf', badge: '课件PDF' },
      { title: '8_Graphs (Dijkstra Shortest Path)', path: 'CSCI61/Annotated Slides/8_Graphs.pdf', badge: '课件PDF' },
      { title: 'Exam2_Review.pdf（期末总复习）', path: 'CSCI61/Annotated Slides/Exam2_Review.pdf', badge: '考试复习' },
    ],
    practiceCodeRefs: [
      { title: 'quick_sort.cpp（教授代码 + 12 批注）', path: 'CSCI61/professor code/Sorting/Sorting/quick_sort.cpp', badge: '批注代码' },
      { title: 'HW04 Searching Q1/Q2', path: 'CSCI61/homework/HW04/SEARCHING/2.cpp', badge: '作业源码' },
    ],
    practiceQuestions: [
      {
        id: '61-u5-p1',
        prompt: '相比 Linear Probing（线性探测），Double Hashing（双重哈希 h1(k) + i * h2(k)）最主要解决了什么问题？',
        options: [
          '彻底消除了所有哈希冲突',
          '大幅缓解了连续槽位扎堆拥堵的 Clustering（聚集效应）',
          '不再需要知道哈希表容量',
          '把最坏复杂度降为 O(1)',
        ],
        correctIndex: 1,
        explanation: '线性探测步长恒为 1，冲突键会聚成长块雪球；双重哈希为不同键赋予不同探测步长 h2(k)，有效打散聚集！',
      },
      {
        id: '61-u5-p2',
        prompt: '使用课堂 QuickSort（取首位 data[0] 为 pivot）对一个已经完全升序排好的数组排序，时间复杂度会退化为？',
        options: ['O(n)', 'O(n log n)', 'O(n²)', 'O(log n)'],
        correctIndex: 2,
        explanation: '每次选到的 pivot 都是最小值，划分极度不均（0 和 n-1），递归深度 n，退化为 O(n²)！可用 Median-of-Three 或随机 pivot 规避。',
      },
    ],
    lab: {
      title: '五大排序手算与哈希冲突对比实验',
      description: '对照 Exam2_Review.pdf 的 Friends 名字 Double Hashing 例题和 HW04 五大排序逐轮变化，巩固期末手算基本功。',
      materialRefs: [
        { title: 'HW04 Sorting PDF', path: 'CSCI61/homework/HW04/SORTING/csci61 HW.pdf', badge: '作业PDF' },
        { title: 'Exam2_Review.pdf', path: 'CSCI61/Annotated Slides/Exam2_Review.pdf', badge: '复习PDF' },
      ],
      steps: [
        {
          title: 'Step 1 · 区分 Selection Sort 与 Insertion Sort',
          instruction: 'Selection Sort 扫描未排序区挑最小值，每轮最多交换 1 次；Insertion Sort 把新牌插入已排序区，靠逐个右移腾出空位。',
          commandOrHint: '几乎有序的数组上 Insertion Sort 接近 O(n)！',
        },
        {
          title: 'Step 2 · 牢记 QuickSort 交错后与 tsi 交换',
          instruction: '当 too_big_index > too_small_index 停止时，tsi 指向最后一个 <= pivot 的元素，所以 pivot 要和 data[tsi] 交换！',
          commandOrHint: 'swap(data[0], data[too_small_index]);',
        },
      ],
    },
    homework: {
      title: 'HW04：Find Joey、N Closest Elements & 五大排序手推',
      scenario: 'HW04 Q2 给定有序数组，先用二分查找定位 X，再用双指针向左右扩张以 O(log n + k) 找出离 X 最近的 N 个元素。',
      specPath: 'CSCI61/homework/HW04/SORTING/csci61 HW.pdf',
      solutionPaths: [
        { title: 'HW04 Q1 Find Joey', path: 'CSCI61/homework/HW04/SEARCHING/1.cpp', badge: '源码' },
        { title: 'HW04 Q2 N Closest', path: 'CSCI61/homework/HW04/SEARCHING/2.cpp', badge: '源码' },
      ],
      pitfallSummary: '二分查找写 mid = (left + right) / 2 时若数组极大可能整数溢出，更稳妥的写法是 left + (right - left) / 2。',
      codeSnippet: `// Quiz 3 Q4: Insertion Sort 每移动/落位一个索引收 $5
for (int i = 1; i < n; ++i) {
  int key = arr[i], j = i - 1;
  while (j >= 0 && arr[j] > key) {
    arr[j + 1] = arr[j]; // 右移一次 +$5
    --j;
  }
  if (j + 1 != i) arr[j + 1] = key; // 只有真正移动了才落位 +$5
}`,
      challengePrompt: '对数组 [2, 5, 3] 执行上述计费版 Insertion Sort，总花费是多少？',
      options: ['$0', '$5', '$10', '$15'],
      correctIndex: 2,
      explanation: 'i=1 (key=5) 无需移动 ($0)；i=2 (key=3) 把 5 右移到索引 2 (+$5)，再把 3 放到索引 1 (+$5)，共 $10！',
    },
    exam: {
      title: 'CSCI 61 Exam 2 期末综合模拟考',
      durationMinutes: 15,
      sourceRef: { title: 'Claude 模拟卷 2 (Exam 2 Mock)', path: 'CSCI61/考前练习/exam 2 期末复习/claude 模拟2/CSCI61_Exam2_Mock.docx', badge: '期末模拟' },
      questions: [
        {
          id: '61-u5-e1',
          prompt: '以下哪种排序算法在最坏情况下依然保证 O(n log n) 时间复杂度？',
          options: ['Quick Sort（固定首元素为 pivot）', 'Insertion Sort', 'Merge Sort 与 Heap Sort', 'Selection Sort'],
          correctIndex: 2,
          explanation: 'Merge Sort 和 Heap Sort 最坏时间均严格为 O(n log n)；普通 Quick Sort 最坏会退化到 O(n²)。',
        },
        {
          id: '61-u5-e2',
          prompt: '对图执行 Dijkstra 算法求单源最短路径时，哪项前提条件必须满足才能保证结果正确？',
          options: ['图必须是无向图', '所有边的权重必须是非负数（w >= 0）', '图必须是树', '必须用邻接矩阵存储'],
          correctIndex: 1,
          explanation: 'Dijkstra 依赖“已确定最小距离的节点不会被未来更长的路径绕回来变短”的贪心性质，若存在负权边该假设会失效！',
        },
        {
          id: '61-u5-e3',
          prompt: '在容量为 7 的哈希表中用线性探测 h(k) = k % 7，依次插入 10, 17, 24，24 最终停在哪个索引？',
          options: ['3', '4', '5', '6'],
          correctIndex: 2,
          explanation: '10%7=3（占 3）→ 17%7=3 冲突顺延占 4 → 24%7=3 冲突顺延 4 仍冲突，最终停在索引 5！',
        },
      ],
    },
  },
];
