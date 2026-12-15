import type { OriginalSlideDeck } from './originalSlidesTypes';

export const ORIGINAL_SLIDES_60: Record<string, OriginalSlideDeck> = {
  '60-u1': {
    unitId: '60-u1',
    deckTitleZh: 'CSCI 60 原创讲义 01：0基础科普、伪代码思维、终端 g++ 与类封装',
    deckTitleEn: 'CSCI 60 Original Deck 01: CS Basics, Pseudocode, Terminal g++ & Classes',
    subtitleZh: '慢节奏零基础精讲 · 插图 + 符号词典 + 例子代码 + 教授随堂小问与解答',
    subtitleEn: 'Gentle Beginner-First Pacing · SVG Visuals, Symbol Guides, Code Examples & Mid-Slide Q&As',
    slides: [
      {
        badgeZh: '0基础科普 · 第 1 步',
        badgeEn: 'CS Basics · Step 1',
        titleZh: '写第一行代码前先懂：电脑内存、变量与编译器是什么？',
        titleEn: 'Before Line 1: What Are RAM, Variables & a Compiler?',
        visualId: 'compile-pipeline',
        bulletsZh: [
          '电脑 CPU 只听得懂 0 和 1（机器码）：我们写的 C++（.cpp）是人类可读的英文菜谱，必须经过「编译器 g++」翻译成可执行程序。',
          '变量（Variable）就像 RAM 内存里带名字的储物格：int age = 19; 表示「租一个整数格子，贴标签 age，装进 19」。',
          '所有 C++ 程序都从 int main() { ... } 这个唯一入口开始，从上到下一行行执行！',
        ],
        bulletsEn: [
          'CPUs only execute 0s and 1s (machine code): C++ (.cpp) is a human-readable recipe that g++ compiles into an executable binary.',
          'A variable is a labeled RAM storage box: int age = 19; reserves an integer slot named "age" and places 19 inside.',
          'Every C++ program starts executing line-by-line from int main() { ... }!',
        ],
        symbols: [
          { symbol: ';', zh: '语句结束符（英文分号）：相当于中文句号，告诉编译器“这句话写完了”。', en: 'Statement terminator (like a period): tells the compiler this instruction is complete.' },
          { symbol: '<<', zh: '流插入运算符：把右边的内容像水流一样送进左边的 std::cout 屏幕输出。', en: 'Stream insertion operator: sends the right value into the left output stream (std::cout).' },
          { symbol: '::', zh: '作用域解析符：“某某里面的某某”，例如 std::cout = 标准库 std 里的 cout。', en: 'Scope resolution operator: “member inside namespace/class” (std::cout = cout inside std).' },
          { symbol: '//', zh: '单行注释：写给人类看的小笔记，编译器会自动忽略这行后面的内容。', en: 'Single-line comment: notes for humans, completely ignored by the compiler.' },
        ],
        codeOrDiagram: {
          labelZh: '最小可运行 C++ 示例（6 行认识每个符号）',
          labelEn: 'Smallest Complete C++ Program (6 Lines)',
          content: `#include <iostream>

int main() {
  int age = 19;
  std::cout << "Age is: " << age << "\\n";
  return 0;
}`,
        },
        quickCheck: {
          questionZh: '如果把上面第 4 行的分号 `;` 漏掉了，会发生什么？程序还能勉强运行吗？',
          questionEn: 'What happens if you accidentally forget the semicolon `;` at the end of line 4? Will it still run?',
          hintZh: '想一想 C++ 是编译型语言：代码必须先过哪一关才能生成可执行文件？',
          hintEn: 'Remember C++ is compiled: what stage checks syntax before an executable even exists?',
          answerZh: '不能运行！编译器 g++ 在编译阶段就会立刻拦截并报错（expected \';\' before ...），不会生成可执行文件。别怕报错——读懂编译器报错的行号就是程序员的第一项超能力！',
          answerEn: 'It will NOT run! g++ catches the missing semicolon at compile time (`expected \';\'`) and refuses to produce an executable. Reading compiler line numbers is your #1 debugging superpower!',
        },
        takeawayZh: '写代码不是背咒语，而是按清晰步骤指挥电脑操作这些带名字的内存小格子！',
        takeawayEn: 'Programming is simply giving precise step-by-step instructions on labeled memory boxes!',
      },
      {
        badgeZh: '思维逻辑 · 伪代码',
        badgeEn: 'Logic · Pseudocode',
        titleZh: '先用「伪代码」理清思维：什么是类（Class）和对象（Object）？',
        titleEn: 'Think in Pseudocode First: Classes (Blueprints) vs Objects',
        visualId: 'class-blueprint',
        bulletsZh: [
          '一上来写 C++ 语法很容易晕！先用人话版「伪代码（Pseudocode）」把逻辑想明白，再逐行翻译成代码。',
          '生活类比：Class（类）= 房子的设计蓝图；Object（对象）= 按图纸真实造出来的实体（w1 和 w2 各自拥有独立的余额！）。',
          'private 把余额锁进保险柜防止外部改成负数；public 是带安检门的大门（deposit/spend），每次改余额前先校验合法性。',
        ],
        bulletsEn: [
          'Never jump blindly into C++ syntax! Sketch plain-English Pseudocode first, then translate line-by-line.',
          'Analogy: A Class is an architectural blueprint; Objects (w1, w2) are independent houses built from it.',
          'private locks balance_ inside a vault; public methods (deposit/spend) act as guarded doors enforcing Class Invariants.',
        ],
        codeOrDiagram: {
          labelZh: '伪代码（先走通逻辑，再看 C++！）',
          labelEn: 'Pseudocode First (Master the Logic Before C++ Syntax!)',
          content: `BLUEPRINT Wallet:
    HIDDEN data: balance (invariant: ALWAYS >= 0)

    ACTION spend(amount):
        IF amount > 0 AND amount <= balance:
            balance = balance - amount
            RETURN true   // approved
        ELSE:
            RETURN false  // declined — balance stays safe!`,
        },
        quickCheck: {
          questionZh: '假设 w1 余额是 100，w2 余额是 500。如果调用 w1.spend(30)，w2 的余额会跟着变吗？',
          questionEn: 'Suppose w1 has balance 100 and w2 has balance 500. If we call w1.spend(30), does w2’s balance change?',
          answerZh: '完全不会！w1 和 w2 是按照同一张 Wallet 图纸造出来的两个独立对象，在内存里各有各的 balance_ 格子：w1 变成 70，w2 依然是 500。',
          answerEn: 'Not at all! w1 and w2 are separate object instances in memory with their own independent `balance_` boxes: w1 becomes 70 while w2 remains 500.',
        },
        takeawayZh: '一张蓝图（Class）可以造出无数独立的对象（Objects），各自维护自己的数据安全。',
        takeawayEn: 'One Class blueprint can instantiate many independent Objects, each guarding its own state.',
      },
      {
        badgeZh: '三文件分离 · g++',
        badgeEn: '3-File Build · g++',
        titleZh: '头文件 .h、实现文件 .cpp 与多文件编译黄金法则',
        titleEn: 'Headers (.h), Implementations (.cpp) & Multi-File g++',
        bulletsZh: [
          '大型工程把一个类拆成三份：wallet.h（只放目录/声明，加 #ifndef 防止重复包含）、wallet.cpp（放函数具体实现）、main.cpp（测试驱动）。',
          '命令行编译时，只传所有 `.cpp` 文件给 g++，**绝对不要把 `.h` 放进 g++ 参数里**（.h 已经被 #include 自动粘进去了）！',
          '构造函数用成员初始化列表（`: balance_(amt)`）比在函数体赋值更高效，而且是初始化 `const` 成员的唯一方式。',
        ],
        bulletsEn: [
          'Split each class cleanly: `wallet.h` (declarations + `#ifndef` include guards), `wallet.cpp` (definitions), and `main.cpp` (driver tests).',
          'Pass ONLY `.cpp` files to `g++` — NEVER pass `.h` headers on the command line!',
          'Use member initializer lists (`: balance_(amt)`) in constructors: faster and mandatory for const/reference fields.',
        ],
        symbols: [
          { symbol: '#ifndef / #define / #endif', zh: '头文件保护宏：防止同一个 .h 被重复 #include 两次导致“类重复定义”报错。', en: 'Include Guard: prevents double-inclusion of the same .h file from causing redefinition errors.' },
          { symbol: 'Wallet::deposit', zh: '在 .cpp 类外写成员函数时，必须加 `类名::` 告诉编译器“这是 Wallet 类的函数”。', en: 'Out-of-line definition prefix: tells the compiler this function belongs to class Wallet.' },
          { symbol: '-std=c++11 -Wall', zh: '启用 C++11 标准并开启所有常见警告（All Warnings），帮新手提前揪出隐蔽 Bug。', en: 'Enables C++11 standard and turns on all common compiler warnings.' },
        ],
        codeOrDiagram: {
          labelZh: '警惕经典陷阱：0 参构造千万别加空括号！',
          labelEn: 'Classic C++ Trap: Most Vexing Parse',
          content: `Wallet w1;       // OK: calls 0-arg constructor -> creates object w1
Wallet w2();     // TRAP: compiler thinks w2 is a FUNCTION returning Wallet!
Wallet w3(500);  // OK: calls 1-arg constructor -> balance = 500

// Multi-file compile command (NO .h files!):
// g++ -std=c++11 -Wall wallet.cpp main.cpp -o app`,
        },
        quickCheck: {
          questionZh: '如果你把类拆成了 wallet.h、wallet.cpp 和 main.cpp，编译时只敲了 `g++ main.cpp -o app`，会报什么错？',
          questionEn: 'If your class is split across wallet.h, wallet.cpp, and main.cpp, what happens if you only run `g++ main.cpp -o app`?',
          hintZh: 'main.cpp 里 #include "wallet.h" 只看到了函数“目录”，函数“正文”在哪里？',
          hintEn: 'main.cpp saw the declarations in wallet.h, but where do the compiled function bodies live?',
          answerZh: '链接阶段会报 `Undefined symbols`（未定义符号错误）！因为 main.cpp 知道 Wallet::deposit 的存在，但你没把包含实现正文的 wallet.cpp 一起喂给 g++。正确命令是 `g++ -std=c++11 -Wall wallet.cpp main.cpp -o app`。',
          answerEn: 'A Linker error (`Undefined symbols`)! main.cpp saw the declarations in wallet.h, but g++ never compiled wallet.cpp’s definitions. Fix: `g++ -std=c++11 -Wall wallet.cpp main.cpp -o app`.',
        },
        takeawayZh: '口诀：.h 放声明、.cpp 放实现、g++ 只传 .cpp、0 参构造不加空括号！',
        takeawayEn: 'Mantra: declarations in .h, bodies in .cpp, pass only .cpp to g++, never write `Wallet w();`!',
      },
      {
        badgeZh: '权限 · const 与引用 &',
        badgeEn: 'Safety · const & References',
        titleZh: '读懂 const 与 &：为什么参数常写 `const Wallet& w`？',
        titleEn: 'Decoding const & References: Why Write `const Wallet& w`?',
        bulletsZh: [
          '传参时如果只写 `Wallet w`（按值传递），电脑会把整个对象完整复制一份——大对象会非常慢！',
          '加上 `&` 写成 `Wallet& w`（按引用传递），相当于给原对象起个“外号”，零拷贝直接操作原件。',
          '再在前面加 `const` 写成 `const Wallet& w`：既享受零拷贝的极速，又向调用者发誓“我只看不改”！',
          '同理，只读查询成员函数末尾要加 `const`（如 `int balance() const;`），否则 `const Wallet&` 根本无法调用它！',
        ],
        bulletsEn: [
          'Passing by value (`Wallet w`) copies the entire object — expensive for large containers!',
          'Passing by reference (`Wallet& w`) creates a zero-copy alias to the original object.',
          'Passing by `const Wallet& w` gives you BOTH zero-copy speed AND read-only compiler protection!',
          'Mark every read-only getter with trailing `const` (`int balance() const;`), or `const` references cannot call it!',
        ],
        symbols: [
          { symbol: 'T&', zh: '引用（Reference）：不是新盒子，而是已有变量的“别名/外号”，改它就是改原变量。', en: 'Reference: an alias to an existing variable (zero copy; mutating it mutates the original).' },
          { symbol: 'const T&', zh: '常引用：只读别名——既不花时间复制，又让编译器保证绝不偷改原数据。', en: 'Const reference: zero-copy read-only alias — the default way to pass objects in C++.' },
          { symbol: 'int f() const', zh: '函数尾部的 const：承诺这个函数不会修改当前对象（*this）的任何成员变量。', en: 'Trailing const on a method: promises *this will not be modified.' },
        ],
        codeOrDiagram: {
          labelZh: '例子代码：三种传参方式对比',
          labelEn: 'Example Code: Comparing the 3 Parameter Styles',
          content: `void printBalance(const Wallet& w) { // Best: zero copy + read-only!
  std::cout << w.balance() << "\\n";  // Works ONLY if balance() is const!
}
void addBonus(Wallet& w) {           // Needs mutation -> non-const &
  w.deposit(50);
}
int doubleNum(int x) {               // Small primitive -> pass by value
  return x * 2;
}`,
        },
        quickCheck: {
          questionZh: '假设 `Wallet::balance()` 忘了在末尾写 `const`，那上面 `printBalance(const Wallet& w)` 里的 `w.balance()` 还能编译通过吗？',
          questionEn: 'If `Wallet::balance()` forgot its trailing `const`, will `w.balance()` inside `printBalance(const Wallet& w)` compile?',
          answerZh: '编译失败！编译器极其严谨：既然 w 被承诺为只读（const），它就只敢调用同样标了 `const` 承诺不改数据的成员函数！',
          answerEn: 'Compile error! Because `w` is `const`, the compiler strictly forbids calling any non-`const` member function on it.',
        },
        takeawayZh: '黄金法则：大对象只读传 `const T&`，只读成员函数末尾一律加 `const`！',
        takeawayEn: 'Golden Rule: pass read-only objects by `const T&`, and mark every non-mutating method `const`!',
      },
      {
        badgeZh: '运算符重载',
        badgeEn: 'Operator Overloading',
        titleZh: '让自定义对象支持 +、+= 和 cout <<：成员 vs 非成员 vs friend',
        titleEn: 'Making Custom Types Work with +, += and <<',
        bulletsZh: [
          'C++ 允许我们给自己的类教“加减号怎么算”，这样就能写出优雅的 `t1 + t2` 和 `cout << t1`！',
          '会修改左边对象自身的运算符（`+=`、`-=`）：写成**成员函数**，左操作数是隐式的 `*this`。',
          '不修改操作数的对称运算（`+`、`==`）：推荐写成**非成员函数**，内部直接复用 `+=` 减少重复代码！',
          '输出运算符 `operator<<`：左边是标准库的 `std::ostream`（cout），不能改标准库源码，所以**必须写成非成员函数**（如需访问 private 成员可在 `.h` 里标为 `friend`）。',
        ],
        bulletsEn: [
          'Operator overloading lets custom classes support natural expressions like `t1 + t2` and `cout << t1`.',
          'Compound mutating ops (`+=`, `-=`): write as **member functions** (left operand is implicit `*this`).',
          'Symmetric non-mutating ops (`+`, `==`): write as **non-member functions** reusing `+=`!',
          'Stream output `operator<<`: left operand is `std::ostream` (`cout`), so it MUST be non-member (optionally `friend` in `.h`).',
        ],
        symbols: [
          { symbol: 'friend', zh: '友元声明：只写在 .h 类内部，给某个外部非成员函数颁发“VIP 通行证”允许读 private 数据；.cpp 定义处绝不重复写 friend！', en: 'Friend grant (in .h ONLY): lets a non-member function read private fields; NEVER repeat `friend` in .cpp!' },
          { symbol: 'std::ostream&', zh: '输出流引用（如 cout），operator<< 最后必须 `return os;` 才能支持连续链式打印 `cout << a << b;`！', en: 'Output stream ref: returning `os` enables chaining `cout << a << b;`!' },
        ],
        codeOrDiagram: {
          labelZh: '经典运算符重载范式（Time 类）',
          labelEn: 'Canonical Operator Overloading Pattern',
          content: `// In time.h (inside class Time):
Time& operator+=(const Time& rhs);  // Member: modifies *this
friend std::ostream& operator<<(std::ostream& os, const Time& t);

// Non-member operator+ (reuses += cleanly!):
Time operator+(Time lhs, const Time& rhs) {
  lhs += rhs;
  return lhs;
}`,
        },
        quickCheck: {
          questionZh: '在 `time.cpp` 里实现友元函数 `operator<<` 时，前面要不要写 `friend`？要不要写 `Time::`？',
          questionEn: 'When defining the friend `operator<<` inside `time.cpp`, should you write `friend` or `Time::`?',
          answerZh: '两个都**不要写**！友元函数本质上是普通非成员函数（只是拿了进入 private 的通行证），在 `.cpp` 里直接写 `std::ostream& operator<<(std::ostream& os, const Time& t) { ... }` 即可。',
          answerEn: 'Write NEITHER! A friend is still a non-member function, so in `time.cpp` write simply `std::ostream& operator<<(std::ostream& os, const Time& t) { ... }`.',
        },
        takeawayZh: '记住一句话：改自己的用成员（`+=`），不改的用非成员（`+`, `<<`），`friend` 只写 `.h` 不写 `.cpp`！',
        takeawayEn: 'Mutators (`+=`) = member; non-mutators (`+`, `<<`) = non-member; `friend` lives ONLY in `.h`!',
      },
    ],
  },

  '60-u2': {
    unitId: '60-u2',
    deckTitleZh: 'CSCI 60 原创讲义 02：指针直觉、Stack 栈 vs Heap 堆与内存安全',
    deckTitleEn: 'CSCI 60 Original Deck 02: Pointer Intuition, Stack vs Heap & Safety',
    subtitleZh: '慢节奏精讲 · 用“门牌号”彻底搞懂 & 和 *，手画内存图消灭野指针与内存泄漏',
    subtitleEn: 'Gentle Visual Pacing · House-Address Analogy for & and *, Stack/Heap Diagrams & Leak Prevention',
    slides: [
      {
        badgeZh: '生活直觉 · 指针',
        badgeEn: 'Intuition · Pointers',
        titleZh: '不要怕指针！它只是一个写着“内存门牌号”的小纸条',
        titleEn: 'Don’t Fear Pointers! A Pointer Just Holds a House Address',
        visualId: 'stack-heap-memory',
        bulletsZh: [
          '每个变量都住在内存（RAM）的某个门牌号里（比如 `0x104`）。',
          '普通变量 `int x = 42;` 是“房子本身”（里面住着 42）；指针变量 `int* p = &x;` 是“记着门牌号 0x104 的小纸条”。',
          '最容易晕的其实是 `*` 在两个地方意思不同：声明时（`int* p`）表示“我是指针类型”；使用时（`*p = 99`）表示“顺着门牌号敲门改屋里的值”！',
        ],
        bulletsEn: [
          'Every variable lives at a numbered RAM address (like `0x104`).',
          'A normal variable (`int x = 42;`) is the house; a pointer (`int* p = &x;`) is a sticky note with that house’s address.',
          'Why beginners get tripped up: `*` means “pointer type” in a declaration (`int* p`), and “follow address to value” (dereference) in an expression (`*p = 99`)!',
        ],
        symbols: [
          { symbol: '&x', zh: '取地址符（Address-of）：问“x 住在几号门牌？”，返回一个地址。', en: 'Address-of operator: asks “what RAM address does x live at?”' },
          { symbol: '*p', zh: '解引用符（Dereference）：顺着 p 纸条上的地址走进房间，读取或修改里面的数据！', en: 'Dereference operator: follows p’s stored address to read/write the target box.' },
          { symbol: 'nullptr', zh: '空指针（C++11 标准）：明确表示“这张纸条目前没写任何有效门牌号”，千万不要去 `*nullptr`！', en: 'Null pointer literal: explicitly points to nothing — NEVER dereference `nullptr`!' },
        ],
        codeOrDiagram: {
          labelZh: '逐行跟踪：x 与 *p 其实操作的是同一个盒子！',
          labelEn: 'Line-by-Line Trace: x and *p Touch the Exact Same Box!',
          content: `int x = 42;
int* p = &x;   // p holds address of x
*p = 99;       // follow p -> changes x from 42 to 99!
std::cout << x;  // prints 99!`,
        },
        quickCheck: {
          questionZh: '如果接着再写一行 `int y = 5; p = &y; *p = 10;` 请问此时 `x` 和 `y` 分别是多少？',
          questionEn: 'If we next execute `int y = 5; p = &y; *p = 10;`, what are the final values of `x` and `y`?',
          hintZh: '看清楚 `p = &y;` 改的是谁？（是改纸条上的门牌号，还是改 x 房间里的内容？）',
          hintEn: 'Does `p = &y;` change the sticky note or x’s room?',
          answerZh: '`x` 还是 `99`，`y` 变成 `10`！因为 `p = &y` 只是擦掉纸条上 x 的地址改写成了 y 的地址，随后的 `*p = 10` 就只去修改 y 了。',
          answerEn: '`x` stays `99` and `y` becomes `10`! `p = &y` redirects the sticky note to y, so `*p = 10` modifies y only.',
        },
        takeawayZh: '区分清楚：`p` 是门牌号本身，`*p` 是门牌号屋子里的值，`&p` 是纸条自己的地址！',
        takeawayEn: '`p` = stored address, `*p` = target value at that address, `&p` = address of the pointer itself!',
      },
      {
        badgeZh: '双区内存 · Heap',
        badgeEn: 'Stack vs Heap',
        titleZh: '为什么需要 Heap（堆区）与 `new` / `delete`？',
        titleEn: 'Why Do We Need the Heap, `new`, and `delete`?',
        bulletsZh: [
          'Stack（栈区）全自动管理：局部变量进函数自动分配，离开 `}` 自动销毁——但数组大小必须在编译时定死，无法在运行时按用户输入动态变大！',
          'Heap（堆区）是自由租借的大仓库：用 `new int(10)` 或 `new int[n]` 在运行时随时申请任意大小的内存，且离开函数不会自动消失！',
          '自由的代价是责任：只要你 `new` 了一块堆内存，就必须亲自 `delete` 退房；`new[]` 申请的数组必须配对 `delete[]`！',
        ],
        bulletsEn: [
          'The Stack is automatic (freed at `}`), but local arrays have fixed compile-time sizes.',
          'The Heap lets you allocate any runtime size via `new int(10)` or `new int[n]`, persisting beyond the current function!',
          'With freedom comes responsibility: pair every `new` with `delete`, and every `new[]` with `delete[]`!',
        ],
        symbols: [
          { symbol: 'new T', zh: '在 Heap 堆区申请 1 个 T 对象的空间，返回它的指针地址。', en: 'Allocates 1 object of type T on the Heap and returns its pointer.' },
          { symbol: 'new T[n]', zh: '在 Heap 堆区申请连续 n 个 T 元素的数组，返回首元素地址。', en: 'Allocates a contiguous Heap array of n items; MUST be freed with `delete[]`.' },
          { symbol: 'delete p', zh: '把 p 指向的堆房间还给系统（注意：指针变量 p 本身还在栈上，记得紧接着写 `p = nullptr;`！）。', en: 'Frees the Heap block at p (the stack variable p still exists — immediately set `p = nullptr;`!).' },
        ],
        codeOrDiagram: {
          labelZh: '动态数组申请与归还标准模板',
          labelEn: 'Dynamic Array Allocation & Cleanup Template',
          content: `int n = 5;
int* arr = new int[n];   // runtime size on Heap!
arr[0] = 100;
// ... use arr ...
delete[] arr;            // brackets [] REQUIRED for arrays!
arr = nullptr;           // prevent accidental dangling use`,
        },
        quickCheck: {
          questionZh: '如果写了 `int* p = new int(10); int* q = new int(20); p = q;` 会立刻发生什么内存隐患？',
          questionEn: 'What memory bug happens immediately if you run `int* p = new int(10); int* q = new int(20); p = q;`?',
          answerZh: '孤儿内存泄漏（Orphaned Memory Leak）！装着 10 的那块堆内存再也没有任何指针记住它的门牌号了，永远无法 delete！正确做法是先 `delete p;` 再 `p = q;`。',
          answerEn: 'An Orphaned Memory Leak! Nobody holds the address of the `10` block anymore, so it can never be freed. Always `delete p;` BEFORE `p = q;`!',
        },
        takeawayZh: '黄金配对：`new` ↔ `delete`，`new[]` ↔ `delete[]`，释放完立刻置 `nullptr`！',
        takeawayEn: 'Always pair `new` with `delete`, `new[]` with `delete[]`, and null out freed pointers!',
      },
      {
        badgeZh: '两大杀手 Bug',
        badgeEn: 'Classic Memory Bugs',
        titleZh: '一眼识别内存两大噩梦：野指针（Dangling）与重复释放（Double Free）',
        titleEn: 'Spotting the 2 Deadliest Pointer Bugs: Dangling & Double Free',
        bulletsZh: [
          '野指针（Dangling Pointer）：房子已经 `delete` 退给房东了，但你手里的纸条还写着旧门牌号；再去 `*p` 读写会导致不可预测的崩溃（Undefined Behavior）！',
          '重复释放（Double Free）：如果 `p` 和 `q` 两个指针指着同一块堆房子，你先 `delete p;` 又 `delete q;`——程序立刻当场崩溃！',
          '好消息：`delete nullptr;` 在 C++ 里是 100% 安全的空操作！所以释放后顺手把指向它的指针全部置空，能消灭 90% 的指针惨案。',
        ],
        bulletsEn: [
          'Dangling Pointer: the Heap block was freed, yet a pointer still holds its stale address — dereferencing it triggers Undefined Behavior!',
          'Double Free: two pointers (`p` and `q`) share one Heap block and you delete both — instant runtime crash!',
          'Good news: `delete nullptr;` is a guaranteed safe no-op in C++, so nulling pointers after delete prevents Double Free!',
        ],
        codeOrDiagram: {
          labelZh: '危险代码 vs 安全代码对照',
          labelEn: 'Buggy vs Safe Cleanup Comparison',
          content: `// BUGGY (Double Free crash!):
int* p = new int(7);
int* q = p;
delete p;
delete q;      // CRASH! Same block freed twice!

// SAFE:
int* a = new int(7);
int* b = a;
delete a;      // Free the block ONCE
a = nullptr;   // Clear BOTH aliases!
b = nullptr;`,
        },
        quickCheck: {
          questionZh: '执行完 `delete p;` 之后，如果紧接着写 `p = nullptr; delete p;` 程序会崩溃吗？',
          questionEn: 'After `delete p; p = nullptr;`, will running `delete p;` a second time crash the program?',
          answerZh: '不会崩溃！C++ 语言标准明确规定 `delete nullptr;` 什么都不做，100% 安全。这正是养成“delete 后立刻 = nullptr”习惯的巨大价值！',
          answerEn: 'No crash! The C++ standard guarantees `delete nullptr;` is a harmless no-op — that’s why nulling after delete is such a powerful safety habit.',
        },
        takeawayZh: '记住：指针只是地址副本，同一块堆内存只能被 `delete` 恰好一次！',
        takeawayEn: 'Every single Heap allocation must be freed ONCE — never zero times (leak), never twice (crash)!',
      },
    ],
  },

  '60-u3': {
    unitId: '60-u3',
    deckTitleZh: 'CSCI 60 原创讲义 03：动态数组、Big Three 深拷贝与类模板',
    deckTitleEn: 'CSCI 60 Original Deck 03: Dynamic Arrays, Rule of Three & Templates',
    subtitleZh: '慢节奏精讲 · 图解浅拷贝崩溃、五步防弹 operator=、25% 缩容滞回与泛型蓝图',
    subtitleEn: 'Gentle Visual Pacing · Shallow vs Deep Copy Visuals, 5-Step operator=, Hysteresis & Templates',
    slides: [
      {
        badgeZh: '为什么需要 Big Three',
        badgeEn: 'Why Rule of Three?',
        titleZh: '浅拷贝（Shallow Copy）是怎么把程序炸崩的？',
        titleEn: 'How Default Shallow Copy Silently Corrupts & Crashes Your Program',
        visualId: 'shallow-vs-deep',
        bulletsZh: [
          '当你的类里藏着一个堆指针（比如 `int* data_`），如果你不自己写拷贝函数，C++ 会默认只复制指针的地址数值！',
          '结果惨案发生：`DynBag b = a;` 之后，`a.data_` 和 `b.data_` 指向堆里的**同一个数组**！',
          '灾难① 串味：你往 `b` 里改一个数，`a` 的数据莫名其妙被改坏；灾难② 崩溃：函数结束时 `a` 和 `b` 先后调用析构函数，把同一块堆数组 `delete[]` 两次（Double Free）！',
        ],
        bulletsEn: [
          'When a class owns a heap pointer (`int* data_`), C++’s compiler-generated copy only copies the pointer address!',
          'After `DynBag b = a;`, both `a.data_` and `b.data_` point to the EXACT SAME heap array!',
          'Disaster #1: mutating `b` silently corrupts `a`. Disaster #2: when `a` and `b` leave scope, both call `delete[]` on the same block -> Double Free crash!',
        ],
        codeOrDiagram: {
          labelZh: '什么时候会偷偷触发拷贝构造？（初学者常漏掉后两种！）',
          labelEn: '3 Places That Trigger the Copy Constructor',
          content: `DynBag b = a;         // 1. Explicit copy initialization
void inspect(DynBag x); // 2. Pass-by-value (without &)!
DynBag makeBag();       // 3. Return-by-value`,
        },
        quickCheck: {
          questionZh: '既然浅拷贝这么危险，为什么普通的 `Wallet` 类（只有 `int balance_;` 没有指针）不需要写 Big Three？',
          questionEn: 'Why does a plain `Wallet` class (only `int balance_;`, no pointers) NOT need a custom Rule of Three?',
          answerZh: '因为普通整数 `balance_` 直接住在对象内部，逐成员复制本身就是各自独立的副本，没有任何堆资源需要手动 `delete`！只有类拥有动态堆内存（或文件句柄等资源）时才必须写 Big Three。',
          answerEn: 'Because plain `int` fields live directly inside each object — copying them already creates independent values with no heap memory to free! Rule of Three is needed whenever a class manages raw dynamic resources.',
        },
        takeawayZh: '口诀：只要类里有 `new`，Big Three（析构、拷贝构造、拷贝赋值）一个都不能少！',
        takeawayEn: 'Whenever your class uses `new`, implement ALL THREE: Destructor, Copy Constructor, and `operator=`!',
      },
      {
        badgeZh: '三巨头 · operator=',
        badgeEn: 'Rule of Three · operator=',
        titleZh: '手把手拆解：五步防弹拷贝赋值运算符 `operator=`',
        titleEn: 'Step-by-Step: The Bulletproof 5-Step Copy Assignment `operator=`',
        bulletsZh: [
          '拷贝构造 `DynBag(const DynBag& rhs)` 是“从零造新对象”（自身还没有旧堆内存需要释放）。',
          '而拷贝赋值 `b = a;` 是把已有对象 `b` 覆盖掉——因此必须严格按下面 5 步走，一步都不能省、顺序不能反！',
        ],
        bulletsEn: [
          'Copy Constructor `DynBag(const DynBag& rhs)` builds a brand-new object from scratch (no old heap array to free yet).',
          'Copy Assignment `b = a;` overwrites an ALREADY-EXISTING object `b` — so it must follow the 5 steps below in exact order!',
        ],
        symbols: [
          { symbol: 'this', zh: '指向“当前对象自己”的隐藏指针（在 `b = a;` 中，`this` 就是 `&b`）。', en: 'Hidden pointer to the current object (`&b` during `b = a;`).' },
          { symbol: '*this', zh: '解引用 `this`，代表当前对象本体；末尾 `return *this;` 让链式赋值 `c = b = a;` 成为可能！', en: 'Dereferenced current object; returning `*this` enables chained `c = b = a;`!' },
          { symbol: 'rhs', zh: 'Right-Hand Side 的缩写，指等号右边的源对象（如 `a`）。', en: 'Abbreviation for Right-Hand Side (the source object being copied from).' },
        ],
        codeOrDiagram: {
          labelZh: '五步防弹模板（背下来考场和工程通吃！）',
          labelEn: 'The Bulletproof 5-Step operator= Template',
          content: `DynBag& DynBag::operator=(const DynBag& rhs) {
  if (this == &rhs) return *this;  // Step 1: Self-assignment guard (a = a)
  delete[] data_;                  // Step 2: Free my OLD heap array (no leak)
  size_ = rhs.size_;
  cap_  = rhs.cap_;
  data_ = new int[cap_];           // Step 3: Allocate my OWN fresh heap array
  for (size_t i = 0; i < size_; ++i)
    data_[i] = rhs.data_[i];       // Step 4: Deep-copy every element
  return *this;                    // Step 5: Return *this for chaining
}`,
        },
        quickCheck: {
          questionZh: '如果偷懒删掉了第 1 步 `if (this == &rhs) return *this;`，当有人写出 `a = a;` 时会发生什么灾难？',
          questionEn: 'What disaster happens on `a = a;` if you omit Step 1 (`if (this == &rhs) return *this;`)?',
          answerZh: '第 2 步 `delete[] data_;` 会瞬间把 `a` 自己唯一的数据炸毁！紧接着第 4 步 `rhs.data_[i]` 就在读取刚刚被自己释放掉的垃圾内存，原数据永久丢失！',
          answerEn: 'Step 2 (`delete[] data_;`) immediately destroys `a`’s own array! Then Step 4 tries to copy from `rhs.data_` — which was the exact same now-freed garbage memory!',
        },
        takeawayZh: '五字口诀：防自赋 → 删旧堆 → 建新堆 → 逐个抄 → 返自身！',
        takeawayEn: '5 steps: Guard self -> Free old -> Allocate new -> Deep copy -> Return *this!',
      },
      {
        badgeZh: '扩缩容与泛型',
        badgeEn: 'Resizing & Templates',
        titleZh: '×2 扩容 + 25% 缩容滞回 & 为什么模板必须写在 `.h` 里？',
        titleEn: '2× Growth, 25% Shrink Hysteresis & Why Templates Live in `.h`',
        bulletsZh: [
          '扩容为什么翻倍（×2）而不是每次 +1？每次 +1 会导致插 n 个数复制 1+2+...+n = O(n²) 次；翻倍扩容均摊每次插入只需 **O(1)**！',
          '缩容为什么等到 **25%（`size <= cap/4`）** 才减半，而不是 50%？若 50% 就减半，缩完瞬间 100% 满，再插 1 个又触发 ×2 扩容（临界抖动 Thrashing）！等到 25% 缩完刚好 50%，稳如泰山！',
          '类模板 `template <typename T>` 是“代码蓝图”而非编译好的机器码：编译器必须在调用处看到完整模板正文才能现场生成 `Bag<int>` / `Bag<string>`，所以实现必须放在 `.h`（或被 `.h` 包含的 `.template`）中！',
        ],
        bulletsEn: [
          'Growing by +1 costs O(n²) total copies; doubling (`cap *= 2`) achieves amortized **O(1)** per push!',
          'Shrinking at 50% leaves the array 100% full, causing O(n) thrashing on alternating push/pop; shrinking at **25%** (`size <= cap/4`) lands cleanly at 50%!',
          'Templates (`template <typename T>`) are blueprints instantiated at each call site — so their method bodies MUST live in `.h` (or a `.template` file `#include`d by `.h`), never a separate `.cpp`!',
        ],
        symbols: [
          { symbol: 'template <typename T>', zh: '泛型声明：把类型 `T` 当成占位符，调用时填 `int` 或 `string` 自动生成对应版本！', en: 'Generic parameter: `T` is a type placeholder instantiated on demand (e.g. `Bag<int>`).' },
          { symbol: 'Bag<T>::push', zh: '类外定义模板函数时，类名后必须带上 `<T>`，而且函数上方必须再写一遍 `template <typename T>`。', en: 'Out-of-line template method syntax: requires both `template <typename T>` above and `<T>::`.' },
        ],
        codeOrDiagram: {
          labelZh: '模板类声明 + 25% 缩容检查示例',
          labelEn: 'Template Class + 25% Shrink Hysteresis Example',
          content: `template <typename T>
class Bag {
  T* data_;
  size_t size_, cap_;
public:
  void shrinkIfNeeded() {
    if (cap_ > 2 && size_ <= cap_ / 4) {
      resize(cap_ / 2); // lands safely at 50% full!
    }
  }
};`,
        },
        quickCheck: {
          questionZh: '假设一个动态数组容量 cap = 8，当前元素 size = 4。删掉 1 个元素变成 size = 3，按照 25% 缩容法则，此刻应该缩容吗？',
          questionEn: 'A dynamic array has cap = 8 and size = 4. After removing 1 item (size = 3), should it shrink under the 25% rule?',
          answerZh: '不应该缩！因为 `cap / 4 = 8 / 4 = 2`，现在 `size = 3 > 2`，不触发缩容。只有删到 `size <= 2` 时才把容量减半为 4，这样缩完正好装 2/4 = 50%！',
          answerEn: 'No! `cap / 4 = 2`, and `3 > 2`. Wait until `size <= 2`, then halve capacity to 4 (landing cleanly at 2/4 = 50%)!',
        },
        takeawayZh: '×2 扩容 + 1/4 缩容保证任意增删序列均摊 O(1)；模板代码必须留在头文件中！',
        takeawayEn: '2× grow + 25% shrink = amortized O(1); template definitions always stay in headers!',
      },
    ],
  },

  '60-u4': {
    unitId: '60-u4',
    deckTitleZh: 'CSCI 60 原创讲义 04：递归调用栈、单链表穿针引线与迭代器',
    deckTitleEn: 'CSCI 60 Original Deck 04: Recursion, Linked Lists & Custom Iterators',
    subtitleZh: '慢节奏精讲 · 图解链表删头防断链、俄罗斯套娃递归回溯与 range-for 底层展开',
    subtitleEn: 'Gentle Visual Pacing · Linked List Wiring Diagram, Nesting-Doll Recursion & Iterator Protocol',
    slides: [
      {
        badgeZh: '递归直觉',
        badgeEn: 'Recursion Stack',
        titleZh: '用「俄罗斯套娃」看懂递归递进（压栈）与回溯（弹栈）',
        titleEn: 'Understanding Recursion Like Nesting Dolls (Push vs Unwind)',
        bulletsZh: [
          '写递归永远先写两件事：① **Base Case（终止条件）**——没有它就会无限套娃直到 Stack Overflow 崩溃；② **规模严格缩小**的递归调用！',
          '把代码写在递归调用**前面**：顺着“拆套娃”正序执行。',
          '把代码写在递归调用**后面**：等拆到最小套娃触底反弹，“装套娃回溯”时按严格**逆序**执行！',
        ],
        bulletsEn: [
          'Every sound recursion needs (1) a **Base Case** to stop (avoiding Stack Overflow) and (2) a strictly smaller subproblem.',
          'Code BEFORE the recursive call runs top-down while pushing stack frames.',
          'Code AFTER the recursive call runs bottom-up in exact **reverse order** while unwinding!',
        ],
        codeOrDiagram: {
          labelZh: '仅仅调换 1 行位置，输出顺序完全相反！',
          labelEn: 'Moving 1 Line Reverses the Entire Output Order!',
          content: `void printReverse(Node* p) {
  if (p == nullptr) return;     // Base Case: stop at end of list
  printReverse(p->next);        // Dive all the way to the tail first
  std::cout << p->data << " ";  // Prints while unwinding: tail -> head!
}`,
        },
        quickCheck: {
          questionZh: '对链表 `30 -> 20 -> 10 -> nullptr` 调用上面的 `printReverse(head)`，屏幕最先打印出的数字是谁？',
          questionEn: 'Calling `printReverse(head)` on `30 -> 20 -> 10 -> nullptr`, which number prints FIRST?',
          answerZh: '最先打印 **`10`**！因为 30 还没来得及打印就递归叫了 20，20 叫了 10，10 遇到 `nullptr` 触底返回，于是 10 最先执行 `cout`，接着 20，最后 30 → 输出 `10 20 30`！',
          answerEn: '**`10`** prints first! Calls dive 30 -> 20 -> 10 -> nullptr, then unwind in reverse: `10 20 30`!',
        },
        takeawayZh: '递归自带“免费调用栈”：想倒序处理单链表又不想改指针？把动作放在递归调用后面就行！',
        takeawayEn: 'The call stack gives you reverse order for free — just place your action after the recursive call!',
      },
      {
        badgeZh: '链表接线图',
        badgeEn: 'Linked List Wiring',
        titleZh: '图解单链表核心陷阱：`Node*&` 与防断链删头三步曲',
        titleEn: 'Visualizing Linked List Wiring: `Node*&` & Safe 3-Step Head Removal',
        visualId: 'linked-list-wiring',
        bulletsZh: [
          '为什么数组插删中间要挪动 O(n) 个元素，而链表已知前驱节点就能 O(1) 改箭头？因为链表节点分散在堆里，靠 `next` 指针串联成火车！',
          '只要函数可能修改调用方的 `head` 指针本身（如头插、删头），参数必须是**指针的引用 `Node*& head`**！',
          '删头节点严格按上图三步走：① `Node* temp = head;` ② `head = head->next;` ③ `delete temp;`。顺序一反就会泄漏或崩溃！',
        ],
        bulletsEn: [
          'Nodes live anywhere on the Heap connected by `next` links — O(1) insertion/deletion once positioned, O(n) to walk to index k.',
          'Whenever a helper modifies the caller’s `head` pointer, accept **`Node*& head`** (reference to a pointer)!',
          'Follow the strict 3-step head removal in the diagram above: save `temp` -> advance `head` -> `delete temp`!',
        ],
        symbols: [
          { symbol: 'p->data', zh: '箭头运算符：等价于 `(*p).data`，表示“顺着指针 p 找到那个节点，取出它的 data 成员”。', en: 'Arrow operator: shorthand for `(*p).data` — dereference pointer p and read field `data`.' },
          { symbol: 'Node*& head', zh: '从右往左念：“head 是对一个 Node* 指针的引用”，改它就能真更新外面的 head！', en: 'Read right-to-left: “a reference to a Node* pointer” — lets the function update caller’s head!' },
        ],
        quickCheck: {
          questionZh: '如果删头时忘了保存 `temp`，直接写 `head = head->next;`（也没写 delete），会造成什么后果？',
          questionEn: 'If you skip `temp` and just write `head = head->next;` without calling `delete`, what goes wrong?',
          answerZh: '虽然程序暂时不会崩溃，但原来的头节点变成无人指向的**孤儿内存泄漏（Memory Leak）**！每删一个节点就永久漏一块堆内存。',
          answerEn: 'The old head becomes an unreachable **Memory Leak**! It stays allocated on the Heap forever.',
        },
        takeawayZh: '动链表指针前永远先问一句：改完这根箭头后，还有人抓着被摘下来的节点吗？',
        takeawayEn: 'Before moving any link, verify another pointer still holds every node you need to reach or delete!',
      },
      {
        badgeZh: '迭代器协议',
        badgeEn: 'Iterator Protocol',
        titleZh: '揭秘 C++11 `for (int x : container)` 背后的统一抽象',
        titleEn: 'Under the Hood of C++11 Range-For & Custom Iterators',
        bulletsZh: [
          '不管你的容器底层是数组、单链表，还是奇偶双链表（如 Parity），只要你提供 `begin()`、`end()` 和一个小巧的 Iterator 类，外部代码就能用完全一样的语法遍历！',
          '自定义迭代器只需重载三个最核心的运算符：`*it`（取值）、`++it`（前进一步）、`it1 != it2`（判断是否到达终点 `end()`）。',
          '双轨归并迭代器思路：同时攥着偶数链指针 `currE` 与奇数链指针 `currO`，每次比较较小值吐出，并只推进那一轨（注意先判空再解引用！）。',
        ],
        bulletsEn: [
          'Whether backed by an array, linked list, or dual even/odd lists, providing `begin()`, `end()`, and an Iterator unlocks unified traversal!',
          'An iterator needs just 3 core operators: `*it` (dereference), `++it` (advance), and `!=` (check against `end()`).',
          'Dual-track merge iterators track `currE` and `currO`, check nullptr guards first, emit the smaller value, and advance only that track!',
        ],
        symbols: [
          { symbol: 'operator++()', zh: '前缀递增 `++it`：直接推进并返回引用 `*this`（零拷贝，循环里推荐优先写 `++it`）。', en: 'Prefix `++it`: advances in place and returns `*this` (preferred in loops).' },
          { symbol: 'operator++(int)', zh: '后缀递增 `it++`：括号里这个不用的 `int` 是 C++ 专门用来区分前缀和后缀的“哑元标记”！', en: 'Postfix `it++`: the dummy `int` parameter tells the compiler this is postfix, not prefix!' },
        ],
        codeOrDiagram: {
          labelZh: '编译器对 range-for 循环的真实等价翻译',
          labelEn: 'How the Compiler Desugars Range-For',
          content: `// What you write:
for (int x : container) { std::cout << x << " "; }

// What C++ translates it into automatically:
for (auto it = container.begin(); it != container.end(); ++it) {
  int x = *it;
  std::cout << x << " ";
}`,
        },
        quickCheck: {
          questionZh: '为什么 `end()` 返回的迭代器通常指向“最后一个元素的下一个位置（例如链表的 `nullptr`）”，而不是指向最后一个元素本身？',
          questionEn: 'Why does `end()` point ONE PAST the last element (e.g., `nullptr`) instead of pointing at the last element itself?',
          answerZh: '因为循环条件是 `it != end()`！如果 `end()` 指向最后一个元素，循环会在到达最后一项时立刻停止、漏掉最后一个元素；而且对空容器来说，`begin() == end()` 也正好自然成立！',
          answerEn: 'Because loops check `it != end()`! Pointing one-past-the-end ensures the final element IS visited, and naturally makes `begin() == end()` for empty containers!',
        },
        takeawayZh: '迭代器是连接“各种数据结构”与“通用算法”的万能插头！',
        takeawayEn: 'Iterators are the universal adapter connecting any container to generic algorithms!',
      },
    ],
  },

  '60-u5': {
    unitId: '60-u5',
    deckTitleZh: 'CSCI 60 原创讲义 05：OOP 继承体系与 STL 容器实战速查',
    deckTitleEn: 'CSCI 60 Original Deck 05: OOP Inheritance & STL Container Mastery',
    subtitleZh: '慢节奏精讲 · 图解 is-a 继承、构造析构顺序与四大 STL 容器选型指南',
    subtitleEn: 'Gentle Visual Pacing · Inheritance Hierarchy, Lifecycle Order & STL Container Selection Guide',
    slides: [
      {
        badgeZh: '继承 · is-a',
        badgeEn: 'Inheritance · is-a',
        titleZh: '公有继承、protected 权限与构造/析构顺序',
        titleEn: 'Public Inheritance, `protected` Access & Constructor/Destructor Order',
        visualId: 'inheritance-stl',
        bulletsZh: [
          '公有继承（`class Dog : public Animal`）表达“is-a（是一种）”关系：狗是一种动物，自动复用父类的通用状态与方法！',
          '权限三阶梯：`public` 谁都能碰，`protected` 只有自己和亲生子类能碰，`private` 连子类都不能直接碰（必须走父类接口）。',
          '出生与退场顺序像穿脱衣服：**构造先父后子**（先打地基再盖楼），**析构先子后父**（先拆楼顶再拆地基）！',
        ],
        bulletsEn: [
          'Public inheritance (`class Dog : public Animal`) models an “is-a” relationship, reusing base state and behavior.',
          'Access levels: `public` (everyone), `protected` (class + derived subclasses), `private` (class only).',
          'Lifecycle order: **Constructors run Base -> Derived** (foundation first); **Destructors run Derived -> Base** (reverse order)!',
        ],
        symbols: [
          { symbol: ': public Base', zh: '公有继承语法：保留父类成员的 public/protected 访问级别。', en: 'Public inheritance: preserves public/protected visibility in the derived class.' },
          { symbol: ': Animal(n)', zh: '在子类构造函数的初始化列表里把参数交给父类构造函数去初始化基类部分。', en: 'Base initializer delegation: constructs the Animal subobject before Dog’s own fields.' },
        ],
        codeOrDiagram: {
          labelZh: '子类委托父类构造示例',
          labelEn: 'Derived Constructor Delegating to Base',
          content: `class Dog : public Animal {
  std::string breed_;
public:
  Dog(const std::string& n, const std::string& b)
      : Animal(n), breed_(b) {} // Base constructed FIRST!
};`,
        },
        quickCheck: {
          questionZh: '创建局部对象 `Dog d("Milo", "Corgi");` 并在函数结束销毁它，请问 `~Animal()` 和 `~Dog()` 谁先执行？',
          questionEn: 'When local object `Dog d("Milo", "Corgi");` leaves scope, which destructor runs first: `~Animal()` or `~Dog()`?',
          answerZh: '**`~Dog()` 先执行，然后才执行 `~Animal()`**！因为子类可能依赖父类的成员，必须先把子类拆干净，最后再拆父类地基。',
          answerEn: '**`~Dog()` runs first, then `~Animal()`** — always exact reverse of construction order!',
        },
        takeawayZh: '口诀：构造先父后子，析构先子后父！组合（has-a）优先，真有 is-a 关系再用继承。',
        takeawayEn: 'Construct Base -> Derived; Destroy Derived -> Base! Prefer composition unless a true is-a applies.',
      },
      {
        badgeZh: 'STL 容器选型',
        badgeEn: 'STL Containers',
        titleZh: '写工程题怎么一眼选对 STL 容器？（复杂度实战决策）',
        titleEn: 'How to Pick the Right STL Container Instantly',
        bulletsZh: [
          '默认首选 **`std::vector<T>`**：内存连续对 CPU 缓存最友好，下标 `[i]` O(1)，尾部 `push_back` 均摊 O(1)。',
          '需要自动排序 + 去重 / 范围查询：选 **`std::set` / `std::map`**（底层平衡树，每次操作严格 O(log n)）。',
          '只关心“存不存在”或“统计出现次数”且不要求顺序：选 **`std::unordered_set` / `std::unordered_map`**（底层哈希表，平均 O(1) 极速！）。',
        ],
        bulletsEn: [
          'Default choice: **`std::vector<T>`** — contiguous cache-friendly memory, O(1) `[i]`, amortized O(1) `push_back`.',
          'Need sorted keys or range queries: **`std::set` / `std::map`** — balanced BST with guaranteed O(log n) ops.',
          'Need blazing-fast membership/frequency counts without sorting: **`std::unordered_map`** — average O(1) hash lookup!',
        ],
        codeOrDiagram: {
          labelZh: '3 行搞定词频统计（`unordered_map` 实战）',
          labelEn: '3-Line Word Frequency Counter with `unordered_map`',
          content: `std::unordered_map<std::string, int> freq;
for (const std::string& word : words) {
  freq[word]++; // auto-inserts 0 if missing, then increments!
}`,
        },
        quickCheck: {
          questionZh: '你要处理 10 万条登录记录，快速统计每个用户名登录了多少次（不要求按字母顺序输出），选 `std::map` 还是 `std::unordered_map` 更快？',
          questionEn: 'Counting login frequencies for 100,000 usernames (sorted order NOT needed): is `std::map` or `std::unordered_map` faster?',
          answerZh: '**`std::unordered_map` 更快**！它用哈希表实现，平均每次查询/更新只需 O(1)，而 `std::map` 每次都要走 O(log n) 的平衡树比较。',
          answerEn: '**`std::unordered_map`**! Hash lookup averages O(1) vs O(log n) tree traversal in `std::map`.',
        },
        takeawayZh: '学懂手写底层数组和链表（CSCI 60），就是为了在 CSCI 61/62 和工程里胸有成竹地选对容器！',
        takeawayEn: 'Building arrays & lists by hand in CSCI 60 gives you total mastery over STL in CSCI 61 & 62!',
      },
    ],
  },
};
