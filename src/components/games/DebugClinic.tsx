import React, { useEffect, useState } from 'react';
import { CheckCircle2, RotateCcw, Sparkles, Stethoscope } from 'lucide-react';
import { useProgress } from '../../store/progress';
import { useLang } from '../../store/language';

interface ClinicCase {
  id: string;
  tagZh: string;
  tagEn: string;
  titleZh: string;
  titleEn: string;
  storyZh: string;
  storyEn: string;
  code: string;
  questionZh: string;
  questionEn: string;
  optionsZh: string[];
  optionsEn: string[];
  correctIndex: number;
  explanationZh: string;
  explanationEn: string;
  mikeNoteZh: string;
  mikeNoteEn: string;
}

const CLINIC_DECKS: Record<'w60-clinic' | 'w61-clinic' | 'w62-clinic', ClinicCase[]> = {
  'w60-clinic': [
    {
      id: 'c60-1',
      tagZh: 'HW6 Parity 真实 Bug',
      tagEn: 'HW6 Parity Real Bug',
      titleZh: '赋值运算符漏了最后一行',
      titleEn: 'Missing Return Statement in operator=',
      storyZh: 'Mike 在写 HW6 Parity::operator= 时深拷贝写得非常漂亮，但执行 p1 = p2 = p3; 时行为异常！',
      storyEn: 'In HW6 Parity::operator=, the deep copy logic was solid, yet chained assignment p1 = p2 = p3; failed!',
      code: `Parity& Parity::operator=(const Parity& rhs) {
  if (this == &rhs) return *this;
  delete[] evens_;
  evens_ = new int[rhs.capE_];
  for (size_t i = 0; i < rhs.nEven_; ++i) evens_[i] = rhs.evens_[i];
  nEven_ = rhs.nEven_;
  // <-- What statement is missing?
}`,
      questionZh: '末尾漏掉了哪一行经典语句？',
      questionEn: 'Which essential line is missing at the end of operator=?',
      optionsZh: ['return rhs;', 'return *this;', 'delete this;', 'return evens_;'],
      optionsEn: ['return rhs;', 'return *this;', 'delete this;', 'return evens_;'],
      correctIndex: 1,
      explanationZh: 'operator= 返回类型为 Parity&，必须 return *this; 返回当前对象自身引用，否则属于未定义行为且无法链式赋值！',
      explanationEn: 'operator= returns Parity& and must end with return *this; to avoid undefined behavior and support chained assignments.',
      mikeNoteZh: '记住口诀：写完 operator= 先把第一行 self-check 和最后一行 return *this; 补齐！',
      mikeNoteEn: 'Rule of thumb: write if (this == &rhs) return *this; at the top and return *this; at the bottom first!',
    },
    {
      id: 'c60-2',
      tagZh: 'HW6 无符号下溢陷阱',
      tagEn: 'HW6 Unsigned Underflow',
      titleZh: 'size_t 循环里的 i-- 惊魂',
      titleEn: 'Decrementing size_t When i == 0',
      storyZh: '在数组删除并左移元素后，代码写了一个 --i 想让下一轮重新检查当前下标 i。',
      storyEn: 'After shifting array elements left on removal, the loop decrements unsigned size_t i to re-check index i.',
      code: `for (size_t i = 0; i < n; ++i) {
  if (arr[i] == target) {
    shiftLeft(arr, i, n);
    --n;
    --i; // ⚠️ What happens when i == 0?
  }
}`,
      questionZh: '当 i == 0 且 arr[0] == target 时，对无符号整数 size_t 执行 --i 会发生什么？',
      questionEn: 'When i == 0 and arr[0] == target, what happens to unsigned size_t i on --i?',
      optionsZh: [
        'i 变成 -1，循环安全继续',
        '无符号整数下溢绕回 SIZE_MAX，只是碰巧紧接着 ++i 又绕回 0（极其隐蔽的险招！）',
        '编译直接报错',
        '程序立刻退出循环',
      ],
      optionsEn: [
        'i becomes -1 cleanly',
        'Unsigned underflow wraps i to SIZE_MAX (18446744073709551615), only accidentally wrapping back to 0 on ++i!',
        'Compile-time error',
        'Loop exits immediately',
      ],
      correctIndex: 1,
      explanationZh: 'size_t 是无符号类型，0 - 1 会下溢成 SIZE_MAX！更清晰安全的写法是 while 循环只在未删除时 ++i，或用 HW7 双指针压缩！',
      explanationEn: 'size_t is unsigned so 0 - 1 wraps to SIZE_MAX! Prefer a while loop that increments only when not removing, or HW7 two-pointer compaction.',
      mikeNoteZh: '这是 Mike 在 HW6 源码里真实出现过的细节，也是 C++ 无符号下标最著名的坑之一。',
      mikeNoteEn: 'A real subtle bug from HW6 — one of C++’s classic unsigned index gotchas!',
    },
    {
      id: 'c60-3',
      tagZh: 'Lab 5 dbiguint',
      tagEn: 'Lab 5 dbiguint',
      titleZh: '字符串 "00042" 分配了 5 格？',
      titleEn: 'Trimming Leading Zeros Without Breaking "0000"',
      storyZh: 'dbiguint("00042") 要求去除前导零精确分配内存，但也要小心 "0000" 变成 0 格！',
      storyEn: 'dbiguint("00042") should allocate only 2 digits, yet dbiguint("0000") must still keep 1 digit storing 0!',
      code: `// Goal: "00042" -> 2 slots [2, 4]
// Goal: "0000"  -> 1 slot  [0]
size_t start = 0;
while (/* condition */) ++start;`,
      questionZh: '下面哪个 while 条件能同时正确处理 "00042" 和 "0000"？',
      questionEn: 'Which while condition handles BOTH "00042" and "0000" safely?',
      optionsZh: [
        "start < s.size() && s[start] == '0'",
        "start < s.size() - 1 && s[start] == '0'",
        "s[start] == '0'",
        'start <= s.size()',
      ],
      optionsEn: [
        "start < s.size() && s[start] == '0'",
        "start < s.size() - 1 && s[start] == '0'",
        "s[start] == '0'",
        'start <= s.size()',
      ],
      correctIndex: 1,
      explanationZh: '写成 start < s.size() - 1 会至少保留最后一位字符，因此 "0000" 会停在最后一个 \'0\' 处并分配 1 格存 0！',
      explanationEn: 'Stopping at s.size() - 1 always preserves at least the final digit, so "0000" allocates 1 slot holding 0.',
      mikeNoteZh: 'Mike 的 Lab 5 正是从 V1 迭代到 V2 完美修掉了这个边界！',
      mikeNoteEn: 'Mike caught and fixed this exact boundary between V1 and V2 of Lab 5!',
    },
    {
      id: 'c60-4',
      tagZh: 'Lec 25 BST 压轴题',
      tagEn: 'Lec 25 BST Final Insight',
      titleZh: '为什么不能用中序遍历拷贝 BST？',
      titleEn: 'Why Copying a BST via In-Order Traversal Backfires',
      storyZh: '想写 BST 的深拷贝构造函数，顺手用 In-Order 遍历把元素一个个 insert 进新树……',
      storyEn: 'Suppose you implement BST’s copy constructor by inserting elements from an In-Order traversal of rhs...',
      code: `// In-Order output of a balanced BST: [10, 20, 30, 40, 50]
// Inserting sequentially into a new empty BST...`,
      questionZh: '结果新树变成什么样，应该改用哪种遍历拷贝？',
      questionEn: 'What shape does the copied BST take, and which traversal should be used instead?',
      optionsZh: [
        '保持完全平衡；中序最好',
        '退化成高度为 5 的歪脖右斜单链表！应改用 Pre-Order（前序）拷贝才能保留原树结构',
        '变成大顶堆',
        '左右子树互换',
      ],
      optionsEn: [
        'Stays perfectly balanced; In-Order is best',
        'Degenerates into a right-skewed linked list! Use Pre-Order traversal to preserve the original tree shape',
        'Turns into a Max-Heap',
        'Mirrors left and right subtrees',
      ],
      correctIndex: 1,
      explanationZh: 'Pre-Order 永远先插入根再插左右子树，因此能 100% 复原原来的 BST 形状！',
      explanationEn: 'Pre-Order inserts each root before its subtrees, reproducing the exact original BST structure!',
      mikeNoteZh: '这是 CSCI 60 最后一课直通 CSCI 61 平衡树/B-Tree 的神来之笔！',
      mikeNoteEn: 'This Lec 25 question directly bridges CSCI 60 into CSCI 61’s balanced trees & B-Trees!',
    },
  ],
  'w61-clinic': [
    {
      id: 'c61-1',
      tagZh: '《老友记》STL 陷阱',
      tagEn: 'Friends STL Map Trap',
      titleZh: 'map::operator[] 偷偷让 size() 变大！',
      titleEn: 'map::operator[] Silently Inserts Default Entries',
      storyZh: 'Mike 在 quiz3 模拟 output3.cpp 中给下面代码打满了 ← 注意！标记：',
      storyEn: 'Mike repeatedly flagged this exact std::map trap in quiz3 mock output3.cpp:',
      code: `map<string, int> m;
m["Ross"] = 95;
m["Monica"] = 98;
if (m["Joey"] == 100) {
  cout << "Wow!";
}
cout << m.size();`,
      questionZh: '最后打印出的 m.size() 是多少？',
      questionEn: 'What value does cout << m.size(); print?',
      optionsZh: ['2', '3（m["Joey"] 偷偷插入了 {"Joey", 0}！）', '0', '抛出 out_of_range 异常'],
      optionsEn: ['2', '3 (m["Joey"] silently inserted {"Joey", 0}!)', '0', 'Throws out_of_range'],
      correctIndex: 1,
      explanationZh: 'std::map 的 operator[] 在键不存在时会默认构造插入！只读查询必须用 m.find("Joey") != m.end()！',
      explanationEn: 'std::map::operator[] default-constructs a missing key! Always use find(k) != end() or count(k) for read-only lookups.',
      mikeNoteZh: '考试输出预测题最爱考这个陷阱，看到 m[不存在的键] 立刻警觉 size + 1！',
      mikeNoteEn: 'Exam 2 favorite trap — whenever you see m[missing_key], immediately increment size by 1!',
    },
    {
      id: 'c61-2',
      tagZh: 'Quiz 3 模拟 1 复盘',
      tagEn: 'Quiz 3 Mock Review',
      titleZh: 'multimap::equal_range 的半开区间',
      titleEn: 'Half-Open Range [first, second) in multimap::equal_range',
      storyZh: 'multimap 存了 {(1,"A"), (1,"B"), (2,"C")}，调用 auto range = mm.equal_range(1);',
      storyEn: 'Given multimap {(1,"A"), (1,"B"), (2,"C")} and auto range = mm.equal_range(1);',
      code: `auto range = mm.equal_range(1);
// range.first  points to (1, "A")
// Where does range.second point?`,
      questionZh: 'range.second 实际指向的是？',
      questionEn: 'What element does range.second point to?',
      optionsZh: [
        '(1, "B")（最后一个键为 1 的元素）',
        '(2, "C")（第一个大于 1 的元素，半开区间 [first, second)）',
        'mm.begin()',
        'nullptr',
      ],
      optionsEn: [
        '(1, "B") (last entry with key 1)',
        '(2, "C") (one past the last match — half-open range [first, second))',
        'mm.begin()',
        'nullptr',
      ],
      correctIndex: 1,
      explanationZh: 'STL 所有区间都是左闭右开 [first, second)，因此遍历写法为 for (auto it = range.first; it != range.second; ++it)！',
      explanationEn: 'All STL ranges are half-open [first, second), so iterate with for (auto it = range.first; it != range.second; ++it).',
      mikeNoteZh: 'Mike 在 Quiz 3 模拟 1 踩过一次后，专门在考前附加题总结透彻，再也没错过！',
      mikeNoteEn: 'Catching this once in Quiz 3 Mock 1 ensured Mike nailed it on Exam 2!',
    },
    {
      id: 'c61-3',
      tagZh: '《老友记》Hashing 冲突战',
      tagEn: 'Friends Double Hashing',
      titleZh: '线性探测 Clustering vs Double Hashing',
      titleEn: 'Linear Probing Clustering vs Double Hashing Step',
      storyZh: '用 h1(k) = k % 7 往表里插 14, 21（全撞在槽位 0）。改用 Double Hashing，设 h2(k) = 5 - (k % 5)。',
      storyEn: 'Inserting 14 then 21 with h1(k) = k % 7 collides at index 0. Using Double Hashing with h2(k) = 5 - (k % 5):',
      code: `// Insert k = 21:
// h1(21) = 21 % 7 = 0 (occupied by 14!)
// h2(21) = 5 - (21 % 5) = 4
// Next probe = (h1 + 1 * h2) % 7 = ?`,
      questionZh: 'Double Hashing 下，21 会跳到哪个槽位从而避开槽位 1 的拥堵？',
      questionEn: 'Which slot does Double Hashing probe next for key 21?',
      optionsZh: ['1', '4', '5', '6'],
      optionsEn: ['1', '4', '5', '6'],
      correctIndex: 1,
      explanationZh: '(0 + 1 * 4) % 7 = 4！相比线性探测死磕 0→1→2 形成聚集块，Double Hashing 一步跳去 4 有效打散拥堵！',
      explanationEn: '(0 + 1 * 4) % 7 = 4! Per-key step sizes break up primary clustering.',
      mikeNoteZh: 'Exam 2 Review P34–36 专门用 Joey, Ross, Rachel, Phoebe, Monica 名字长度考了 Double Hashing！',
      mikeNoteEn: 'Exam 2 Review P34–36 tests Double Hashing using Friends character name lengths!',
    },
    {
      id: 'c61-4',
      tagZh: 'Quiz 3 Q4 经典算账题',
      tagEn: 'Quiz 3 Q4 Cost Challenge',
      titleZh: '$5 per index change 插入排序省钱挑战',
      titleEn: '$5 per Array Write Insertion Sort Cost',
      storyZh: 'Insertion Sort 每修改一次数组槽位（右移或放回 key）收 $5。若某元素本来就比前面大，无需移动！',
      storyEn: 'Each array write (shifting right or placing key when moved) costs $5. Already-ordered elements cost $0!',
      code: `Array: [10, 20, 15]
i = 1 (key=20): 20 >= 10 -> no writes ($0)
i = 2 (key=15): shift 20 to [2] (+$5), place 15 at [1] (+$5)`,
      questionZh: '对数组 [3, 1, 2] 执行同样计费的 Insertion Sort，总共要花多少钱？',
      questionEn: 'What is the total $5-per-write Insertion Sort cost for [3, 1, 2]?',
      optionsZh: ['$10', '$15', '$20', '$25'],
      optionsEn: ['$10', '$15', '$20', '$25'],
      correctIndex: 2,
      explanationZh: 'i=1 (key=1): 3右移+$5, 1落位+$5 → [1,3,2] ($10)；i=2 (key=2): 3右移+$5, 2落位+$5 → [1,2,3] ($10)。总计 $20！',
      explanationEn: 'i=1 shifts 3 (+$5) & places 1 (+$5) → [1,3,2]; i=2 shifts 3 (+$5) & places 2 (+$5) → [1,2,3]. Total = $20!',
      mikeNoteZh: '注意判断条件 if (j + 1 != i)：已经就位的不落位不花钱！',
      mikeNoteEn: 'Remember the guard if (j + 1 != i) so unmoved elements incur $0!',
    },
  ],
  'w62-clinic': [
    {
      id: 'c62-1',
      tagZh: 'MiniLab 3 Makefile',
      tagEn: 'MiniLab 3 Makefile',
      titleZh: '增量编译到底重新编哪些文件？',
      titleEn: 'Incremental Build Dependency Graph',
      storyZh: '社交网络工程包含 main.o (依赖 main.cpp, network.h)、network.o (依赖 network.cpp, network.h, user.h)、user.o (依赖 user.cpp, user.h)。',
      storyEn: 'Targets: main.o (main.cpp, network.h), network.o (network.cpp, network.h, user.h), user.o (user.cpp, user.h).',
      code: `# You edit ONLY user.cpp (no .h headers touched)
# Then run: make`,
      questionZh: '增量编译会重新生成哪些文件？',
      questionEn: 'Which files does make rebuild?',
      optionsZh: [
        '全部重编：main.o, network.o, user.o 和可执行文件',
        '只重编 user.o，并重新链接生成最终可执行文件！',
        '只重编 main.o',
        '什么都不做',
      ],
      optionsEn: [
        'Everything: main.o, network.o, user.o, and the executable',
        'Only recompile user.o, then re-link the final executable!',
        'Only main.o',
        'Nothing',
      ],
      correctIndex: 1,
      explanationZh: '只有 user.o 依赖 user.cpp，所以 main.o 和 network.o 无需重编；但最终可执行文件依赖 user.o，因此需要重新链接！',
      explanationEn: 'Only user.o depends on user.cpp, so main.o and network.o are reused, followed by re-linking the binary.',
      mikeNoteZh: '若改的是 user.h，则依赖 user.h 的 user.o 和 network.o 都会重编！',
      mikeNoteEn: 'If you edited user.h instead, BOTH user.o and network.o would recompile!',
    },
    {
      id: 'c62-2',
      tagZh: 'MiniLab 4 Git 冲突拆弹',
      tagEn: 'MiniLab 4 Git Conflict',
      titleZh: '手动化解 Merge Conflict',
      titleEn: 'Resolving Git Merge Conflict Markers',
      storyZh: '两个分支同时改了 hello.cpp 的第 3 行，git merge 后文件出现了冲突标记：',
      storyEn: 'Two branches edited line 3 of hello.cpp, producing conflict markers after git merge:',
      code: `<<<<<<< HEAD
cout << "Hello World!" << endl;
=======
cout << "Hello CSCI 62!" << endl;
>>>>>>> feature-greeting`,
      questionZh: '如果你想保留两条输出并完成合并，正确操作步骤是？',
      questionEn: 'How do you keep BOTH lines and complete the merge cleanly?',
      optionsZh: [
        '直接 git push 强行覆盖',
        '删除 <<<, ===, >>> 三行标记、保留两行 cout，然后依次执行 git add hello.cpp 和 git commit',
        '只删掉 === 那一行就够了',
        '删除整个 .git 文件夹重来',
      ],
      optionsEn: [
        'Force push immediately with git push -f',
        'Delete the <<<, ===, >>> markers, keep both cout lines, then run git add hello.cpp and git commit',
        'Delete only the === line',
        'Delete .git and start over',
      ],
      correctIndex: 1,
      explanationZh: '冲突标记不是合法 C++ 代码！必须清理所有冲突标记行，用 git add 告知 Git 冲突已解决，再 git commit 生成合并提交。',
      explanationEn: 'Conflict markers break C++ compilation. Remove all three marker lines, stage with git add, and finalize with git commit.',
      mikeNoteZh: 'MiniLab 4 专门故意制造冲突就是为了让你不再害怕红字 CONFLICT！',
      mikeNoteEn: 'MiniLab 4 intentionally triggers a conflict so red CONFLICT output never scares you again!',
    },
    {
      id: 'c62-3',
      tagZh: 'HW8 Reflection 真实血泪史',
      tagEn: 'HW8 Reflection Real Story',
      titleZh: 'Qt MVC 红牌 & Working Directory 乌龙',
      titleEn: 'Qt MVC & Working Directory Mystery',
      storyZh: 'Mike 在 HW8 Reflection 里复盘：Qt 登录界面怎么都登不进去，查了半天网络代码全对，最后居然发现是……',
      storyEn: 'In HW8 Reflection.docx, Mike’s Qt login failed despite 100% bug-free Network C++ code:',
      code: `// Inside SocialNetworkWindow constructor:
network_.readUsers("users.txt"); // Relative path!
// Result: users_.size() stays 0!`,
      questionZh: '最常见的真凶原因以及 MVC 设计检查要点是？',
      questionEn: 'What was the real culprit, and what is the MVC rule to keep in mind?',
      optionsZh: [
        'C++ 编译器不支持 .txt 文件',
        'Qt Creator 的 Working Directory 指向了 build 目录导致找不到 users.txt；且永远不要在 Model（Network）里直接操作 ui 指针！',
        '因为文件名必须大写',
        '因为 Qt 不能读取本地文件',
      ],
      optionsEn: [
        'C++ cannot read .txt files',
        'Qt Creator’s Working Directory defaulted to build/ so relative "users.txt" failed to open; also never touch ui pointers inside the Network Model!',
        'Filenames must be uppercase',
        'Qt blocks local file I/O',
      ],
      correctIndex: 1,
      explanationZh: 'IDE 默认工作目录常在 build/Debug 下，相对路径找不到源码目录的 users.txt！记得加 !fin.is_open() 报错提示！',
      explanationEn: 'Always check if (!fin.is_open()) and verify Project → Run → Working Directory in Qt Creator!',
      mikeNoteZh: '这大概是每个 C++/Qt 程序员都一定会踩一次的经典工程坑，提前预警帮学弟学妹省下 2 小时 Debug！',
      mikeNoteEn: 'A rite-of-passage Qt bug — knowing this saves hours of debugging!',
    },
    {
      id: 'c62-4',
      tagZh: 'Module 4 AI 伦理思辨',
      tagEn: 'Module 4 AI Ethics',
      titleZh: 'COMPAS 公平性指标为什么“不可兼得”？',
      titleEn: 'Why COMPAS Fairness Definitions Mathematically Conflict',
      storyZh: '当两个群体在真实数据中的基准发生率（Base Rate）不同时，算法试图同时做到 Precision 相等且 FPR/FNR 相等。',
      storyEn: 'When two demographic groups have different base rates, ProPublica and Northpointe evaluated COMPAS using different fairness definitions:',
      code: `// ProPublica: higher False Positive Rate (FPR) for one group
// Northpointe: similar Precision (calibration) across both groups`,
      questionZh: '这个真实案例揭示了数据科学中哪条深刻的伦理与数学事实？',
      questionEn: 'What key mathematical and ethical lesson does the COMPAS case teach?',
      optionsZh: [
        '只要删掉“种族”这一列特征，模型就 100% 公平了',
        '除了极端完美预测器外，多种看似合理的公平性定义在数学上可能互相冲突；且邮编等代理特征仍会泄露敏感属性',
        '决策树天生比线性模型更公平',
        '只要 Accuracy 超过 90% 就没有伦理问题',
      ],
      optionsEn: [
        'Simply dropping the race column guarantees a 100% fair model',
        'Outside trivial/perfect predictors, competing fairness metrics (FPR vs Precision parity) cannot hold simultaneously, and proxy features like ZIP codes still leak sensitive attributes',
        'Decision Trees are inherently fairer than linear models',
        'Accuracy above 90% eliminates ethical concerns',
      ],
      correctIndex: 1,
      explanationZh: '仅删除敏感列无法消除偏差（邮编/收入等代理变量仍强相关），且不同公平性指标之间往往存在数学权衡，需要结合业务场景审慎决策！',
      explanationEn: 'Dropping sensitive columns does not stop proxy leakage (e.g., ZIP code), and fairness trade-offs require domain & ethical judgment, not just math.',
      mikeNoteZh: 'Module 4 DS Discussion 提醒我们：写代码之前，先想清楚算法会影响谁的人生。',
      mikeNoteEn: 'Module 4 DS Discussion: before deploying a model, ask whose lives its errors impact.',
    },
  ],
};

export const DebugClinic: React.FC<{ labId: 'w60-clinic' | 'w61-clinic' | 'w62-clinic' }> = ({
  labId,
}) => {
  const cases = CLINIC_DECKS[labId];
  const [idx, setIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const { recordGameLabDone } = useProgress();
  const { lang, t } = useLang();
  const isEn = lang === 'en';

  useEffect(() => {
    setIdx(0);
    setAnswers({});
  }, [labId]);

  const current = cases[idx] ?? cases[0];
  const chosen = answers[current.id];
  const answered = chosen !== undefined;
  const correctCount = cases.filter((c) => answers[c.id] === c.correctIndex).length;
  const allAnswered = cases.every((c) => answers[c.id] !== undefined);

  const choose = (optIdx: number) => {
    const next = { ...answers, [current.id]: optIdx };
    setAnswers(next);
    if (cases.every((c) => next[c.id] !== undefined)) {
      const score = cases.filter((c) => next[c.id] === c.correctIndex).length;
      const stars = score === cases.length ? 3 : score >= cases.length - 1 ? 2 : 1;
      recordGameLabDone(labId, stars);
    }
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          {cases.map((c, i) => {
            const ans = answers[c.id];
            const ok = ans === c.correctIndex;
            return (
              <button
                key={c.id}
                onClick={() => setIdx(i)}
                className={`px-3.5 py-2 rounded-xl text-xs font-semibold border transition flex items-center gap-1.5 ${
                  i === idx
                    ? 'bg-indigo-600 border-indigo-400 text-white'
                    : ans !== undefined
                    ? ok
                      ? 'bg-emerald-950/40 border-emerald-500/50 text-emerald-200'
                      : 'bg-rose-950/40 border-rose-500/50 text-rose-200'
                    : 'bg-slate-900 border-slate-800 text-slate-300 hover:border-slate-600'
                }`}
              >
                <Stethoscope className="w-3.5 h-3.5" />
                {t(`病例 #${i + 1}`, `Case #${i + 1}`)}
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-3 text-xs">
          <span className="text-slate-400">
            {t('确诊率：', 'Solved: ')}
            <strong className="text-emerald-300">
              {correctCount}/{cases.length}
            </strong>
          </span>
          <button
            onClick={() => {
              setAnswers({});
              setIdx(0);
            }}
            className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300"
          >
            <RotateCcw className="w-3.5 h-3.5" /> {t('重诊', 'Reset')}
          </button>
        </div>
      </div>

      <div className="rounded-2xl border border-slate-800 bg-slate-900/85 p-6 space-y-4">
        <div className="flex items-center gap-2 flex-wrap">
          <span className="px-2.5 py-0.5 rounded-lg bg-amber-500/20 text-amber-300 text-xs font-semibold">
            {isEn ? current.tagEn : current.tagZh}
          </span>
          <h3 className="text-lg font-bold text-white">
            {isEn ? current.titleEn : current.titleZh}
          </h3>
        </div>
        <p className="text-sm text-slate-300 leading-relaxed">
          {isEn ? current.storyEn : current.storyZh}
        </p>

        <pre className="p-4 rounded-xl bg-slate-950 border border-slate-800 font-mono text-xs text-indigo-100 overflow-x-auto leading-relaxed">
          <code>{current.code}</code>
        </pre>

        <p className="text-sm font-bold text-white pt-1">
          {isEn ? current.questionEn : current.questionZh}
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
          {(isEn ? current.optionsEn : current.optionsZh).map((opt, oi) => {
            let cls = 'bg-slate-950/70 border-slate-800 text-slate-200 hover:border-indigo-400';
            if (answered) {
              if (oi === current.correctIndex) {
                cls = 'bg-emerald-500/20 border-emerald-400 text-emerald-100';
              } else if (oi === chosen) {
                cls = 'bg-rose-500/20 border-rose-400 text-rose-100';
              }
            }
            return (
              <button
                key={oi}
                onClick={() => choose(oi)}
                className={`text-left p-3.5 rounded-xl border text-sm transition ${cls}`}
              >
                <span className="font-mono text-xs opacity-60 mr-2">
                  {String.fromCharCode(65 + oi)}.
                </span>
                {opt}
              </button>
            );
          })}
        </div>

        {answered && (
          <div className="space-y-3 pt-2">
            <div
              className={`p-4 rounded-xl border text-sm ${
                chosen === current.correctIndex
                  ? 'bg-emerald-950/35 border-emerald-500/40 text-emerald-100'
                  : 'bg-rose-950/35 border-rose-500/40 text-rose-100'
              }`}
            >
              <div className="font-bold mb-1">
                {chosen === current.correctIndex
                  ? t('✓ 精准确诊！', '✓ Spot-On Diagnosis!')
                  : t('✗ 诊断偏差，看看原因：', '✗ Not quite — here’s why:')}
              </div>
              <p className="text-slate-200 leading-relaxed">
                {isEn ? current.explanationEn : current.explanationZh}
              </p>
            </div>
            <div className="p-3.5 rounded-xl bg-amber-950/20 border border-amber-500/30 text-xs text-amber-200 flex items-center gap-2">
              <Sparkles className="w-4 h-4 shrink-0 text-amber-400" />
              <span>
                {t('Mike 学长批注：', 'Mike’s Tip: ')}
                {isEn ? current.mikeNoteEn : current.mikeNoteZh}
              </span>
            </div>
            {idx < cases.length - 1 && (
              <button
                onClick={() => setIdx((i) => i + 1)}
                className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold transition"
              >
                {t('下一病例 →', 'Next Case →')}
              </button>
            )}
          </div>
        )}

        {allAnswered && (
          <div className="p-4 rounded-xl bg-indigo-950/40 border border-indigo-400/40 flex items-center gap-2 text-sm text-indigo-100 font-semibold">
            <CheckCircle2 className="w-5 h-5 text-emerald-400" />
            {t(
              `本诊所全部 ${cases.length} 个病例已复盘完毕！得分 ${correctCount}/${cases.length}，已计入进度！`,
              `All ${cases.length} cases reviewed! Score: ${correctCount}/${cases.length} recorded!`
            )}
          </div>
        )}
      </div>
    </div>
  );
};
