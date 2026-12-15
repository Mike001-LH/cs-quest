import type { LiveCodeWalkthrough } from './liveCodeTypes';

export const LIVE_CODE_60: Record<string, LiveCodeWalkthrough> = {
  '60-u1': {
    unitId: '60-u1',
    fileName: 'bank_account.cpp',
    language: 'cpp',
    titleZh: '基于 Mike 的 4-bank/bank汉化.cpp 从零写起：BankAccount 类封装',
    titleEn: 'Based on Mike’s 4-bank/bank汉化.cpp: Building BankAccount from Blank File',
    goalZh: '直接取材自你 CSCI 60 课上的 BankAccount（下方可直接点开 90 行中文批注原版 `bank汉化.cpp` 对照！）——从 0 行写满构造函数、private 封装、deposit/withdraw 与 g++ 运行！',
    goalEn: 'Modeled directly on Mike’s real CSCI 60 BankAccount class (`4-bank/bank汉化.cpp`, viewable directly below!) — build constructors, private state, deposit/withdraw & run with g++!',
    pseudocodeRecap: `BLUEPRINT BankAccount (from Mike's 4-bank/bank汉化.cpp):
  HIDDEN owner (string), balance (double, invariant: NEVER negative!)
  CONSTRUCTOR(owner, initial): set owner & protect balance >= 0
  ACTION deposit(amt): add if amt > 0
  ACTION withdraw(amt): subtract if amt <= balance, return true/false
MAIN: create account("Mike", 100.0), deposit 50, test overdraft 200 (fail) & withdraw 80 (ok)`,
    steps: [
      {
        stepTitleZh: '第 1 步：搭好 C++ 程序的“门框”与总入口 main()',
        stepTitleEn: 'Step 1: Build the C++ Program Frame & Entry Point main()',
        explainZh: '打开一个空白文件，不要慌！任何 C++ 程序第一步都是引入工具箱（`#include <iostream>` 打印文字、`#include <string>` 处理姓名），然后写下总入口 `int main() { return 0; }`。',
        explainEn: 'Starting from a blank file is easy: import `<iostream>` for printing and `<string>` for names, then write `int main() { return 0; }` as the entry door.',
        code: `#include <iostream>
#include <string>

int main() {
  std::cout << "BankAccount Demo Ready!\\n";
  return 0;
}`,
        tokenNotes: [
          {
            token: '#include <iostream>',
            zh: '预处理指令：把标准输入输出工具箱搬进来，这样才能使用 std::cout 打印文字。',
            en: 'Preprocessor directive: imports the standard I/O stream library so we can use std::cout.',
          },
          {
            token: 'int main()',
            zh: '程序唯一启动入口，操作系统运行程序时永远从这里第 1 行开始。',
            en: 'The mandatory entry point where the OS starts executing your program.',
          },
          {
            token: 'std::cout << ...',
            zh: '把右边的内容像水流一样送到控制台屏幕（\\n 表示换行）。',
            en: 'Sends data into the standard console output stream (\\n prints a newline).',
          },
          {
            token: 'return 0;',
            zh: '告诉操作系统“程序正常结束，没有出错”（0 代表成功）。',
            en: 'Signals to the OS that the program finished cleanly with exit code 0.',
          },
        ],
        trapZh: '每一条 C++ 语句结尾必须写英文分号 ;（#include 这一行除外！），漏分号是新手最常见的编译报错。',
        trapEn: 'Every C++ statement must end with a semicolon ; (except #include preprocessor lines!).',
      },
      {
        stepTitleZh: '第 2 步：把伪代码翻译成 BankAccount 蓝图与 private 保险柜',
        stepTitleEn: 'Step 2: Translate Pseudocode into class BankAccount & private Vault',
        explainZh: '对照你原文件 `4-bank/bank汉化.cpp` 的设计，把户主姓名 `owner_` 与余额 `balance_` 锁进 `private:`，防止外部代码写出 `acct.balance_ = -999;` 破坏余额不变式！',
        explainEn: 'Matching Mike’s `4-bank/bank汉化.cpp`, lock `owner_` and `balance_` inside `private:` so external code can never corrupt the balance to negative!',
        code: `#include <iostream>
#include <string>

class BankAccount {
private:
  std::string owner_;
  double balance_;  // Class invariant: balance_ >= 0.0

public:
  // Constructors & methods coming next!
};

int main() {
  std::cout << "BankAccount Demo Ready!\\n";
  return 0;
}`,
        tokenNotes: [
          {
            token: 'class BankAccount { ... };',
            zh: '定义一个名为 BankAccount 的自定义类型蓝图。注意右大括号后面必须有一个分号 ;！',
            en: 'Defines a new user-defined type blueprint. Notice the required semicolon after };!',
          },
          {
            token: 'private:',
            zh: '私有区域：只有 BankAccount 自己内部的函数能碰这里的变量，外部一律禁止直接修改。',
            en: 'Private access: only BankAccount’s own methods can touch these variables.',
          },
          {
            token: 'balance_',
            zh: '末尾下划线是工程惯例，一眼区分“类成员变量”和“普通局部变量”。',
            en: 'Trailing underscore cleanly distinguishes member fields from local parameters.',
          },
        ],
        trapZh: 'class 右大括号后面的分号 `};` 非常容易忘写！忘了会导致后面报错一大串。',
        trapEn: 'Forgetting the trailing semicolon after `};` at the end of a class definition triggers confusing errors on the next line.',
      },
      {
        stepTitleZh: '第 3 步：写构造函数（成员初始化列表）与只读 const getter',
        stepTitleEn: 'Step 3: Add Constructor (Initializer List) & const Getters',
        explainZh: '账户开户时绝不能留随机垃圾值！用成员初始化列表安全初始化 `owner_` 和 `balance_`，再写带 `const` 承诺的只读查询函数 `balance()` 和 `owner()`。',
        explainEn: 'Never leave uninitialized garbage! Use a member initializer list to protect `balance_ >= 0`, plus `const`-qualified read-only getters.',
        code: `#include <iostream>
#include <string>

class BankAccount {
private:
  std::string owner_;
  double balance_;  // Class invariant: balance_ >= 0.0

public:
  BankAccount(const std::string& owner = "Guest", double initial = 0.0)
      : owner_(owner), balance_(initial >= 0.0 ? initial : 0.0) {}

  std::string owner() const { return owner_; }
  double balance() const    { return balance_; }
};

int main() {
  std::cout << "BankAccount Demo Ready!\\n";
  return 0;
}`,
        tokenNotes: [
          {
            token: 'const std::string& owner',
            zh: '常引用传字符串：零拷贝又只读安全，是 C++ 传对象的默认黄金写法！',
            en: 'Const reference for string parameter: zero-copy speed plus read-only safety.',
          },
          {
            token: ': owner_(owner), balance_(...)',
            zh: '成员初始化列表：进入函数体之前直接初始化字段，高效且地道。',
            en: 'Member initializer list: initializes fields directly on construction.',
          },
          {
            token: 'double balance() const',
            zh: '函数末尾的 const 是“只读契约”：保证绝不修改对象，以后传 const BankAccount& 也能安全调用。',
            en: 'Trailing const guarantees read-only access so `const BankAccount&` references can call it.',
          },
        ],
        trapZh: '创建 0 参默认对象必须写 `BankAccount a;` 绝不能写 `BankAccount a();`（后者是 Most Vexing Parse 函数声明陷阱）！',
        trapEn: 'Default-construct with `BankAccount a;`, NEVER `BankAccount a();` (Most Vexing Parse)!',
      },
      {
        stepTitleZh: '第 4 步：实现存款 deposit() 与取款 withdraw() 防透支校验',
        stepTitleEn: 'Step 4: Implement deposit() & Overdraft-Safe withdraw()',
        explainZh: '把伪代码里的存取款逻辑翻译成 C++：`withdraw()` 取款前校验 `amount > 0 && amount <= balance_`，严防账户余额变成负数！',
        explainEn: 'Translate our pseudocode into `deposit()` and `withdraw()`, enforcing `balance_ >= 0.0` on every transaction.',
        code: `#include <iostream>
#include <string>

class BankAccount {
private:
  std::string owner_;
  double balance_;

public:
  BankAccount(const std::string& owner = "Guest", double initial = 0.0)
      : owner_(owner), balance_(initial >= 0.0 ? initial : 0.0) {}

  std::string owner() const { return owner_; }
  double balance() const    { return balance_; }

  void deposit(double amount) {
    if (amount > 0.0) balance_ += amount;
  }

  bool withdraw(double amount) {
    if (amount > 0.0 && amount <= balance_) {
      balance_ -= amount;
      return true;
    }
    return false;
  }
};

int main() {
  std::cout << "BankAccount Demo Ready!\\n";
  return 0;
}`,
        tokenNotes: [
          {
            token: 'void',
            zh: '返回类型 void 表示“只执行存款动作，不返回任何数值”。',
            en: 'void means this function performs an action and returns no value.',
          },
          {
            token: 'bool',
            zh: '布尔类型，返回 true（取款成功）或 false（余额不足，拒绝透支）。',
            en: 'Boolean type returning true (approved) or false (overdraft declined).',
          },
        ],
      },
      {
        stepTitleZh: '第 5 步：在 main() 创建账户对象、测试存取款并用 g++ 跑通！',
        stepTitleEn: 'Step 5: Test BankAccount in main() & Compile with g++!',
        explainZh: '现在回到 `main()` 造出账户 `acct("Mike", 100.0)`，测试存 50、试图透支 200 被拦截、正常取 80 成功！跑完后顺手点开下方 Mike 的原版 `bank汉化.cpp`（90 行批注）做完整对照！',
        explainEn: 'Instantiate `acct("Mike", 100.0)` in `main()`, test deposit, overdraft refusal, and valid withdrawal — then click Mike’s 90-line annotated `bank汉化.cpp` right below to compare!',
        code: `#include <iostream>
#include <string>

class BankAccount {
private:
  std::string owner_;
  double balance_;

public:
  BankAccount(const std::string& owner = "Guest", double initial = 0.0)
      : owner_(owner), balance_(initial >= 0.0 ? initial : 0.0) {}

  std::string owner() const { return owner_; }
  double balance() const    { return balance_; }

  void deposit(double amount) {
    if (amount > 0.0) balance_ += amount;
  }

  bool withdraw(double amount) {
    if (amount > 0.0 && amount <= balance_) {
      balance_ -= amount;
      return true;
    }
    return false;
  }
};

int main() {
  BankAccount acct("Mike", 100.0);
  acct.deposit(50.0);
  std::cout << acct.owner() << " after deposit: $" << acct.balance() << "\\n";

  bool ok1 = acct.withdraw(200.0);
  std::cout << "Withdraw $200? " << (ok1 ? "YES" : "NO") << "\\n";

  bool ok2 = acct.withdraw(80.0);
  std::cout << "Withdraw $80?  " << (ok2 ? "YES" : "NO")
            << ", Remaining: $" << acct.balance() << "\\n";
  return 0;
}`,
        tokenNotes: [
          {
            token: 'BankAccount acct("Mike", 100.0);',
            zh: '在栈内存中真实创建一个 BankAccount 对象 acct，自动调用构造函数初始化户主和余额！',
            en: 'Instantiates a live BankAccount object on the stack via the constructor.',
          },
          {
            token: 'acct.withdraw(80.0);',
            zh: '点号 `.` 表示“让对象 acct 执行它自己的 withdraw 方法”。',
            en: 'The dot operator `.` invokes a public method on object `acct`.',
          },
        ],
        terminalOutput: `$ g++ -std=c++11 -Wall bank_account.cpp -o bank_account
$ ./bank_account
Mike after deposit: $150
Withdraw $200? NO
Withdraw $80?  YES, Remaining: $70`,
      },
    ],
  },

  '60-u2': {
    unitId: '60-u2',
    fileName: 'stack_heap_trace.cpp',
    language: 'cpp',
    titleZh: '从空白文件写起：Stack 栈 vs Heap 堆与安全释放指针',
    titleEn: 'From Blank File: Stack vs Heap Pointers & Leak-Free Cleanup',
    goalZh: '一步步敲出取地址 &、解引用 *、new 动态分配堆内存，以及如何避免野指针（Dangling Pointer）与孤儿内存泄漏（Orphaned Memory）。',
    goalEn: 'Build a complete pointer walkthrough step-by-step: &, *, Heap allocation with new, safe reassignment without memory leaks, and nulling dangling pointers.',
    pseudocodeRecap: `1. Create normal stack variable x = 42
2. Create pointer ptr storing the RAM address of x (&x)
3. Allocate two Heap integers with new (p -> 10, q -> 20)
4. BEFORE redirecting p = q, FREE 10 first so it never leaks!
5. Free 20 and set BOTH p and q to nullptr (zero dangling pointers)`,
    steps: [
      {
        stepTitleZh: '第 1 步：先看普通栈变量与“地址”的概念',
        stepTitleEn: 'Step 1: Stack Variable & Taking Its RAM Address (&)',
        explainZh: '先放一个普通整数 x 在栈（Stack）上，再用取地址符号 &x 看看它住在哪一间内存门牌号里。',
        explainEn: 'Start with a normal stack variable x, then print both its value and its memory address using &x.',
        code: `#include <iostream>

int main() {
  int x = 42;
  std::cout << "x value   = " << x << "\\n";
  std::cout << "x address = " << &x << "\\n";
  return 0;
}`,
        tokenNotes: [
          {
            token: '&x',
            zh: '取地址运算符：不问盒子里面装了啥，而是问“x 这个盒子在内存里的门牌号是多少”。',
            en: 'Address-of operator: returns the hexadecimal RAM address where x lives.',
          },
        ],
      },
      {
        stepTitleZh: '第 2 步：声明指针变量，并用 * 远程修改 x',
        stepTitleEn: 'Step 2: Declare a Pointer & Dereference (*) to Mutate x',
        explainZh: '指针变量 int* p 专门用来“记门牌号”。一旦 p 记住了 &x，写 *p = 99 就相当于“按图索骥找到 x 的房间，把里面的 42 改成 99”！',
        explainEn: 'A pointer (int* p) stores a house address. Writing *p = 99 follows that address to x and updates its value remotely!',
        code: `#include <iostream>

int main() {
  int x = 42;
  int* p = &x;      // p stores the address of x
  *p = 99;          // follow p to x and overwrite 42 -> 99

  std::cout << "x is now  = " << x << "\\n";
  std::cout << "*p reads  = " << *p << "\\n";
  return 0;
}`,
        tokenNotes: [
          {
            token: 'int* p',
            zh: '声明里出现 * 表示类型：“p 是一个指向 int 的指针”（它自己也占 8 字节内存）。',
            en: 'In a declaration, * means "pointer to int".',
          },
          {
            token: '*p = 99;',
            zh: '表达式里出现 * 表示“解引用（Dereference）”：顺着门牌号打开房间改里面的值。',
            en: 'In an expression, * dereferences the pointer to read/write the target box.',
          },
        ],
        trapZh: '千万别混淆 `p`（门牌号本身）和 `*p`（门牌号房间里的值）！另外声明指针时最好立刻初始化或设为 `nullptr`。',
        trapEn: 'Never confuse `p` (the address) with `*p` (the value at that address). Always initialize pointers!',
      },
      {
        stepTitleZh: '第 3 步：用 new 在 Heap（堆区）动态申请两块独立内存',
        stepTitleEn: 'Step 3: Allocate Dynamic Heap Memory with new',
        explainZh: '栈变量离开花括号就会自动消失；而 new int(10) 是在宽敞的 Heap（堆区）专门租一块地，并返回它的门牌号交给指针保管。',
        explainEn: 'Unlike stack variables, `new int(10)` allocates a persistent box on the Heap and returns its address.',
        code: `#include <iostream>

int main() {
  int x = 42;
  int* p = &x;
  *p = 99;

  // Allocate two independent boxes on the Heap
  int* h1 = new int(10);
  int* h2 = new int(20);
  std::cout << "Heap h1=" << *h1 << ", h2=" << *h2 << "\\n";
  return 0;
}`,
        tokenNotes: [
          {
            token: 'new int(10)',
            zh: '向堆区申请 1 个 int 空间并填入 10，返回它的地址（类型为 int*）。',
            en: 'Allocates one int on the Heap initialized to 10 and returns its int* address.',
          },
        ],
        trapZh: '注意：此时程序结束还没 delete！每写一个 `new`，脑子里就要立刻拉响警报：将来必须配对一个 `delete`！',
        trapEn: 'Every `new` MUST have a matching `delete` (and every `new[]` needs `delete[]`) to avoid memory leaks!',
      },
      {
        stepTitleZh: '第 4 步：安全改指针 + 归还堆内存 + 双双置空 nullptr',
        stepTitleEn: 'Step 4: Safe Reassignment, delete & Zeroing Dangling Pointers',
        explainZh: '如果直接写 h1 = h2;，装着 10 的堆内存就再也没人认识了（孤儿内存泄漏）！正确顺序：先 delete h1 退房，再 h1 = h2，最后退掉 20 并将两个指针都置为 nullptr。',
        explainEn: 'Writing h1 = h2 directly would leak the 10 block forever! Always delete h1 BEFORE reassigning, then delete the remaining block and set both pointers to nullptr.',
        code: `#include <iostream>

int main() {
  int x = 42;
  int* p = &x;
  *p = 99;

  int* h1 = new int(10);
  int* h2 = new int(20);
  std::cout << "Before swap: *h1=" << *h1 << ", *h2=" << *h2 << "\\n";

  // Safe reassignment: free 10 FIRST so it never becomes orphaned memory!
  delete h1;
  h1 = h2;
  std::cout << "After redirect: *h1=" << *h1 << "\\n";

  // Free 20 ONCE (not twice!) and null BOTH pointers to prevent dangling access
  delete h2;
  h1 = nullptr;
  h2 = nullptr;
  std::cout << "All Heap memory safely freed!\\n";
  return 0;
}`,
        tokenNotes: [
          {
            token: 'delete h1;',
            zh: '把 h1 指向的堆空间还给系统（注意：delete 释放的是堆房子，不是销毁 h1 指针变量本身！）。',
            en: 'Returns the Heap block pointed to by h1 to the OS (the stack variable h1 itself still exists).',
          },
          {
            token: 'h1 = nullptr; h2 = nullptr;',
            zh: '把指向同一块已退房间的两个指针全部清零，杜绝野指针和 Double Free 崩溃！',
            en: 'Nulls out both aliases pointing to the freed block, preventing dangling pointers & Double Free.',
          },
        ],
        terminalOutput: `$ g++ -std=c++11 -Wall stack_heap_trace.cpp -o stack_heap_trace
$ ./stack_heap_trace
Before swap: *h1=10, *h2=20
After redirect: *h1=20
All Heap memory safely freed!`,
      },
    ],
  },

  '60-u3': {
    unitId: '60-u3',
    fileName: 'dyn_bag.cpp',
    language: 'cpp',
    titleZh: '从空白文件写起：自动 2× 扩容的动态数组 + Big Three 深拷贝',
    titleEn: 'From Blank File: Resizable Dynamic Array + Rule of Three',
    goalZh: '亲手写出 CSCI 60 最核心的“三巨头”（析构、深拷贝构造、五步 operator=）与 2× 扩容逻辑，彻底告别浅拷贝 Double Free！',
    goalEn: 'Write the centerpiece of CSCI 60 from scratch: a dynamic heap-backed array with 2× growth and a crash-proof Rule of Three (destructor, copy ctor, 5-step operator=).',
    pseudocodeRecap: `CLASS DynBag:
  data_ (Heap array), size_ (used count), cap_ (allocated slots)
  push(val): if full -> double cap_, copy old to new array, delete[] old
  ~DynBag(): delete[] data_
  Copy Ctor: allocate OWN array, copy every element (Deep Copy!)
  operator=: guard self-assign -> delete[] old -> allocate & copy -> return *this`,
    steps: [
      {
        stepTitleZh: '第 1 步：定义三大成员变量与构造函数',
        stepTitleEn: 'Step 1: Define Heap Pointer, Size, Capacity & Constructor',
        explainZh: '一个能自动长大的容器需要三个状态：指向堆数组的 data_、当前已存个数 size_、总容量 cap_。默认先开 2 个格子，方便等会儿亲眼看到它触发扩容！',
        explainEn: 'A growable container tracks three fields: data_ (heap buffer), size_ (active items), and cap_ (allocated slots). Start with cap_ = 2 so we can watch it double!',
        code: `#include <iostream>
#include <cstddef>

class DynBag {
private:
  int* data_;
  std::size_t size_;
  std::size_t cap_;

public:
  DynBag(std::size_t initCap = 2)
      : data_(new int[initCap]), size_(0), cap_(initCap) {}

  std::size_t size() const { return size_; }
  std::size_t cap()  const { return cap_;  }
};`,
        tokenNotes: [
          {
            token: 'new int[initCap]',
            zh: '在堆上申请连续的 initCap 个整数格子（数组形式，未来必须配对 delete[]！）。',
            en: 'Allocates a contiguous heap array of initCap ints (must be freed with delete[]!).',
          },
          {
            token: 'std::size_t',
            zh: '标准无符号整数类型，专门用于表示数组下标、长度与容量（永远 >= 0）。',
            en: 'Unsigned integer type designed for sizes, counts, and array indices.',
          },
        ],
      },
      {
        stepTitleZh: '第 2 步：实现自动 ×2 扩容的 push()',
        stepTitleEn: 'Step 2: Implement push() with 2× Heap Reallocation',
        explainZh: '放新元素前先检查 size_ == cap_：如果满了，就新申请 2 倍大的堆数组，把旧数据搬过去，立刻 delete[] 旧数组防泄漏，再把 data_ 指向新数组！',
        explainEn: 'When size_ hits cap_, allocate a 2× bigger array, copy elements over, delete[] the old buffer to avoid leaks, then point data_ to the new buffer.',
        code: `#include <iostream>
#include <cstddef>

class DynBag {
private:
  int* data_;
  std::size_t size_;
  std::size_t cap_;

public:
  DynBag(std::size_t initCap = 2)
      : data_(new int[initCap]), size_(0), cap_(initCap) {}

  void push(int val) {
    if (size_ == cap_) {
      std::size_t newCap = cap_ * 2;
      int* fresh = new int[newCap];
      for (std::size_t i = 0; i < size_; ++i) fresh[i] = data_[i];
      delete[] data_;       // free old smaller array!
      data_ = fresh;
      cap_ = newCap;
    }
    data_[size_++] = val;
  }

  int at(std::size_t i) const { return data_[i]; }
  std::size_t size() const { return size_; }
  std::size_t cap()  const { return cap_;  }
};`,
        tokenNotes: [
          {
            token: 'delete[] data_;',
            zh: '方括号 [] 告诉 C++ 释放的是整个堆数组，千万不要漏掉 []！',
            en: 'Brackets [] tell C++ to free an array allocated with new[].',
          },
          {
            token: 'data_[size_++] = val;',
            zh: '先把 val 放入当前下标 size_，再把 size_ 加 1。',
            en: 'Stores val at index size_, then increments size_ by 1.',
          },
        ],
      },
      {
        stepTitleZh: '第 3 步：补齐 Big Three（析构 + 深拷贝构造 + 五步 operator=）',
        stepTitleEn: 'Step 3: Add the Rule of Three (Destructor, Copy Ctor & operator=)',
        explainZh: '只要类里拥有 new 出来的堆指针，默认拷贝就是“浅拷贝”——两个对象抢同一块堆内存，程序结束必定 Double Free 崩溃！现在一口气补全 Big Three 护盾。',
        explainEn: 'Because DynBag owns heap memory, compiler-generated copies share the same pointer and crash with Double Free. Let’s add all three Rule of Three functions now.',
        code: `#include <iostream>
#include <cstddef>

class DynBag {
private:
  int* data_;
  std::size_t size_;
  std::size_t cap_;

public:
  DynBag(std::size_t initCap = 2)
      : data_(new int[initCap]), size_(0), cap_(initCap) {}

  // 1. Destructor
  ~DynBag() {
    delete[] data_;
    data_ = nullptr;
  }

  // 2. Deep Copy Constructor
  DynBag(const DynBag& rhs)
      : data_(new int[rhs.cap_]), size_(rhs.size_), cap_(rhs.cap_) {
    for (std::size_t i = 0; i < size_; ++i) data_[i] = rhs.data_[i];
  }

  // 3. Bulletproof 5-Step Copy Assignment
  DynBag& operator=(const DynBag& rhs) {
    if (this == &rhs) return *this;   // Guard self-assignment!
    delete[] data_;                   // Free my old buffer
    size_ = rhs.size_;
    cap_ = rhs.cap_;
    data_ = new int[cap_];            // Allocate fresh buffer
    for (std::size_t i = 0; i < size_; ++i) data_[i] = rhs.data_[i];
    return *this;                     // Support a = b = c
  }

  void push(int val) {
    if (size_ == cap_) {
      std::size_t newCap = cap_ * 2;
      int* fresh = new int[newCap];
      for (std::size_t i = 0; i < size_; ++i) fresh[i] = data_[i];
      delete[] data_;
      data_ = fresh;
      cap_ = newCap;
    }
    data_[size_++] = val;
  }

  int at(std::size_t i) const { return data_[i]; }
  std::size_t size() const { return size_; }
  std::size_t cap()  const { return cap_;  }
};`,
        tokenNotes: [
          {
            token: '~DynBag()',
            zh: '析构函数：对象离开作用域时自动触发，负责回收堆内存。',
            en: 'Destructor: automatically runs when object goes out of scope to free heap memory.',
          },
          {
            token: 'if (this == &rhs) return *this;',
            zh: '自赋值防线！万一有人写 a = a;，不拦截的话下一行 delete[] data_ 会直接炸毁自己的数据。',
            en: 'Self-assignment guard: prevents `a = a;` from deleting its own data before copying.',
          },
        ],
        trapZh: '注意 `DynBag b = a;` 触发的是**拷贝构造函数**，不是 `operator=`！只有已存在的对象执行 `b = a;` 才调 `operator=`。',
        trapEn: '`DynBag b = a;` invokes the Copy Constructor (not operator=)! `operator=` runs only when overwriting an already-constructed object.',
      },
      {
        stepTitleZh: '第 4 步：写 main() 验证扩容、独立深拷贝与自赋值不崩！',
        stepTitleEn: 'Step 4: Test 2× Growth, Independent Deep Copy & Self-Assignment',
        explainZh: '把 3 个数塞进初始容量 2 的 bagA（触发扩容到 4），深拷贝出 bagB 并只往 bagB 加数字 99，确认 bagA 纹丝不动、退出时零崩溃！',
        explainEn: 'Push 3 numbers into bagA (triggering cap 2 -> 4), deep-copy into bagB, mutate bagB, and verify bagA stays completely untouched!',
        code: `#include <iostream>
#include <cstddef>

class DynBag {
private:
  int* data_;
  std::size_t size_;
  std::size_t cap_;

public:
  DynBag(std::size_t initCap = 2)
      : data_(new int[initCap]), size_(0), cap_(initCap) {}
  ~DynBag() { delete[] data_; data_ = nullptr; }
  DynBag(const DynBag& rhs)
      : data_(new int[rhs.cap_]), size_(rhs.size_), cap_(rhs.cap_) {
    for (std::size_t i = 0; i < size_; ++i) data_[i] = rhs.data_[i];
  }
  DynBag& operator=(const DynBag& rhs) {
    if (this == &rhs) return *this;
    delete[] data_;
    size_ = rhs.size_; cap_ = rhs.cap_;
    data_ = new int[cap_];
    for (std::size_t i = 0; i < size_; ++i) data_[i] = rhs.data_[i];
    return *this;
  }
  void push(int val) {
    if (size_ == cap_) {
      std::size_t newCap = cap_ * 2;
      int* fresh = new int[newCap];
      for (std::size_t i = 0; i < size_; ++i) fresh[i] = data_[i];
      delete[] data_; data_ = fresh; cap_ = newCap;
    }
    data_[size_++] = val;
  }
  std::size_t size() const { return size_; }
  std::size_t cap()  const { return cap_;  }
};

int main() {
  DynBag a;
  a.push(10); a.push(20); a.push(30); // grows cap: 2 -> 4
  DynBag b = a;                       // Deep Copy Constructor
  b.push(99);
  a = a;                              // Self-assignment test

  std::cout << "a: size=" << a.size() << " cap=" << a.cap() << "\\n";
  std::cout << "b: size=" << b.size() << " cap=" << b.cap() << "\\n";
  return 0;
}`,
        tokenNotes: [
          {
            token: 'a = a;',
            zh: '故意测试自赋值：多亏了 if (this == &rhs) 防线，程序安然无恙！',
            en: 'Explicitly tests self-assignment — our `this == &rhs` guard keeps `a` intact!',
          },
        ],
        terminalOutput: `$ g++ -std=c++11 -Wall dyn_bag.cpp -o dyn_bag
$ ./dyn_bag
a: size=3 cap=4
b: size=4 cap=4`,
      },
    ],
  },

  '60-u4': {
    unitId: '60-u4',
    fileName: 'linked_list.cpp',
    language: 'cpp',
    titleZh: '从空白文件写起：单链表穿针引线（node*&）与递归倒序打印',
    titleEn: 'From Blank File: Linked List Wiring (Node*&) & Reverse Recursion',
    goalZh: '从零搭出 Node 节点、头插法、防内存泄漏删头三步曲，再用 4 行递归优雅倒序打印整条链表！',
    goalEn: 'Build a linked list from scratch: Node struct, head insertion via Node*&, leak-free 3-step head removal, and 4-line recursive reverse printing.',
    pseudocodeRecap: `NODE: holds value + next pointer (nullptr at tail)
HEAD_INSERT(head, val): head = new Node(val, old head)
HEAD_REMOVE(head):
  IF head is empty -> return
  temp = head; head = head->next; delete temp
PRINT_REVERSE(p):
  IF p == nullptr -> return
  PRINT_REVERSE(p->next)  // dive first
  PRINT p->data           // print while unwinding!`,
    steps: [
      {
        stepTitleZh: '第 1 步：定义链表的一节车厢（Node 结构体）',
        stepTitleEn: 'Step 1: Define One Train Car (The Node Struct)',
        explainZh: '链表就像一列火车，每节车厢只存两样东西：货物 data，以及拉着下一节车厢的挂钩 next（最后一节车厢的挂钩指向 nullptr）。',
        explainEn: 'A linked list is a train of Nodes: each car stores its payload `data` and a coupling pointer `next` (nullptr at the tail).',
        code: `#include <iostream>

struct Node {
  int data;
  Node* next;

  Node(int d, Node* n = nullptr) : data(d), next(n) {}
};`,
        tokenNotes: [
          {
            token: 'struct Node',
            zh: 'struct 与 class 几乎一样，唯一区别是 struct 成员默认 public，非常适合做轻量节点。',
            en: 'A struct is identical to a class except members are public by default — great for lightweight nodes.',
          },
          {
            token: 'Node* next',
            zh: '指向下一节 Node 车厢的内存地址；nullptr 表示后面没有车厢了。',
            en: 'Pointer to the next Node in the chain; nullptr marks the end of the list.',
          },
        ],
      },
      {
        stepTitleZh: '第 2 步：写头插函数（为什么参数必须是 Node*&？）',
        stepTitleEn: 'Step 2: Write headInsert (Why Node*& Is Mandatory!)',
        explainZh: '因为头插会改变外部 head 指针本身指向的车厢，如果只写 Node* head（按值传递），改完只影响副本，外面 head 纹丝不动！加上 & 变成指针的引用 Node*& 才能真改写外面！',
        explainEn: 'headInsert changes which Node the caller’s `head` points to. Passing `Node*& head` (reference to a pointer) updates the caller’s pointer directly!',
        code: `#include <iostream>

struct Node {
  int data;
  Node* next;
  Node(int d, Node* n = nullptr) : data(d), next(n) {}
};

void headInsert(Node*& head, int val) {
  head = new Node(val, head);  // new node links to old head, then becomes head
}`,
        tokenNotes: [
          {
            token: 'Node*& head',
            zh: '从右往左读：“head 是一个引用（&），引用着一个 Node* 指针”！',
            en: 'Read right-to-left: head is a reference (&) to a Node* pointer.',
          },
          {
            token: 'new Node(val, head)',
            zh: '先让新车厢的 next 勾住原来的 head，再把 head 挪到新车厢上，一行完成绝不断链！',
            en: 'Links the new Node to the old head before updating head — zero lost nodes!',
          },
        ],
      },
      {
        stepTitleZh: '第 3 步：写安全删头三步曲 + 4 行递归倒序打印',
        stepTitleEn: 'Step 3: Safe 3-Step headRemove + 4-Line Reverse Recursion',
        explainZh: '删头最怕顺序写反！必须 ① temp 抓住旧头 ② head 移到下一节 ③ delete temp。再顺手写一个递归函数：先递归深入到尾巴，回溯弹栈时再打印！',
        explainEn: 'For head removal, follow the strict 3-step order: save temp, advance head, then delete temp. Next, print in reverse by recursing BEFORE printing!',
        code: `#include <iostream>

struct Node {
  int data;
  Node* next;
  Node(int d, Node* n = nullptr) : data(d), next(n) {}
};

void headInsert(Node*& head, int val) {
  head = new Node(val, head);
}

void headRemove(Node*& head) {
  if (head == nullptr) return;
  Node* temp = head;     // 1. Grab old head
  head = head->next;     // 2. Move head forward
  delete temp;           // 3. Safely free old head
}

void printReverse(const Node* p) {
  if (p == nullptr) return;  // Base Case
  printReverse(p->next);     // Dive to tail first
  std::cout << p->data << " ";
}`,
        tokenNotes: [
          {
            token: 'head->next',
            zh: '箭头运算符 `->` 等价于 `(*head).next`：先顺着指针找到车厢，再取出里面的 next。',
            en: 'Arrow `->` is shorthand for `(*head).next`: dereference pointer and access field.',
          },
        ],
        trapZh: '如果先 `delete head;` 再写 `head = head->next;`，就访问了已释放内存（Use-After-Free 严重漏洞）！',
        trapEn: 'Calling `delete head;` BEFORE reading `head->next` causes a Use-After-Free crash!',
      },
      {
        stepTitleZh: '第 4 步：在 main() 串联测试并彻底释放所有节点',
        stepTitleEn: 'Step 4: Run Full Test & Free Every Node Before Exit',
        explainZh: '依次头插 10、20、30（链表顺序变成 30 → 20 → 10），先倒序打印看到 10 20 30，再删掉头节点 30，最后用 while 循环清空剩余节点零泄漏！',
        explainEn: 'Insert 10, 20, 30 at head (forming 30 -> 20 -> 10), print in reverse (10 20 30), remove head, and loop headRemove until empty for zero leaks.',
        code: `#include <iostream>

struct Node {
  int data;
  Node* next;
  Node(int d, Node* n = nullptr) : data(d), next(n) {}
};

void headInsert(Node*& head, int val) { head = new Node(val, head); }

void headRemove(Node*& head) {
  if (head == nullptr) return;
  Node* temp = head;
  head = head->next;
  delete temp;
}

void printReverse(const Node* p) {
  if (p == nullptr) return;
  printReverse(p->next);
  std::cout << p->data << " ";
}

int main() {
  Node* head = nullptr;
  headInsert(head, 10);
  headInsert(head, 20);
  headInsert(head, 30); // List: 30 -> 20 -> 10

  std::cout << "Reverse: ";
  printReverse(head);
  std::cout << "\\n";

  headRemove(head);     // Removes 30 -> List: 20 -> 10
  std::cout << "New head: " << head->data << "\\n";

  while (head != nullptr) headRemove(head); // Zero memory leaks!
  return 0;
}`,
        tokenNotes: [
          {
            token: 'while (head != nullptr) headRemove(head);',
            zh: '优雅的清场循环：反复安全删除头节点，直到整列火车全部归还堆内存！',
            en: 'Clean teardown loop: removes nodes one by one until every heap block is freed.',
          },
        ],
        terminalOutput: `$ g++ -std=c++11 -Wall linked_list.cpp -o linked_list
$ ./linked_list
Reverse: 10 20 30 
New head: 20`,
      },
    ],
  },

  '60-u5': {
    unitId: '60-u5',
    fileName: 'stl_inherit_demo.cpp',
    language: 'cpp',
    titleZh: '从空白文件写起：OOP 继承 + STL vector / map 词频统计',
    titleEn: 'From Blank File: OOP Inheritance + STL vector & unordered_map',
    goalZh: '把 CSCI 60 收官两大法宝串起来：用继承复用父类代码，再用 STL 容器 + range-for 十行解决词频统计与排序！',
    goalEn: 'Combine CSCI 60’s capstone skills: class inheritance with base initializer delegation, plus STL unordered_map & sort with clean C++11 range-for.',
    pseudocodeRecap: `CLASS Animal (base) -> SUBCLASS Dog inherits name & adds breed
COUNT_WORDS(list):
  CREATE map freq
  FOR each word in list: freq[word]++
  SORT unique words alphabetically & PRINT counts`,
    steps: [
      {
        stepTitleZh: '第 1 步：写父类 Animal 与公有继承子类 Dog',
        stepTitleEn: 'Step 1: Write Base Class Animal & Derived Class Dog',
        explainZh: '继承的核心是“避免复制粘贴”！Dog 公有继承 Animal 后自动拥有 name_，子类构造函数只需在初始化列表里把 name 委托给父类构造即可。',
        explainEn: 'Inheritance eliminates duplication: Dog publicly inherits from Animal and delegates initializing `name_` to Animal’s constructor.',
        code: `#include <iostream>
#include <string>

class Animal {
protected:
  std::string name_;
public:
  Animal(const std::string& n) : name_(n) {}
  std::string name() const { return name_; }
};

class Dog : public Animal {
private:
  std::string breed_;
public:
  Dog(const std::string& n, const std::string& b)
      : Animal(n), breed_(b) {}

  void greet() const {
    std::cout << name_ << " (" << breed_ << ") says Woof!\\n";
  }
};`,
        tokenNotes: [
          {
            token: 'protected:',
            zh: '比 private 多开一扇小门：外部依然不能碰，但亲生子类（Dog）可以直接访问 name_。',
            en: 'Hidden from outsiders like private, but accessible to derived subclasses like Dog.',
          },
          {
            token: ': Animal(n), breed_(b)',
            zh: '先把基类部分造好（先父后子），再初始化子类自己新增的字段。',
            en: 'Constructs the base Animal subobject first, then initializes Dog’s own field.',
          },
        ],
      },
      {
        stepTitleZh: '第 2 步：引入 STL vector、unordered_map 与 algorithm',
        stepTitleEn: 'Step 2: Add STL vector, unordered_map & std::sort',
        explainZh: '学会了手写底层容器，工程里就能放心用经过高度优化的 STL！unordered_map 平均 O(1) 统计词频，std::sort 以 O(n log n) 排序！',
        explainEn: 'Once you understand how containers work under the hood, leverage STL: unordered_map counts frequencies in average O(1) and std::sort orders items in O(n log n).',
        code: `#include <iostream>
#include <string>
#include <vector>
#include <unordered_map>
#include <algorithm>

class Animal {
protected:
  std::string name_;
public:
  Animal(const std::string& n) : name_(n) {}
  std::string name() const { return name_; }
};

class Dog : public Animal {
private:
  std::string breed_;
public:
  Dog(const std::string& n, const std::string& b)
      : Animal(n), breed_(b) {}
  void greet() const {
    std::cout << name_ << " (" << breed_ << ") says Woof!\\n";
  }
};

int main() {
  Dog d("Milo", "Corgi");
  d.greet();

  std::vector<std::string> tags = {"cpp", "stl", "cpp", "oop", "cpp", "stl"};
  std::unordered_map<std::string, int> freq;
  for (const std::string& w : tags) {
    freq[w]++;  // auto-initializes missing key to 0, then increments!
  }

  std::sort(tags.begin(), tags.end());
  std::cout << "Count of 'cpp': " << freq["cpp"] << "\\n";
  std::cout << "First sorted tag: " << tags.front() << "\\n";
  return 0;
}`,
        tokenNotes: [
          {
            token: 'for (const std::string& w : tags)',
            zh: 'C++11 范围 for 循环：用 const 引用遍历避免拷贝每个字符串，既快又安全！',
            en: 'Range-for with const reference: iterates cleanly with zero string copies.',
          },
          {
            token: 'freq[w]++',
            zh: 'map/unordered_map 的小魔法：如果键 w 第一次出现，会自动创建并默认赋值为 0，然后立刻 +1！',
            en: 'If key `w` does not exist yet, `operator[]` default-inserts 0 before incrementing!',
          },
        ],
        terminalOutput: `$ g++ -std=c++11 -Wall stl_inherit_demo.cpp -o stl_inherit_demo
$ ./stl_inherit_demo
Milo (Corgi) says Woof!
Count of 'cpp': 3
First sorted tag: cpp`,
      },
    ],
  },
};
