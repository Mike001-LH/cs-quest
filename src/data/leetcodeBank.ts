import type { CourseId } from '../types';

export type LeetDifficulty = 'Easy' | 'Medium' | 'Hard';

export interface LeetCodeProblem {
  number: number;
  slug: string;
  titleZh: string;
  titleEn: string;
  difficulty: LeetDifficulty;
  course: CourseId;
  unitId: string;
  tags: string[];
  /** Explains the exact link back to the CSCI 60 / 61 / 62 unit concept */
  whyMatchZh: string;
  whyMatchEn: string;
  /** Gentle pseudocode / intuition hint before revealing the code */
  hintZh: string;
  hintEn: string;
  timeComplexity: string;
  spaceComplexity: string;
  /** Clean, idiomatic C++11 reference solution */
  cppSolution: string;
}

export const LEETCODE_BANK: LeetCodeProblem[] = [
  // =========================================================================
  // CSCI 60 · OOP, Pointers, Dynamic Arrays, Linked Lists & STL (12 problems)
  // =========================================================================
  {
    number: 1603,
    slug: 'design-parking-system',
    titleZh: '设计停车系统',
    titleEn: 'Design Parking System',
    difficulty: 'Easy',
    course: 'csci60',
    unitId: '60-u1',
    tags: ['Class', 'Encapsulation', 'Constructor'],
    whyMatchZh: '直接对应 CSCI 60 Unit 1「Class 封装、私有成员变量与类不变式」——和讲义里的 Wallet 类几乎一模一样！',
    whyMatchEn: 'Directly drills CSCI 60 Unit 1 Class encapsulation, private state, and class invariants — just like our Wallet class!',
    hintZh: '把大、中、小三种车位剩余数量存成 private 数组 `slots_[4]`（下标 1,2,3）；`addCar(carType)` 先判断 `slots_[carType] > 0`，够就减 1 返回 true，否则返回 false！',
    hintEn: 'Store remaining counts in a private array `slots_[4]` (indices 1..3); in `addCar(t)`, if `slots_[t] > 0`, decrement and return true, else false.',
    timeComplexity: 'O(1)',
    spaceComplexity: 'O(1)',
    cppSolution: `class ParkingSystem {
private:
  int slots_[4]; // slots_[1]=big, [2]=medium, [3]=small
public:
  ParkingSystem(int big, int medium, int small)
      : slots_{0, big, medium, small} {}

  bool addCar(int carType) {
    if (slots_[carType] > 0) {
      --slots_[carType];
      return true;
    }
    return false;
  }
};`,
  },
  {
    number: 1,
    slug: 'two-sum',
    titleZh: '两数之和',
    titleEn: 'Two Sum',
    difficulty: 'Easy',
    course: 'csci60',
    unitId: '60-u1',
    tags: ['Array', 'Hash Table'],
    whyMatchZh: 'LeetCode 第一题入门热身！练熟 C++ `std::vector` 遍历与 `std::unordered_map` 查表思维。',
    whyMatchEn: 'The classic LeetCode #1 warm-up! Practices `std::vector` indexing and `std::unordered_map` complement lookups.',
    hintZh: '遍历数组时，对每个 `nums[i]` 计算还差多少 `need = target - nums[i]`；查一下 `need` 之前出现过没（存进 `unordered_map<int, int>` 记录 值->下标），出现过直接返回两个下标！',
    hintEn: 'For each `nums[i]`, compute `need = target - nums[i]`. If `need` is already in an `unordered_map` (`value -> index`), return `{seen[need], i}`; otherwise record `seen[nums[i]] = i`.',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(n)',
    cppSolution: `class Solution {
public:
  vector<int> twoSum(vector<int>& nums, int target) {
    unordered_map<int, int> seen;
    for (int i = 0; i < (int)nums.size(); ++i) {
      int need = target - nums[i];
      if (seen.count(need)) return {seen[need], i};
      seen[nums[i]] = i;
    }
    return {};
  }
};`,
  },
  {
    number: 344,
    slug: 'reverse-string',
    titleZh: '反转字符串',
    titleEn: 'Reverse String',
    difficulty: 'Easy',
    course: 'csci60',
    unitId: '60-u2',
    tags: ['Two Pointers', 'In-Place'],
    whyMatchZh: '对应 CSCI 60 Unit 2「原地内存修改与双指针直觉」——不准新开数组，O(1) 空间原地交换！',
    whyMatchEn: 'Drills CSCI 60 Unit 2 in-place memory mutation and two-pointer traversal in O(1) extra space.',
    hintZh: '放两个下标 `l = 0` 和 `r = s.size() - 1`；只要 `l < r`，就交换 `s[l]` 和 `s[r]`，然后 `l++`、`r--` 往中间靠拢！',
    hintEn: 'Place `l = 0` and `r = s.size() - 1`. While `l < r`, `swap(s[l++], s[r--])`.',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(1)',
    cppSolution: `class Solution {
public:
  void reverseString(vector<char>& s) {
    int l = 0, r = (int)s.size() - 1;
    while (l < r) {
      swap(s[l++], s[r--]);
    }
  }
};`,
  },
  {
    number: 283,
    slug: 'move-zeroes',
    titleZh: '移动零',
    titleEn: 'Move Zeroes',
    difficulty: 'Easy',
    course: 'csci60',
    unitId: '60-u2',
    tags: ['Two Pointers', 'Array'],
    whyMatchZh: '强化 CSCI 60 部分填充数组（Partially-Filled Array）的慢指针写入位置（`writeIdx`）思维！',
    whyMatchEn: 'Strengthens the partially-filled array `writeIdx` invariant from CSCI 60.',
    hintZh: '维护慢指针 `w = 0` 表示下一个非零元素该放的位置；快指针 `r` 扫一遍数组，只要 `nums[r] != 0` 就把它和 `nums[w]` 交换并 `w++`！',
    hintEn: 'Maintain a slow write index `w = 0`. Scan with `r`: whenever `nums[r] != 0`, swap `nums[w++]` with `nums[r]`.',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(1)',
    cppSolution: `class Solution {
public:
  void moveZeroes(vector<int>& nums) {
    int w = 0;
    for (int r = 0; r < (int)nums.size(); ++r) {
      if (nums[r] != 0) swap(nums[w++], nums[r]);
    }
  }
};`,
  },
  {
    number: 26,
    slug: 'remove-duplicates-from-sorted-array',
    titleZh: '删除有序数组中的重复项',
    titleEn: 'Remove Duplicates from Sorted Array',
    difficulty: 'Easy',
    course: 'csci60',
    unitId: '60-u2',
    tags: ['Two Pointers', 'Partially-Filled Array'],
    whyMatchZh: '完美还原 CSCI 60「部分填充数组维护有效长度 `size_`」模式：返回去重后的新长度 k！',
    whyMatchEn: 'Pure CSCI 60 partially-filled array pattern: compact unique elements in-place and return the active count `k`.',
    hintZh: '`w = 1` 指向下一个不重复元素要填入的位置；从 `i = 1` 开始扫，只要 `nums[i] != nums[w - 1]` 就写进 `nums[w++]`！',
    hintEn: 'Start `w = 1`. Scan `i = 1..n-1`: whenever `nums[i] != nums[w - 1]`, write `nums[w++] = nums[i]`.',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(1)',
    cppSolution: `class Solution {
public:
  int removeDuplicates(vector<int>& nums) {
    if (nums.empty()) return 0;
    int w = 1;
    for (int i = 1; i < (int)nums.size(); ++i) {
      if (nums[i] != nums[w - 1]) nums[w++] = nums[i];
    }
    return w;
  }
};`,
  },
  {
    number: 380,
    slug: 'insert-delete-getrandom-o1',
    titleZh: 'O(1) 时间插入、删除和获取随机元素',
    titleEn: 'Insert Delete GetRandom O(1)',
    difficulty: 'Medium',
    course: 'csci60',
    unitId: '60-u3',
    tags: ['Dynamic Array', 'Hash Table', 'Bag O(1) Erase'],
    whyMatchZh: '直接考到 CSCI 60 Bag 容器的经典绝招：**无序数组 O(1) 删除 = 把末尾元素挪过来覆盖被删位置再 `pop_back()`**！',
    whyMatchEn: 'Directly tests CSCI 60’s classic Bag trick: O(1) unordered array erase by overwriting with `back()` and calling `pop_back()`!',
    hintZh: '用 `vector<int> vals` 存元素（支持 O(1) 随机访问），再配一个 `unordered_map<int, int> pos` 记每个值在数组里的下标；删除 `val` 时，把 `vals.back()` 搬到 `pos[val]`，更新它的下标，再 `pop_back()`！',
    hintEn: 'Store values in `vector<int> vals` + `unordered_map<int, int> pos` (`val -> idx`). To erase `val`, move `vals.back()` into `pos[val]`, update its map entry, and `pop_back()`!',
    timeComplexity: 'O(1) avg',
    spaceComplexity: 'O(n)',
    cppSolution: `class RandomizedSet {
  vector<int> vals_;
  unordered_map<int, int> pos_;
public:
  bool insert(int val) {
    if (pos_.count(val)) return false;
    pos_[val] = (int)vals_.size();
    vals_.push_back(val);
    return true;
  }
  bool remove(int val) {
    if (!pos_.count(val)) return false;
    int idx = pos_[val];
    int last = vals_.back();
    vals_[idx] = last;
    pos_[last] = idx;
    vals_.pop_back();
    pos_.erase(val);
    return true;
  }
  int getRandom() {
    return vals_[rand() % vals_.size()];
  }
};`,
  },
  {
    number: 206,
    slug: 'reverse-linked-list',
    titleZh: '反转链表',
    titleEn: 'Reverse Linked List',
    difficulty: 'Easy',
    course: 'csci60',
    unitId: '60-u4',
    tags: ['Linked List', 'Pointers', 'Recursion'],
    whyMatchZh: 'CSCI 60 Unit 4 单链表穿针引线必刷第一题！练透「改 `curr->next` 之前必须先存 `nextTemp` 防断链」！',
    whyMatchEn: 'The #1 CSCI 60 Unit 4 linked-list wiring drill! Practices saving `nextTemp` before flipping `curr->next` so the list never breaks.',
    hintZh: '三指针迭代：`prev = nullptr, curr = head`。循环里三步：① `nxt = curr->next;` ② `curr->next = prev;` ③ `prev = curr; curr = nxt;`！',
    hintEn: 'Three pointers (`prev = nullptr`, `curr = head`): save `nxt = curr->next`, flip `curr->next = prev`, advance `prev = curr; curr = nxt`.',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(1)',
    cppSolution: `class Solution {
public:
  ListNode* reverseList(ListNode* head) {
    ListNode* prev = nullptr;
    ListNode* curr = head;
    while (curr != nullptr) {
      ListNode* nxt = curr->next; // 1. save rest of list
      curr->next = prev;          // 2. reverse arrow
      prev = curr;                // 3. advance prev & curr
      curr = nxt;
    }
    return prev;
  }
};`,
  },
  {
    number: 21,
    slug: 'merge-two-sorted-lists',
    titleZh: '合并两个有序链表',
    titleEn: 'Merge Two Sorted Lists',
    difficulty: 'Easy',
    course: 'csci60',
    unitId: '60-u4',
    tags: ['Linked List', 'Dual-Track Merge', 'Dummy Node'],
    whyMatchZh: '跟 CSCI 60 HW9 `Parity` 奇偶双轨有序链表归并核心逻辑一模一样！顺便掌握超优雅的哑元头节点（Dummy Head）技巧！',
    whyMatchEn: 'Exact match for CSCI 60 HW9’s dual sorted-list merge (`Parity`), plus the ultra-clean Dummy Head pattern!',
    hintZh: '在栈上建一个假头 `ListNode dummy(0);` 配尾指针 `tail = &dummy;`。循环比较 `l1->val` 和 `l2->val`，把较小的挂到 `tail->next` 并推进；循环结束把剩下那条非空链直接整段挂上去！',
    hintEn: 'Use a stack `ListNode dummy(0)` and `tail = &dummy`. Attach the smaller of `l1`/`l2` to `tail->next`, advance, then attach whichever list remains!',
    timeComplexity: 'O(n + m)',
    spaceComplexity: 'O(1)',
    cppSolution: `class Solution {
public:
  ListNode* mergeTwoLists(ListNode* l1, ListNode* l2) {
    ListNode dummy(0);
    ListNode* tail = &dummy;
    while (l1 && l2) {
      if (l1->val <= l2->val) { tail->next = l1; l1 = l1->next; }
      else                    { tail->next = l2; l2 = l2->next; }
      tail = tail->next;
    }
    tail->next = l1 ? l1 : l2;
    return dummy.next;
  }
};`,
  },
  {
    number: 203,
    slug: 'remove-linked-list-elements',
    titleZh: '移除链表元素',
    titleEn: 'Remove Linked List Elements',
    difficulty: 'Easy',
    course: 'csci60',
    unitId: '60-u4',
    tags: ['Linked List', 'Safe Delete', 'Dummy Node'],
    whyMatchZh: '实战演练 CSCI 60「连续删除头节点 + 安全 `delete temp` 防内存泄漏」的边界考验！',
    whyMatchEn: 'Directly tests deleting head/consecutive nodes safely without Use-After-Free or leaks!',
    hintZh: '建 `dummy.next = head` 让“删头节点”和“删中间节点”完全统一！只要 `curr->next->val == val`，就保存 `temp = curr->next`，跳过它 `curr->next = temp->next`，再 `delete temp;`！',
    hintEn: 'Attach `dummy.next = head` so head deletion works identically to middle deletion. Save `temp`, relink `curr->next = temp->next`, then `delete temp;`!',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(1)',
    cppSolution: `class Solution {
public:
  ListNode* removeElements(ListNode* head, int val) {
    ListNode dummy(0);
    dummy.next = head;
    ListNode* curr = &dummy;
    while (curr->next) {
      if (curr->next->val == val) {
        ListNode* temp = curr->next;
        curr->next = temp->next;
        delete temp;
      } else {
        curr = curr->next;
      }
    }
    return dummy.next;
  }
};`,
  },
  {
    number: 141,
    slug: 'linked-list-cycle',
    titleZh: '环形链表',
    titleEn: 'Linked List Cycle',
    difficulty: 'Easy',
    course: 'csci60',
    unitId: '60-u4',
    tags: ['Linked List', 'Fast & Slow Pointers'],
    whyMatchZh: '指针判空守卫（`fast && fast->next`）与龟兔赛跑双指针的经典入门必刷题！',
    whyMatchEn: 'Classic pointer null-guard (`fast && fast->next`) and Floyd’s Tortoise & Hare cycle check!',
    hintZh: '慢指针每次走 1 步，快指针每次走 2 步；只要操场有环，跑得快的兔子一定会在环里套圈追上乌龟（`slow == fast`）！记得先检查 `fast && fast->next` 避免空指针解引用！',
    hintEn: 'Advance `slow` by 1 and `fast` by 2 while `fast && fast->next`. If there is a cycle, they MUST collide (`slow == fast`)!',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(1)',
    cppSolution: `class Solution {
public:
  bool hasCycle(ListNode* head) {
    ListNode *slow = head, *fast = head;
    while (fast && fast->next) {
      slow = slow->next;
      fast = fast->next->next;
      if (slow == fast) return true;
    }
    return false;
  }
};`,
  },
  {
    number: 242,
    slug: 'valid-anagram',
    titleZh: '有效的字母异位词',
    titleEn: 'Valid Anagram',
    difficulty: 'Easy',
    course: 'csci60',
    unitId: '60-u5',
    tags: ['STL', 'Frequency Counting', 'String'],
    whyMatchZh: '对应 CSCI 60 Unit 5「STL 容器与字符频次统计」——用 26 格频次数组比排序 O(n log n) 更快！',
    whyMatchEn: 'Applies CSCI 60 Unit 5 frequency counting — a 26-slot array beats O(n log n) sorting in O(n) time!',
    hintZh: '长度不等直接返回 false；开 `int cnt[26] = {0};`，扫 `s` 给对应字母 +1，扫 `t` 给对应字母 -1，最后检查是不是全为 0！',
    hintEn: 'If lengths differ, return false. Increment `cnt[c - \'a\']` for `s`, decrement for `t`, then verify every bucket is 0.',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(1)',
    cppSolution: `class Solution {
public:
  bool isAnagram(string s, string t) {
    if (s.size() != t.size()) return false;
    int cnt[26] = {0};
    for (char c : s) ++cnt[c - 'a'];
    for (char c : t) if (--cnt[c - 'a'] < 0) return false;
    return true;
  }
};`,
  },
  {
    number: 49,
    slug: 'group-anagrams',
    titleZh: '字母异位词分组',
    titleEn: 'Group Anagrams',
    difficulty: 'Medium',
    course: 'csci60',
    unitId: '60-u5',
    tags: ['STL', 'unordered_map', 'std::sort'],
    whyMatchZh: '综合运用 CSCI 60 Unit 5 的 `std::sort`、`std::unordered_map<string, vector<string>>` 与 `const&` 零拷贝遍历！',
    whyMatchEn: 'Combines CSCI 60 Unit 5’s `std::sort`, `unordered_map<string, vector<string>>`, and `const&` range-for loops!',
    hintZh: '把每个单词拷贝一份排序当“指纹键”（例如 `"eat"`、`"tea"` 排序后都是 `"aet"`），放进 `unordered_map<string, vector<string>>` 对应的桶里！',
    hintEn: 'Sort a copy of each word to form its canonical key (e.g. `"eat"` & `"tea"` -> `"aet"`) and push into `groups[key]`.',
    timeComplexity: 'O(n · k log k)',
    spaceComplexity: 'O(n · k)',
    cppSolution: `class Solution {
public:
  vector<vector<string>> groupAnagrams(vector<string>& strs) {
    unordered_map<string, vector<string>> groups;
    for (const string& s : strs) {
      string key = s;
      sort(key.begin(), key.end());
      groups[key].push_back(s);
    }
    vector<vector<string>> res;
    for (auto& kv : groups) res.push_back(move(kv.second));
    return res;
  }
};`,
  },

  // =========================================================================
  // CSCI 61 · Stacks, Queues, Trees, BST, Heaps, B-Trees/Maps, Hashing, Dijkstra (14 problems)
  // =========================================================================
  {
    number: 20,
    slug: 'valid-parentheses',
    titleZh: '有效的括号',
    titleEn: 'Valid Parentheses',
    difficulty: 'Easy',
    course: 'csci61',
    unitId: '61-u1',
    tags: ['Stack', 'LIFO'],
    whyMatchZh: 'CSCI 61 Unit 1 栈（LIFO）最经典的教科书级入门题！牢记弹出前先检查 `!st.empty()`！',
    whyMatchEn: 'The quintessential CSCI 61 Unit 1 LIFO Stack problem! Always guard `!st.empty()` before calling `top()`!',
    hintZh: '遇到左括号 `(`/`[`/`{` 就把它对应的**右括号**压栈；遇到右括号时检查栈非空且 `st.top() == c`，弹栈；最后检查 `st.empty()`！',
    hintEn: 'Push the expected closing bracket on `(`, `[`, `{`. On a closing bracket, verify `!st.empty() && st.top() == c`, pop, and ensure `st.empty()` at the end!',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(n)',
    cppSolution: `class Solution {
public:
  bool isValid(string s) {
    stack<char> st;
    for (char c : s) {
      if (c == '(') st.push(')');
      else if (c == '[') st.push(']');
      else if (c == '{') st.push('}');
      else {
        if (st.empty() || st.top() != c) return false;
        st.pop();
      }
    }
    return st.empty();
  }
};`,
  },
  {
    number: 150,
    slug: 'evaluate-reverse-polish-notation',
    titleZh: '逆波兰表达式求值',
    titleEn: 'Evaluate Reverse Polish Notation',
    difficulty: 'Medium',
    course: 'csci61',
    unitId: '61-u1',
    tags: ['Stack', 'Postfix'],
    whyMatchZh: '100% 原汁原味对应 CSCI 61 Unit 1 讲义与 Live Coding 的 Postfix 求值（先弹 `right` 再弹 `left`）！',
    whyMatchEn: '100% direct match for CSCI 61 Unit 1’s Postfix Evaluator (pop `right` first, then `left`!)!',
    hintZh: '遇到数字用 `stoi` 压栈；遇到 `+ - * /` 先弹 `right`、再弹 `left`，把 `left op right` 压回栈中！',
    hintEn: 'Push `stoi(tok)` for numbers; on `+ - * /`, pop `right`, then pop `left`, and push `left op right`.',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(n)',
    cppSolution: `class Solution {
public:
  int evalRPN(vector<string>& tokens) {
    stack<long long> st;
    for (const string& tok : tokens) {
      if (tok == "+" || tok == "-" || tok == "*" || tok == "/") {
        long long right = st.top(); st.pop();
        long long left  = st.top(); st.pop();
        if (tok == "+") st.push(left + right);
        else if (tok == "-") st.push(left - right);
        else if (tok == "*") st.push(left * right);
        else st.push(left / right);
      } else {
        st.push(stoll(tok));
      }
    }
    return (int)st.top();
  }
};`,
  },
  {
    number: 622,
    slug: 'design-circular-queue',
    titleZh: '设计循环队列',
    titleEn: 'Design Circular Queue',
    difficulty: 'Medium',
    course: 'csci61',
    unitId: '61-u1',
    tags: ['Queue', 'Circular Array', 'Modulo %'],
    whyMatchZh: '直接验收 CSCI 61 Unit 1 的循环数组队列 `(rear + 1) % cap` + 独立 `size_` 计数器！',
    whyMatchEn: 'Directly verifies CSCI 61 Unit 1’s Circular Queue with `(rear + 1) % cap` and explicit `size_`!',
    hintZh: '维护 `front_`, `size_`, `cap_`：队尾有效元素下标就是 `(front_ + size_ - 1) % cap_`，新元素插入下标是 `(front_ + size_) % cap_`！',
    hintEn: 'Track `front_`, `size_`, and `cap_`: insertion index is `(front_ + size_) % cap_`, and `Rear()` sits at `(front_ + size_ - 1) % cap_`!',
    timeComplexity: 'O(1)',
    spaceComplexity: 'O(k)',
    cppSolution: `class MyCircularQueue {
  vector<int> data_;
  int front_ = 0, size_ = 0, cap_;
public:
  MyCircularQueue(int k) : data_(k), cap_(k) {}
  bool enQueue(int value) {
    if (isFull()) return false;
    data_[(front_ + size_) % cap_] = value;
    ++size_;
    return true;
  }
  bool deQueue() {
    if (isEmpty()) return false;
    front_ = (front_ + 1) % cap_;
    --size_;
    return true;
  }
  int Front() { return isEmpty() ? -1 : data_[front_]; }
  int Rear()  { return isEmpty() ? -1 : data_[(front_ + size_ - 1) % cap_]; }
  bool isEmpty() { return size_ == 0; }
  bool isFull()  { return size_ == cap_; }
};`,
  },
  {
    number: 1823,
    slug: 'find-the-winner-of-the-circular-game',
    titleZh: '找出游戏的获胜者（击鼓传花）',
    titleEn: 'Find the Winner of the Circular Game',
    difficulty: 'Medium',
    course: 'csci61',
    unitId: '61-u1',
    tags: ['Queue', 'Hot Potato', 'Simulation'],
    whyMatchZh: '就是 CSCI 61 课堂经典「Hot Potato 击鼓传花」约瑟夫环原题！用队列模拟“出队再回队尾”！',
    whyMatchEn: 'Literally CSCI 61’s famous “Hot Potato” Josephus problem! Simulate passing the potato by dequeue + re-enqueue!',
    hintZh: '把 `1..n` 全部入队；只要队列人数 > 1，就把前 `k - 1` 个人依次 `pop` 再 `push` 回队尾，然后把第 `k` 个人永久 `pop` 淘汰！',
    hintEn: 'Push `1..n` into a queue. While `q.size() > 1`, rotate `k - 1` times (`q.push(q.front()); q.pop();`), then permanently `q.pop()` the k-th player!',
    timeComplexity: 'O(n · k)',
    spaceComplexity: 'O(n)',
    cppSolution: `class Solution {
public:
  int findTheWinner(int n, int k) {
    queue<int> q;
    for (int i = 1; i <= n; ++i) q.push(i);
    while (q.size() > 1) {
      for (int step = 1; step < k; ++step) {
        q.push(q.front());
        q.pop();
      }
      q.pop(); // eliminate k-th friend!
    }
    return q.front();
  }
};`,
  },
  {
    number: 94,
    slug: 'binary-tree-inorder-traversal',
    titleZh: '二叉树的中序遍历',
    titleEn: 'Binary Tree Inorder Traversal',
    difficulty: 'Easy',
    course: 'csci61',
    unitId: '61-u2',
    tags: ['Binary Tree', 'In-Order', 'Recursion'],
    whyMatchZh: '对应 CSCI 61 Unit 2「四大树遍历」——中序（左 → 根 → 右）对 BST 输出严格升序！',
    whyMatchEn: 'Drills CSCI 61 Unit 2’s 4 tree traversals — In-order (Left -> Root -> Right) yields sorted keys on any BST!',
    hintZh: '写一个辅助递归函数 `dfs(node, res)`：空则返回 → 递归左子树 → `res.push_back(node->val)` → 递归右子树！',
    hintEn: 'Helper `dfs(node, res)`: base case `!node`, recurse left, push `node->val`, recurse right.',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(h)',
    cppSolution: `class Solution {
  void dfs(TreeNode* node, vector<int>& res) {
    if (!node) return;
    dfs(node->left, res);
    res.push_back(node->val);
    dfs(node->right, res);
  }
public:
  vector<int> inorderTraversal(TreeNode* root) {
    vector<int> res;
    dfs(root, res);
    return res;
  }
};`,
  },
  {
    number: 102,
    slug: 'binary-tree-level-order-traversal',
    titleZh: '二叉树的层序遍历',
    titleEn: 'Binary Tree Level Order Traversal',
    difficulty: 'Medium',
    course: 'csci61',
    unitId: '61-u2',
    tags: ['Binary Tree', 'Queue', 'BFS'],
    whyMatchZh: '对应 CSCI 61 Unit 2「用 Queue 实现 Level-Order 按层遍历」，也是图 BFS 的完美热身！',
    whyMatchEn: 'Practices CSCI 61 Unit 2’s Queue-driven Level-Order traversal — the exact bridge to Graph BFS!',
    hintZh: '每轮外层 `while (!q.empty())` 开头先锁死当前层节点数 `int sz = q.size();`，内层循环正好弹出 `sz` 个节点并把它们的非空左右孩子入队！',
    hintEn: 'Snapshot `int sz = q.size();` at the start of each level, loop `sz` times pushing children, and collect that level’s values!',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(n)',
    cppSolution: `class Solution {
public:
  vector<vector<int>> levelOrder(TreeNode* root) {
    vector<vector<int>> res;
    if (!root) return res;
    queue<TreeNode*> q;
    q.push(root);
    while (!q.empty()) {
      int sz = (int)q.size();
      vector<int> level;
      for (int i = 0; i < sz; ++i) {
        TreeNode* u = q.front(); q.pop();
        level.push_back(u->val);
        if (u->left)  q.push(u->left);
        if (u->right) q.push(u->right);
      }
      res.push_back(move(level));
    }
    return res;
  }
};`,
  },
  {
    number: 98,
    slug: 'validate-binary-search-tree',
    titleZh: '验证二叉搜索树',
    titleEn: 'Validate Binary Search Tree',
    difficulty: 'Medium',
    course: 'csci61',
    unitId: '61-u2',
    tags: ['BST', 'Invariant', 'Recursion'],
    whyMatchZh: '专治 CSCI 61 Unit 2 最大误区：BST 不是只比较直接左右孩子，而是**整棵左子树 < 根 < 整棵右子树**！',
    whyMatchEn: 'Targets CSCI 61 Unit 2’s #1 misconception: BST requires the ENTIRE left subtree < root < ENTIRE right subtree!',
    hintZh: '递归时往下传递允许区间 `(low, high)`（用 `long long` 防止 `INT_MIN/INT_MAX` 边界溢出）：走左子树收紧上界 `high = node->val`，走右子树收紧下界 `low = node->val`！',
    hintEn: 'Pass `(low, high)` bounds as `long long`: left child must stay in `(low, node->val)`, right child in `(node->val, high)`.',
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(h)',
    cppSolution: `class Solution {
  bool valid(TreeNode* node, long long lo, long long hi) {
    if (!node) return true;
    if (node->val <= lo || node->val >= hi) return false;
    return valid(node->left, lo, node->val) &&
           valid(node->right, node->val, hi);
  }
public:
  bool isValidBST(TreeNode* root) {
    return valid(root, LLONG_MIN, LLONG_MAX);
  }
};`,
  },
  {
    number: 450,
    slug: 'delete-node-in-a-bst',
    titleZh: '删除二叉搜索树中的节点',
    titleEn: 'Delete Node in a BST',
    difficulty: 'Medium',
    course: 'csci61',
    unitId: '61-u2',
    tags: ['BST', '3-Case Delete', 'In-Order Successor'],
    whyMatchZh: '100% 命中 CSCI 61 Unit 2 压轴考点：**BST 三态删除 & Case 3 找右子树最小接班人替换**！',
    whyMatchEn: '100% direct match for CSCI 61 Unit 2’s centerpiece: 3-Case BST Deletion with In-Order Successor!',
    hintZh: '找到目标节点后：① 缺左孩返右孩；② 缺右孩返左孩；③ 双孩子 → 找 `root->right` 最左下节点 `succ`，把 `succ->val` 抄到 `root->val`，再递归删除右子树里的 `succ->val`！',
    hintEn: 'Once found: (1) `!left` -> return right; (2) `!right` -> return left; (3) find leftmost `succ` in `root->right`, copy `succ->val`, recursively delete `succ->val` from right!',
    timeComplexity: 'O(h)',
    spaceComplexity: 'O(h)',
    cppSolution: `class Solution {
public:
  TreeNode* deleteNode(TreeNode* root, int key) {
    if (!root) return nullptr;
    if (key < root->val)      root->left  = deleteNode(root->left, key);
    else if (key > root->val) root->right = deleteNode(root->right, key);
    else {
      if (!root->left)  return root->right;
      if (!root->right) return root->left;
      TreeNode* succ = root->right;
      while (succ->left) succ = succ->left;
      root->val = succ->val;
      root->right = deleteNode(root->right, succ->val);
    }
    return root;
  }
};`,
  },
  {
    number: 215,
    slug: 'kth-largest-element-in-an-array',
    titleZh: '数组中的第 K 个最大元素',
    titleEn: 'Kth Largest Element in an Array',
    difficulty: 'Medium',
    course: 'csci61',
    unitId: '61-u3',
    tags: ['Heap', 'Priority Queue', 'Top-K'],
    whyMatchZh: 'CSCI 61 Unit 3 堆（Priority Queue）最高频面试题！体验“用大小为 K 的小顶堆维护前 K 大”！',
    whyMatchEn: 'The most famous CSCI 61 Unit 3 Heap interview problem: maintain a size-K Min-Heap to track the K largest items in O(n log k)!',
    hintZh: '建一个 C++ 小顶堆 `priority_queue<int, vector<int>, greater<int>> pq;`；每塞一个数进去，如果 `pq.size() > k` 就把最小的堆顶 `pop()` 踢掉——最后堆顶就是第 K 大！',
    hintEn: 'Keep a Min-Heap of max size `k`: push each number, and if `pq.size() > k`, pop the smallest. At the end, `pq.top()` is the K-th largest!',
    timeComplexity: 'O(n log k)',
    spaceComplexity: 'O(k)',
    cppSolution: `class Solution {
public:
  int findKthLargest(vector<int>& nums, int k) {
    priority_queue<int, vector<int>, greater<int>> minHeap;
    for (int x : nums) {
      minHeap.push(x);
      if ((int)minHeap.size() > k) minHeap.pop();
    }
    return minHeap.top();
  }
};`,
  },
  {
    number: 1094,
    slug: 'car-pooling',
    titleZh: '拼车（同源：最少火车站台调度）',
    titleEn: 'Car Pooling (Interval / Platform Scheduling)',
    difficulty: 'Medium',
    course: 'csci61',
    unitId: '61-u3',
    tags: ['Greedy', 'Sweep Line', 'Min-Heap'],
    whyMatchZh: 'CSCI 61 Unit 3 经典「Minimum Train Platforms 最少火车站台」的免费 LeetCode 姐妹题！一样的时间轴事件扫描思想！',
    whyMatchEn: 'Free LeetCode sibling of CSCI 61 Unit 3’s Minimum Train Platforms — identical timeline sweep / Min-Heap scheduling logic!',
    hintZh: '把每段行程拆成两个事件：`{from, +num}`（上车）和 `{to, -num}`（下车，先下后上！），按地点排序后一路累加车上当前人数，看会不会超过 `capacity`！',
    hintEn: 'Split each trip into `{from, +num}` and `{to, -num}` (note negative sorts before positive at ties = drop off before pickup!), sort, and sweep checking `cur <= capacity`!',
    timeComplexity: 'O(n log n)',
    spaceComplexity: 'O(n)',
    cppSolution: `class Solution {
public:
  bool carPooling(vector<vector<int>>& trips, int capacity) {
    vector<pair<int, int>> events;
    for (const auto& t : trips) {
      events.push_back({t[1], +t[0]}); // pick up
      events.push_back({t[2], -t[0]}); // drop off (sorts before + at same stop!)
    }
    sort(events.begin(), events.end());
    int onboard = 0;
    for (const auto& ev : events) {
      onboard += ev.second;
      if (onboard > capacity) return false;
    }
    return true;
  }
};`,
  },
  {
    number: 23,
    slug: 'merge-k-sorted-lists',
    titleZh: '合并 K 个升序链表',
    titleEn: 'Merge k Sorted Lists',
    difficulty: 'Hard',
    course: 'csci61',
    unitId: '61-u3',
    tags: ['Heap', 'Linked List', 'Boss Challenge'],
    whyMatchZh: 'CSCI 60 链表 + CSCI 61 最小堆的完美合体 Hard Boss 题！把 K 条链表的头放进小顶堆每次 O(log k) 弹出最小值！',
    whyMatchEn: 'Epic Hard boss uniting CSCI 60 Linked Lists + CSCI 61 Min-Heaps: always extract the smallest list head in O(log k)!',
    hintZh: '用自定义比较器建 `ListNode*` 小顶堆，先把 K 条非空链表的头节点入堆；每次弹出最小节点 `u` 接到结果链表尾，若 `u->next` 非空就把 `u->next` 推进堆！',
    hintEn: 'Push each non-null list head into a Min-Heap keyed by `node->val`. Pop min `u`, append to tail, and push `u->next` if non-null!',
    timeComplexity: 'O(N log k)',
    spaceComplexity: 'O(k)',
    cppSolution: `class Solution {
public:
  ListNode* mergeKLists(vector<ListNode*>& lists) {
    auto cmp = [](ListNode* a, ListNode* b) { return a->val > b->val; };
    priority_queue<ListNode*, vector<ListNode*>, decltype(cmp)> pq(cmp);
    for (ListNode* h : lists) if (h) pq.push(h);

    ListNode dummy(0), *tail = &dummy;
    while (!pq.empty()) {
      ListNode* u = pq.top(); pq.pop();
      tail->next = u;
      tail = u;
      if (u->next) pq.push(u->next);
    }
    return dummy.next;
  }
};`,
  },
  {
    number: 729,
    slug: 'my-calendar-i',
    titleZh: '我的日程安排表 I',
    titleEn: 'My Calendar I',
    difficulty: 'Medium',
    course: 'csci61',
    unitId: '61-u4',
    tags: ['Ordered Map', 'Balanced Tree', 'lower_bound'],
    whyMatchZh: '实战体会 CSCI 61 Unit 4 有序平衡树 `std::map` 的独家杀手锏：`lower_bound()` O(log n) 找相邻区间！',
    whyMatchEn: 'Showcases CSCI 61 Unit 4’s ordered `std::map` superpower: O(log n) neighbor lookup via `lower_bound()`!',
    hintZh: '用 `map<int, int> booked` 存 `start -> end`。插入 `[s, e)` 时用 `auto it = booked.lower_bound(s)` 找到右边第一个日程检查 `it->first < e`，再看前一个日程 `prev(it)->second > s` 是否重叠！',
    hintEn: 'Store `start -> end` in `std::map`. Query `it = booked.lower_bound(s)`: check overlap with `it` (`it->first < e`) and with `prev(it)` (`prev->second > s`)!',
    timeComplexity: 'O(log n)',
    spaceComplexity: 'O(n)',
    cppSolution: `class MyCalendar {
  map<int, int> booked_; // start -> end
public:
  bool book(int start, int end) {
    auto it = booked_.lower_bound(start);
    if (it != booked_.end() && it->first < end) return false;
    if (it != booked_.begin() && prev(it)->second > start) return false;
    booked_[start] = end;
    return true;
  }
};`,
  },
  {
    number: 706,
    slug: 'design-hashmap',
    titleZh: '设计哈希映射',
    titleEn: 'Design HashMap',
    difficulty: 'Easy',
    course: 'csci61',
    unitId: '61-u5',
    tags: ['Hashing', 'Separate Chaining'],
    whyMatchZh: '亲手实现 CSCI 61 Unit 5 的拉链法哈希表（Separate Chaining）：`key % BUCKETS` + 桶内冲突遍历！',
    whyMatchEn: 'Build CSCI 61 Unit 5’s Separate Chaining HashMap from scratch with `key % BUCKETS`!',
    hintZh: '选一个质数桶数量（如 `1009`）开 `vector<list<pair<int,int>>> buckets_(1009)`，`put/get/remove` 都先定位到 `buckets_[key % 1009]` 再扫描该短链！',
    hintEn: 'Allocate `1009` (prime!) buckets of `list<pair<int, int>>`. Hash via `key % 1009`, then scan only that short bucket chain!',
    timeComplexity: 'O(1) avg',
    spaceComplexity: 'O(n + B)',
    cppSolution: `class MyHashMap {
  static const int B = 1009;
  vector<list<pair<int, int>>> buckets_;
public:
  MyHashMap() : buckets_(B) {}
  void put(int key, int value) {
    auto& chain = buckets_[key % B];
    for (auto& kv : chain) {
      if (kv.first == key) { kv.second = value; return; }
    }
    chain.push_back({key, value});
  }
  int get(int key) {
    for (const auto& kv : buckets_[key % B])
      if (kv.first == key) return kv.second;
    return -1;
  }
  void remove(int key) {
    auto& chain = buckets_[key % B];
    for (auto it = chain.begin(); it != chain.end(); ++it) {
      if (it->first == key) { chain.erase(it); return; }
    }
  }
};`,
  },
  {
    number: 912,
    slug: 'sort-an-array',
    titleZh: '排序数组（手写 Merge Sort）',
    titleEn: 'Sort an Array (Hand-Coded Merge Sort)',
    difficulty: 'Medium',
    course: 'csci61',
    unitId: '61-u5',
    tags: ['Sorting', 'Merge Sort', 'Divide & Conquer'],
    whyMatchZh: '要求不调 `std::sort`，亲自写出 CSCI 61 Unit 5 稳定且最坏 O(n log n) 的归并排序（Merge Sort）！',
    whyMatchEn: 'Implement CSCI 61 Unit 5’s guaranteed O(n log n) Stable Merge Sort without calling `std::sort`!',
    hintZh: '分治三步：① 切成 `[l..mid]` 和 `[mid+1..r]` 分别递归排好；② 双指针把两段有序子数组合并进临时数组 `tmp`；③ 拷回原数组！',
    hintEn: 'Divide at `mid = l + (r - l) / 2`, sort both halves recursively, merge sorted halves into `tmp`, and copy back!',
    timeComplexity: 'O(n log n)',
    spaceComplexity: 'O(n)',
    cppSolution: `class Solution {
  void mergeSort(vector<int>& a, vector<int>& tmp, int l, int r) {
    if (l >= r) return;
    int mid = l + (r - l) / 2;
    mergeSort(a, tmp, l, mid);
    mergeSort(a, tmp, mid + 1, r);
    int i = l, j = mid + 1, k = l;
    while (i <= mid && j <= r) tmp[k++] = (a[i] <= a[j]) ? a[i++] : a[j++];
    while (i <= mid) tmp[k++] = a[i++];
    while (j <= r)   tmp[k++] = a[j++];
    for (int p = l; p <= r; ++p) a[p] = tmp[p];
  }
public:
  vector<int> sortArray(vector<int>& nums) {
    vector<int> tmp(nums.size());
    mergeSort(nums, tmp, 0, (int)nums.size() - 1);
    return nums;
  }
};`,
  },
  {
    number: 743,
    slug: 'network-delay-time',
    titleZh: '网络延迟时间（经典 Dijkstra）',
    titleEn: 'Network Delay Time (Canonical Dijkstra)',
    difficulty: 'Medium',
    course: 'csci61',
    unitId: '61-u5',
    tags: ['Graph', 'Dijkstra', 'Min-Heap'],
    whyMatchZh: 'LeetCode 最标准的小顶堆 Dijkstra 模板题！跟我们 CSCI 61 Unit 5 Live Coding 代码几乎完全一致！',
    whyMatchEn: 'The gold-standard Min-Heap Dijkstra problem on LeetCode — matches our CSCI 61 Unit 5 Live Coding walkthrough directly!',
    hintZh: '建邻接表 `adj[u].push_back({v, w})`；从起点 `k` 跑小顶堆 Dijkstra，记得 `if (d > dist[u]) continue;`；最后取所有 `dist[1..n]` 的最大值（若有 `INF` 说明有节点不可达，返回 -1）！',
    hintEn: 'Build adjacency list, run Min-Heap Dijkstra from `k` (skip stale entries `d > dist[u]`), and return `max(dist[1..n])` or `-1` if any is `INF`!',
    timeComplexity: 'O((V + E) log V)',
    spaceComplexity: 'O(V + E)',
    cppSolution: `class Solution {
public:
  int networkDelayTime(vector<vector<int>>& times, int n, int k) {
    using P = pair<int, int>;
    vector<vector<P>> adj(n + 1);
    for (const auto& e : times) adj[e[0]].push_back({e[1], e[2]});

    const int INF = 1e9;
    vector<int> dist(n + 1, INF);
    priority_queue<P, vector<P>, greater<P>> pq;
    dist[k] = 0; pq.push({0, k});

    while (!pq.empty()) {
      P top = pq.top(); pq.pop();
      int d = top.first, u = top.second;
      if (d > dist[u]) continue;
      for (const P& edge : adj[u]) {
        int v = edge.first, w = edge.second;
        if (dist[u] + w < dist[v]) {
          dist[v] = dist[u] + w;
          pq.push({dist[v], v});
        }
      }
    }
    int ans = 0;
    for (int i = 1; i <= n; ++i) {
      if (dist[i] == INF) return -1;
      ans = max(ans, dist[i]);
    }
    return ans;
  }
};`,
  },

  // =========================================================================
  // CSCI 62 · Social Graphs, Digraphs/DAG, OOP Systems, ML Geometry, RSA Math (10 problems)
  // =========================================================================
  {
    number: 547,
    slug: 'number-of-provinces',
    titleZh: '省份数量（社交圈连通分量）',
    titleEn: 'Number of Provinces (Connected Components)',
    difficulty: 'Medium',
    course: 'csci62',
    unitId: '62-u1',
    tags: ['Graph', 'DFS / BFS', 'Connected Components'],
    whyMatchZh: '就是 CSCI 62 社交网络项目里的 `Network::groups()` 找独立好友圈数量原题！',
    whyMatchEn: 'Directly mirrors `Network::groups()` from the CSCI 62 Social Network project — counting connected components!',
    hintZh: '维护 `visited[n]`；遍历每个城市 `i`，只要 `!visited[i]` 就把省份数 `ans++`，并用 DFS/BFS 把与 `i` 连通的整片朋友圈全部标为 `visited`！',
    hintEn: 'Loop `i = 0..n-1`: whenever `!visited[i]`, increment `provinces` and DFS/BFS to mark everyone in that component!',
    timeComplexity: 'O(n²)',
    spaceComplexity: 'O(n)',
    cppSolution: `class Solution {
  void dfs(int u, const vector<vector<int>>& g, vector<bool>& vis) {
    vis[u] = true;
    for (int v = 0; v < (int)g.size(); ++v) {
      if (g[u][v] == 1 && !vis[v]) dfs(v, g, vis);
    }
  }
public:
  int findCircleNum(vector<vector<int>>& isConnected) {
    int n = (int)isConnected.size(), count = 0;
    vector<bool> vis(n, false);
    for (int i = 0; i < n; ++i) {
      if (!vis[i]) { ++count; dfs(i, isConnected, vis); }
    }
    return count;
  }
};`,
  },
  {
    number: 785,
    slug: 'is-graph-bipartite',
    titleZh: '判断二分图（红蓝双色染色）',
    titleEn: 'Is Graph Bipartite? (2-Coloring)',
    difficulty: 'Medium',
    course: 'csci62',
    unitId: '62-u1',
    tags: ['Graph', 'BFS', 'Bipartite'],
    whyMatchZh: '直接对应 CSCI 62 Unit 1 图论考点「Bipartite 二分图红蓝交替染色」！注意图可能不连通！',
    whyMatchEn: 'Direct match for CSCI 62 Unit 1’s Bipartite 2-Coloring BFS/DFS — remember to loop over all components!',
    hintZh: '颜色数组 `color(n, 0)`（1 红 / -1 蓝）；对每个未染色的点启动 BFS 染 1，它的每个邻居必须染 `-color[u]`，如果邻居已染且颜色相同就立刻返回 false！',
    hintEn: 'Use `color(n, 0)` (`1` vs `-1`). For every uncolored node, BFS coloring neighbors `-color[u]`; any same-color edge returns false!',
    timeComplexity: 'O(V + E)',
    spaceComplexity: 'O(V)',
    cppSolution: `class Solution {
public:
  bool isBipartite(vector<vector<int>>& graph) {
    int n = (int)graph.size();
    vector<int> color(n, 0);
    for (int i = 0; i < n; ++i) {
      if (color[i] != 0) continue;
      queue<int> q; q.push(i); color[i] = 1;
      while (!q.empty()) {
        int u = q.front(); q.pop();
        for (int v : graph[u]) {
          if (color[v] == 0) { color[v] = -color[u]; q.push(v); }
          else if (color[v] == color[u]) return false;
        }
      }
    }
    return true;
  }
};`,
  },
  {
    number: 207,
    slug: 'course-schedule',
    titleZh: '课程表（有向图三色判环！）',
    titleEn: 'Course Schedule (3-Color Cycle Detection!)',
    difficulty: 'Medium',
    course: 'csci62',
    unitId: '62-u1',
    tags: ['Digraph', '3-Color DFS', 'Cycle Detection'],
    whyMatchZh: '100% 精准命中 CSCI 62 Unit 1 有向图三色判环（0 未访 / 1 正在栈中 / 2 已完成）！',
    whyMatchEn: '100% exact match for CSCI 62 Unit 1’s 3-Color Directed Cycle Detection (`0 / 1 / 2`)!',
    hintZh: '按先修边建有向邻接表，跑 3 色 DFS：当前节点设 `color[u] = 1`，遇到 `color[v] == 1` 说明撞上祖先构成死循环直接返回 false，探索完毕设为 `2`！',
    hintEn: 'Build directed adjacency list and run 3-color DFS: mark `color[u] = 1`, return false if any neighbor has `color[v] == 1`, then mark `2` when done!',
    timeComplexity: 'O(V + E)',
    spaceComplexity: 'O(V + E)',
    cppSolution: `class Solution {
  bool hasCycle(int u, const vector<vector<int>>& adj, vector<int>& color) {
    color[u] = 1; // on active DFS recursion stack
    for (int v : adj[u]) {
      if (color[v] == 1) return true;
      if (color[v] == 0 && hasCycle(v, adj, color)) return true;
    }
    color[u] = 2; // completely finished
    return false;
  }
public:
  bool canFinish(int numCourses, vector<vector<int>>& prerequisites) {
    vector<vector<int>> adj(numCourses);
    for (const auto& p : prerequisites) adj[p[1]].push_back(p[0]);
    vector<int> color(numCourses, 0);
    for (int i = 0; i < numCourses; ++i) {
      if (color[i] == 0 && hasCycle(i, adj, color)) return false;
    }
    return true;
  }
};`,
  },
  {
    number: 210,
    slug: 'course-schedule-ii',
    titleZh: '课程表 II（拓扑排序！）',
    titleEn: 'Course Schedule II (Topological Sort!)',
    difficulty: 'Medium',
    course: 'csci62',
    unitId: '62-u1',
    tags: ['Digraph', 'Topological Sort', 'Kahn BFS'],
    whyMatchZh: '紧接 #207，直接考 CSCI 62 Unit 1 的**拓扑排序（Topological Sort）**：输出一份合法的修课顺序！',
    whyMatchEn: 'Follow-up to #207 directly drilling CSCI 62 Unit 1’s Topological Sort using Kahn’s in-degree-0 queue!',
    hintZh: '统计每门课的入度 `indeg[v]`；把所有 `indeg == 0`（无先修要求）的课入队；每弹出一门课就把它后续课入度 -1，减到 0 就入队；若最终排出的课数 `< numCourses` 说明有环返回空！',
    hintEn: 'Count `indeg[v]`, enqueue all `indeg == 0` courses, decrement neighbors on dequeue, and push any that hit 0. If `order.size() < numCourses`, a cycle exists!',
    timeComplexity: 'O(V + E)',
    spaceComplexity: 'O(V + E)',
    cppSolution: `class Solution {
public:
  vector<int> findOrder(int numCourses, vector<vector<int>>& prerequisites) {
    vector<vector<int>> adj(numCourses);
    vector<int> indeg(numCourses, 0);
    for (const auto& p : prerequisites) {
      adj[p[1]].push_back(p[0]);
      ++indeg[p[0]];
    }
    queue<int> q;
    for (int i = 0; i < numCourses; ++i) if (indeg[i] == 0) q.push(i);

    vector<int> order;
    while (!q.empty()) {
      int u = q.front(); q.pop();
      order.push_back(u);
      for (int v : adj[u]) if (--indeg[v] == 0) q.push(v);
    }
    return (int)order.size() == numCourses ? order : vector<int>{};
  }
};`,
  },
  {
    number: 355,
    slug: 'design-twitter',
    titleZh: '设计推特（社交网络动态流！）',
    titleEn: 'Design Twitter (Social Network Feed!)',
    difficulty: 'Medium',
    course: 'csci62',
    unitId: '62-u2',
    tags: ['OOP Design', 'Social Network', 'Heap'],
    whyMatchZh: '简直就是 CSCI 62 社交网络项目（Users + Friends + Posts + Timeline Feed）的 LeetCode 浓缩版！',
    whyMatchEn: 'A mini LeetCode version of the CSCI 62 Social Network capstone (Users, Follows, Posts & News Feed)!',
    hintZh: '用 `unordered_map<int, unordered_set<int>> following` 存关注图，`unordered_map<int, vector<pair<int,int>>> tweets` 存带自增时间戳的推文；`getNewsFeed` 用大顶堆合并自己与关注好友的最新 10 条推文！',
    hintEn: 'Track follows with `unordered_map<int, unordered_set<int>>` and timestamped tweets per user; pull the 10 most recent tweets across self + followed users via a Max-Heap!',
    timeComplexity: 'O(F log F + 10 log F)',
    spaceComplexity: 'O(U + T)',
    cppSolution: `class Twitter {
  int tick_ = 0;
  unordered_map<int, unordered_set<int>> follows_;
  unordered_map<int, vector<pair<int, int>>> posts_;
public:
  void postTweet(int userId, int tweetId) {
    posts_[userId].push_back({++tick_, tweetId});
  }
  void follow(int followerId, int followeeId) {
    if (followerId != followeeId) follows_[followerId].insert(followeeId);
  }
  void unfollow(int followerId, int followeeId) {
    follows_[followerId].erase(followeeId);
  }
  vector<int> getNewsFeed(int userId) {
    priority_queue<pair<int, int>> pq;
    auto pushUser = [&](int uid) {
      const auto& v = posts_[uid];
      for (int i = max(0, (int)v.size() - 10); i < (int)v.size(); ++i) pq.push(v[i]);
    };
    pushUser(userId);
    for (int f : follows_[userId]) pushUser(f);
    vector<int> res;
    while (!pq.empty() && res.size() < 10) {
      res.push_back(pq.top().second); pq.pop();
    }
    return res;
  }
};`,
  },
  {
    number: 1472,
    slug: 'design-browser-history',
    titleZh: '设计浏览器历史记录（MVC 状态导航）',
    titleEn: 'Design Browser History (UI Navigation Model)',
    difficulty: 'Medium',
    course: 'csci62',
    unitId: '62-u3',
    tags: ['OOP Design', 'Model State', 'Navigation'],
    whyMatchZh: '对应 CSCI 62 Unit 3 Qt 桌面应用里“点好友主页层层进入 + 返回上一页”的 Model 导航状态管理！',
    whyMatchEn: 'Mirrors CSCI 62 Unit 3’s Qt SocialNetworkWindow profile navigation history & clean Model state separation!',
    hintZh: '用 `vector<string> hist_` + 当前指针 `cur_` + 有效长度 `len_`：`visit(url)` 直接截断前进历史并写进 `hist_[++cur_]`，更新 `len_ = cur_ + 1`；`back/forward` 只需 O(1) 夹逼下标！',
    hintEn: 'Keep `vector<string> hist_`, `cur_`, and `len_`. `visit` overwrites `++cur_` and sets `len_ = cur_ + 1`; `back`/`forward` clamp `cur_` in O(1)!',
    timeComplexity: 'O(1)',
    spaceComplexity: 'O(n)',
    cppSolution: `class BrowserHistory {
  vector<string> hist_;
  int cur_ = 0, len_ = 1;
public:
  BrowserHistory(string homepage) { hist_.push_back(homepage); }
  void visit(string url) {
    ++cur_;
    if (cur_ < (int)hist_.size()) hist_[cur_] = url;
    else hist_.push_back(url);
    len_ = cur_ + 1; // truncate forward history
  }
  string back(int steps) {
    cur_ = max(0, cur_ - steps);
    return hist_[cur_];
  }
  string forward(int steps) {
    cur_ = min(len_ - 1, cur_ + steps);
    return hist_[cur_];
  }
};`,
  },
  {
    number: 973,
    slug: 'k-closest-points-to-origin',
    titleZh: '最接近原点的 K 个点（KNN 分类器核心！）',
    titleEn: 'K Closest Points to Origin (KNN Classifier Core!)',
    difficulty: 'Medium',
    course: 'csci62',
    unitId: '62-u4',
    tags: ['KNN / ML', 'Geometry', 'Heap'],
    whyMatchZh: '这就是 CSCI 62 Unit 4 机器学习 **K-Nearest Neighbors（KNN）分类器**底层寻找最近 K 个邻居的核心算法！',
    whyMatchEn: 'Literally the core nearest-neighbor search powering CSCI 62 Unit 4’s KNN Machine Learning classifier!',
    hintZh: '比较欧氏距离时不需要开根号（直接比 `x² + y²` 避免浮点误差）！用大小为 K 的大顶堆保留距离最小的 K 个点，总时间 O(n log k)！',
    hintEn: 'Compare squared distance `x*x + y*y` (no `sqrt` needed!) and keep the K smallest in a size-K Max-Heap in O(n log k)!',
    timeComplexity: 'O(n log k)',
    spaceComplexity: 'O(k)',
    cppSolution: `class Solution {
public:
  vector<vector<int>> kClosest(vector<vector<int>>& points, int k) {
    priority_queue<pair<long long, int>> maxHeap; // {distSq, index}
    for (int i = 0; i < (int)points.size(); ++i) {
      long long d = 1LL * points[i][0] * points[i][0] +
                    1LL * points[i][1] * points[i][1];
      maxHeap.push({d, i});
      if ((int)maxHeap.size() > k) maxHeap.pop();
    }
    vector<vector<int>> res;
    while (!maxHeap.empty()) {
      res.push_back(points[maxHeap.top().second]);
      maxHeap.pop();
    }
    return res;
  }
};`,
  },
  {
    number: 50,
    slug: 'powx-n',
    titleZh: 'Pow(x, n)（快速幂前置！）',
    titleEn: 'Pow(x, n) (Fast Exponentiation by Squaring)',
    difficulty: 'Medium',
    course: 'csci62',
    unitId: '62-u5',
    tags: ['Math', 'Fast Exponentiation', 'RSA Prep'],
    whyMatchZh: 'CSCI 62 Unit 5 RSA 加密 `modPow` 的直接前置算法！掌握 O(log n) 平方求幂并小心 `INT_MIN` 负数溢出！',
    whyMatchEn: 'Direct prerequisite to CSCI 62 Unit 5’s RSA `modPow`! Masters O(log n) binary exponentiation + `INT_MIN` overflow safety!',
    hintZh: '先把 `int n` 转成 `long long exp = n` 防止 `-INT_MIN` 溢出；若 `exp < 0` 则 `x = 1/x, exp = -exp`；循环中二进制最低位为 1 就乘进答案，同时 `x *= x, exp >>= 1`！',
    hintEn: 'Promote `n` to `long long exp` (guards `-INT_MIN` overflow!). If `exp < 0`, invert `x` and negate `exp`. Loop squaring `x` and shifting `exp >>= 1`!',
    timeComplexity: 'O(log n)',
    spaceComplexity: 'O(1)',
    cppSolution: `class Solution {
public:
  double myPow(double x, int n) {
    long long exp = n;
    if (exp < 0) { x = 1.0 / x; exp = -exp; }
    double ans = 1.0;
    while (exp > 0) {
      if (exp & 1) ans *= x;
      x *= x;
      exp >>= 1;
    }
    return ans;
  }
};`,
  },
  {
    number: 372,
    slug: 'super-pow',
    titleZh: '超级次方（RSA 模幂运算实战！）',
    titleEn: 'Super Pow (Modular Exponentiation for RSA!)',
    difficulty: 'Medium',
    course: 'csci62',
    unitId: '62-u5',
    tags: ['Cryptography', 'RSA Math', 'Modulo'],
    whyMatchZh: '直接练习 CSCI 62 Unit 5 RSA 密码学的核心数学：`a^b mod 1337`（超大指数下的每步取模防溢出）！',
    whyMatchEn: 'Directly drills CSCI 62 Unit 5 RSA math: computing `a^b mod 1337` for gigantic exponents without overflow!',
    hintZh: '利用同余拆分：`a^123 = (a^12)^10 * a^3 (mod 1337)`！从左到右扫描数字数组 `b`，每一步算 `ans = modPow(ans, 10) * modPow(a, digit) % 1337`！',
    hintEn: 'Use modular identity `a^123 = (a^12)^10 * a^3 (mod 1337)`. Fold left-to-right over digits in `b` using `modPow`!',
    timeComplexity: 'O(|b|)',
    spaceComplexity: 'O(1)',
    cppSolution: `class Solution {
  static const int MOD = 1337;
  int modPow(int a, int k) {
    a %= MOD;
    int res = 1;
    while (k > 0) {
      if (k & 1) res = (res * a) % MOD;
      a = (a * a) % MOD;
      k >>= 1;
    }
    return res;
  }
public:
  int superPow(int a, vector<int>& b) {
    int ans = 1;
    for (int digit : b) {
      ans = (modPow(ans, 10) * modPow(a, digit)) % MOD;
    }
    return ans;
  }
};`,
  },
  {
    number: 190,
    slug: 'reverse-bits',
    titleZh: '颠倒二进制位（底层位运算）',
    titleEn: 'Reverse Bits (Low-Level Bitwise Order)',
    difficulty: 'Easy',
    course: 'csci62',
    unitId: '62-u5',
    tags: ['Bit Manipulation', 'Systems'],
    whyMatchZh: '呼应 CSCI 62 Unit 5 底层内存字节序（Little-Endian）与二进制位操作（`& 1`、`<<`、`>>`）！',
    whyMatchEn: 'Reinforces CSCI 62 Unit 5’s low-level binary & endianness fluency (`& 1`, `<<`, `>>`)!',
    hintZh: '循环精确跑 32 次：每次把结果左移 1 位腾空位，再把 `n` 的最低位 `n & 1` 填进去，然后 `n >>= 1`！',
    hintEn: 'Loop exactly 32 times: shift `res <<= 1`, OR in `n & 1`, and shift `n >>= 1`!',
    timeComplexity: 'O(1)',
    spaceComplexity: 'O(1)',
    cppSolution: `class Solution {
public:
  uint32_t reverseBits(uint32_t n) {
    uint32_t res = 0;
    for (int i = 0; i < 32; ++i) {
      res = (res << 1) | (n & 1);
      n >>= 1;
    }
    return res;
  }
};`,
  },
];

export function getLeetCodeByUnit(unitId: string): LeetCodeProblem[] {
  return LEETCODE_BANK.filter((p) => p.unitId === unitId);
}
