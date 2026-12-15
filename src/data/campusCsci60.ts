import type { CampusUnit } from '../types';

export const CSCI60_UNITS: CampusUnit[] = [
  {
    id: '60-u1',
    course: 'csci60',
    weekLabel: 'Week 1–3',
    title: 'C++ 起步、面向对象封装与运算符重载',
    englishTitle: 'C++ Basics, Classes, Three-File Separation & Operator Overloading',
    summary: '从 Python 过渡到强类型 C++，掌握终端 g++ 编译、class 封装、三文件分离（.h/.cpp/driver）、const 成员函数、friend 友元以及运算符重载。',
    linkedLabId: 'w60-gpp',
    keyTakeaways: [
      '头文件保护宏（#ifndef / #define / #endif）防止重复包含编译错误',
      '成员函数（隐式 this，如 a += b）vs 非成员函数（对称转换，如 a + b）vs friend 友元（如 operator<<）',
      '初始化列表 Duration(int m) : mins(m) 比在构造函数体内赋值更高效且能初始化 const 成员',
      '警惕 Most Vexing Parse：BankAccount acct1(); 会被编译器当成函数声明而非 0 参对象！',
    ],
    mikeNotes: [
      '在 bank汉化.cpp 中重点标注了 BankAccount acct1(); 的陷阱——0 参构造不要加空括号，直接写 BankAccount acct1;。',
      'Lab 2 ModInt 用 Spotify 180 首歌循环切歌来理解取模运算：第 175 首跳 6 首回到第 1 首，不同模数相加会进入 (-1, -1) 错态。',
      'HW2 Histogram 踩过两个真实坑：min() 写反了比较符号，以及打印直方图先漏了频率为 0 的刻度，后来改到 [min, max] 区间才完美。',
    ],
    lectureMaterials: [
      { title: 'basics汉化.cpp（82 条中文批注）', path: 'csci60/CSCI60/3-basics/basics汉化.cpp', badge: '批注代码' },
      { title: 'bank汉化.cpp（封装与构造陷阱）', path: 'csci60/CSCI60/4-bank/bank汉化.cpp', badge: '批注代码' },
      { title: 'duration汉化.h（运算符重载详解）', path: 'csci60/CSCI60/6-diver/translation/duration汉化.h', badge: '批注代码' },
      { title: 'bag汉化.h（类不变式与静态容器）', path: 'csci60/CSCI60/7-bag/translation/bag汉化.h', badge: '批注代码' },
    ],
    practiceCodeRefs: [
      { title: 'driver汉化.cpp（多文件测试）', path: 'csci60/CSCI60/6-diver/translation/driver汉化.cpp', badge: '课堂代码' },
      { title: 'bagtests汉化.cpp', path: 'csci60/CSCI60/7-bag/translation/bagtests汉化.cpp', badge: '测试代码' },
    ],
    practiceQuestions: [
      {
        id: '60-u1-p1',
        prompt: '下面哪一行代码在 C++ 中实际上声明了一个函数，而不是用无参构造函数创建 BankAccount 对象？',
        code: 'BankAccount a;\nBankAccount b();\nBankAccount c(100);\nBankAccount d{};',
        options: ['BankAccount a;', 'BankAccount b();', 'BankAccount c(100);', 'BankAccount d{};'],
        correctIndex: 1,
        explanation: 'BankAccount b(); 触发经典的 Most Vexing Parse，编译器会将其解析为“返回 BankAccount 且无参的函数声明 b”。',
        mikeTip: 'Mike 在 bank汉化.cpp 里专门圈出了这个坑：0 参构造千万别加空括号！',
      },
      {
        id: '60-u1-p2',
        prompt: '在 Duration 类中，为什么重载输出流 operator<< 通常写成非成员（可为 friend）函数而不是成员函数？',
        options: [
          '因为 C++ 禁止成员函数重载位运算符',
          '因为左操作数是 std::ostream（如 cout），我们无法修改标准库 ostream 类来添加成员函数',
          '因为成员函数不能返回引用',
          '因为非成员函数运行速度更快',
        ],
        correctIndex: 1,
        explanation: '二元运算符的成员重载要求左操作数是当前类的对象（this）。写 cout << d 时左操作数是 ostream，因此必须是非成员函数。',
      },
      {
        id: '60-u1-p3',
        prompt: '对于静态数组容器 Bag，下列哪项最准确描述了“Class Invariant（类不变式）”？',
        options: [
          '只在构造函数开始前成立的临时条件',
          '所有公开成员函数执行前后都必须始终保持为真的对象内部状态约束（如 0 <= size_ <= CAPACITY）',
          '所有成员变量都必须声明为 const',
          '必须使用动态内存分配',
        ],
        correctIndex: 1,
        explanation: '类不变式定义了对象合法状态的边界（例如有效元素紧致存放在 data_[0..size_-1]），构造函数建立它，每个成员函数维护它。',
      },
    ],
    lab: {
      title: 'Lab 1–3：Linux 终端、ModInt 模整数与 biguint 超大整数',
      description: '从命令行 g++ 编译起步，用 ModInt 模拟 Spotify 歌单循环，再挑战用固定数组逆序存储超大整数 biguint。',
      materialRefs: [
        { title: 'Lab 1 Linux 入门指南 (Mac)', path: 'csci60/CSCIlab/Lab 1 Intro to Linux and C++/linux intro-Mac.pdf', badge: 'Mac PDF' },
        { title: 'Lab 1 Linux 入门指南 (PC/Windows)', path: 'csci60/CSCIlab/Lab 1 Intro to Linux and C++/linux intro-PC.pdf', badge: 'Win PDF' },
        { title: 'Finding full path to a file.pdf', path: 'csci60/CSCIlab/Lab 1 Intro to Linux and C++/Finding full path to a file.pdf', badge: '路径指南' },
        { title: 'Linux Extra Optional Practice.pdf', path: 'csci60/CSCIlab/Lab 1 Intro to Linux and C++/Linux Extra Optional Practice.pdf', badge: '加练' },
        { title: 'Lab 2 ModInt 报告', path: 'csci60/CSCIlab/Lab 2 Classes/lab2NEO/lab 2 report.pdf', badge: '报告' },
        { title: 'Lab 3 biguint 报告', path: 'csci60/CSCIlab/Lab 3 biguint/lab 3 report.pdf', badge: '报告' },
        { title: 'Lab 3 biguint 实现', path: 'csci60/CSCIlab/Lab 3 biguint/bigunit.cpp', badge: '源码' },
      ],
      steps: [
        {
          title: 'Step 1 · 终端三文件联合编译',
          instruction: 'C++ 多文件工程中，需要将类实现 .cpp 和测试驱动 main.cpp 一起传给 g++（头文件 .h 不直接放编译参数里）。',
          commandOrHint: 'g++ -std=c++11 -Wall modint.cpp main.cpp -o modint_test && ./modint_test',
          verifyQuestion: {
            prompt: '如果只运行 g++ main.cpp 而忘了把 modint.cpp 一起编译，通常会报哪一类错误？',
            options: ['语法错误 (Syntax Error)', '链接错误 (Undefined symbols / Linker Error)', '运行时除零错误', '头文件找不到错误'],
            correctIndex: 1,
            explanation: '编译阶段只靠 .h 的声明通过了，但链接阶段找不到 modint.cpp 里成员函数的实现体，从而报 Undefined symbols。',
          },
        },
        {
          title: 'Step 2 · biguint 低位逆序存储直觉',
          instruction: '在 Lab 3 中，字符串 "1234" 逆序存入数组：data_[0]=4, data_[1]=3, data_[2]=2, data_[3]=1，这样竖式加法从 i=0 往高位进位最自然！',
          commandOrHint: "data_[k] = s[s.size() - 1 - k] - '0';",
        },
      ],
    },
    homework: {
      title: 'HW1–HW3：Wordle 词海破译、Histogram 频谱统计与 Lexicon 文献集合',
      scenario: 'HW2 中你要统计文件中 0~MAX 分数的频率分布并打印星号直方图；HW3 则要读入《美国宪法》和《安娜·卡列尼娜》实现去重词典与集合运算（|, &, ^）。',
      specPath: 'csci60/CSCI60/hw2/hw2.pdf',
      solutionPaths: [
        { title: 'HW1 Wordle 原题面 PDF', path: 'csci60/CSCI60/hw1/hw1.pdf', badge: 'HW1 PDF' },
        { title: 'HW2 Histogram 个人提交（含调试日志）', path: 'csci60/CSCI60/hw2/HW2 by myself/histogram.cpp', badge: '源码' },
        { title: 'HW2 汉化实现文件', path: 'csci60/CSCI60/hw2/汉化版/histogram实现文件.cpp', badge: '批注' },
        { title: 'HW3 Lexicon 原题面 PDF', path: 'csci60/CSCI60/hw3/hw3.pdf', badge: 'HW3 PDF' },
        { title: 'HW3 Lexicon 题目汉化', path: 'csci60/CSCI60/hw3/hw3汉化.docx', badge: '文档' },
      ],
      pitfallSummary: 'Mike 在 HW2 调试时曾误把 min() 写成 counts[i] > minimum，且打印直方图时第一次漏掉了频率为 0 的中间刻度。',
      codeSnippet: `// HW2 Histogram: 打印从最小出现值到最大出现值的星号柱状图
size_t low = h.min(), high = h.max();
for (size_t val = low; val <= high; ++val) {
  out << val << ": ";
  for (size_t k = 0; k < h[val]; ++k) out << '*';
  out << '\\n';
}`,
      challengePrompt: '如果数据中只出现了数字 2, 2, 5（即 counts[2]=2, counts[5]=1, 其余为 0），为什么循环条件必须写成 val 从 low 到 high 而不是只在 counts[val] > 0 时打印？',
      options: [
        '因为直方图横轴需要连续展示 [min, max] 区间，频率为 0 的刻度（3 和 4）也应保留空行以反映真实分布',
        '因为 C++ for 循环不支持 if 过滤',
        '因为 counts[3] 会越界崩溃',
        '没有区别，两种输出完全一样',
      ],
      correctIndex: 0,
      explanation: '直方图需要忠实展示值域跨度，3 和 4 虽频率为 0 但处于 [2, 5] 区间内，必须显示为空行才能看出分布空洞。',
    },
    exam: {
      title: 'Unit 1 随堂测验（C++ 基础与类设计）',
      durationMinutes: 10,
      questions: [
        {
          id: '60-u1-e1',
          prompt: '在 const 成员函数 int getBalance() const; 中，末尾的 const 承诺了什么？',
          options: [
            '返回值不能被修改',
            '该函数不会修改调用对象的任何非 mutable 成员变量（this 为指向 const 对象的指针）',
            '函数内部不能声明局部变量',
            '只能被全局常量调用',
          ],
          correctIndex: 1,
          explanation: '成员函数末尾的 const 修饰隐式 this 指针，保证不修改对象内部状态，因此 const 对象和 const 引用也能安全调用它。',
        },
        {
          id: '60-u1-e2',
          prompt: '已知 ModInt a(175, 180); 执行 a.plusEq(ModInt(6, 180)); 后，a 的值变为多少？',
          options: ['181', '1', '0', '-1'],
          correctIndex: 1,
          explanation: '(175 + 6) % 180 = 181 % 180 = 1，就像 180 首歌的歌单循环切回第 1 首。',
        },
        {
          id: '60-u1-e3',
          prompt: '如果在类外定义成员函数 Duration::operator+=，以下写法正确的是？',
          options: [
            'void operator+=(Duration rhs)',
            'void Duration::operator+=(const Duration& rhs)',
            'friend void Duration::operator+=(const Duration& rhs)',
            'Duration::void operator+=(const Duration& rhs)',
          ],
          correctIndex: 1,
          explanation: '类外定义成员函数必须带作用域解析符 Duration::，且绝不能在 .cpp 实现处重复写 friend 关键字。',
        },
      ],
    },
  },
  {
    id: '60-u2',
    course: 'csci60',
    weekLabel: 'Week 4–5',
    title: '指针、Stack/Heap 内存图与期中实战',
    englishTitle: 'Pointers, Memory Diagrams, Orphaned Memory & Midterm',
    summary: '建立 C++ 最核心的心智模型：用 Mike 标志性的「自下而上栈 + 右侧堆」内存图看透指针指向、解引用、堆分配与孤儿内存泄漏。',
    linkedLabId: 'w60-memory',
    keyTakeaways: [
      '& 在变量前是取地址（address-of），在类型后是引用（reference）；* 在类型旁是指针声明，在表达式中是解引用（dereference）',
      '栈（Stack）自动管理作用域生命周期；堆（Heap）通过 new 申请，必须手动 delete/delete[] 释放',
      '当指向某块堆内存的最后一个指针被改写或离开作用域前未 delete，就会产生不可回收的孤儿内存（Memory Leak）',
      'delete p 只释放堆上的块，p 变量本身仍在栈上且保留旧地址（悬空指针），最佳习惯是紧接着写 p = nullptr;',
    ],
    mikeNotes: [
      'Mike 手绘规范：栈帧从下往上画（main 在最底），方框左边写值、右边写十六进制地址，红色箭头指向目标格子，delete 时直接把堆格子擦掉并改画 -> nullptr！',
      'pointers.cpp 里写满 224 行中文注释，把数组名退化为首元素指针和指针算术 p + 1（实际加 sizeof(*p) 字节）拆得透彻无比。',
      '期中实考 Q4 Tracing 曾因漏写 delete[] arr; 被扣分——这正是我们做「孤儿内存幽灵」告警机制的灵感来源！',
    ],
    lectureMaterials: [
      { title: 'Mike 手绘内存图画法规范', path: 'csci60/CSCI60/9-pointers/pointers/memory diagram画法（从下往上画，左边存储值，右边写地址）.jpg', badge: '手绘' },
      { title: 'pointers.cpp（224 条批注精华）', path: 'csci60/CSCI60/9-pointers/pointers/pointers.cpp', badge: '批注代码' },
      { title: 'HW4 内存演变图 #12（delete 擦除示意）', path: 'csci60/CSCI60/hw4/memory diagram12.jpg', badge: '手绘' },
      { title: 'Week 4 随堂小测题目', path: 'csci60/CSCI60/9-pointers/Week 4 suprise test/小测题目.docx', badge: '小测' },
    ],
    practiceCodeRefs: [
      { title: 'HW4 selfquiz.cpp（ASCII 内存图）', path: 'csci60/CSCI60/hw4/selfquiz.cpp', badge: '自测' },
      { title: 'Week 4 rewrite1.cpp', path: 'csci60/CSCI60/9-pointers/Week 4 suprise test/rewrite1.cpp', badge: '练习' },
    ],
    practiceQuestions: [
      {
        id: '60-u2-p1',
        prompt: '阅读下列代码，哪一行首次造成了「孤儿内存（Orphaned Memory / Memory Leak）」？',
        code: '1: int* p = new int(10);\n2: int* q = new int(20);\n3: p = q;\n4: delete q;',
        options: ['第 1 行', '第 2 行', '第 3 行', '第 4 行'],
        correctIndex: 2,
        explanation: '执行第 3 行 p = q; 后，原来存放 10 的那块堆内存再也没有任何指针指向它，立刻变成无法释放的孤儿内存！',
        mikeTip: '去 Interactive Lab 的「Stack & Heap 内存画布」里亲手跑一遍，第 3 行瞬间就会冒出红色幽灵警报！',
      },
      {
        id: '60-u2-p2',
        prompt: '假设 int a = 42; int* p = &a; 下面哪个表达式的类型是 int**（指向 int* 的指针）？',
        options: ['*p', '&a', '&p', 'p'],
        correctIndex: 2,
        explanation: 'p 的类型是 int*，对 p 再取地址 &p 就是“p 变量自己在栈上的地址”，类型为 int**。',
      },
    ],
    lab: {
      title: 'Lab 4：指针类型辨析与指针算术实验',
      description: '通过 7 步合法性辨析彻底区分值、引用、指针，观察指针算术与未定义行为，并用指针参数返回多个计算结果（max_avg）。',
      materialRefs: [
        { title: 'lab4-explain-2.cpp', path: 'csci60/CSCIlab/Lab 4 Pointers/lab4-explain-2.cpp', badge: '源码' },
        { title: 'lab4-ptr-arith.cpp', path: 'csci60/CSCIlab/Lab 4 Pointers/lab4-ptr-arith.cpp', badge: '源码' },
        { title: 'lab4.cpp', path: 'csci60/CSCIlab/Lab 4 Pointers/lab4.cpp', badge: '源码' },
      ],
      steps: [
        {
          title: 'Step 1 · 指针步进的真实字节偏移',
          instruction: '若 int* ptr 指向地址 0x1000（sizeof(int) = 4），那么 ptr + 2 指向哪个地址？',
          commandOrHint: '指针算术会自动乘以 sizeof(T)：0x1000 + 2 * 4 = 0x1008',
          verifyQuestion: {
            prompt: 'double arr[5]; 假设 double 占 8 字节，&arr[0] 为 0x2000，则 arr + 3 的地址是？',
            options: ['0x2003', '0x200C', '0x2018', '0x2024'],
            correctIndex: 2,
            explanation: '3 * 8 = 24 = 0x18，因此 arr + 3 = 0x2018。',
          },
        },
        {
          title: 'Step 2 · 动手画出 HW4 12 步内存图',
          instruction: '打开上方 HW4 手绘内存图或点击「进入本节互动解谜关」，逐行核对栈帧与堆块生命周期。',
          commandOrHint: '每执行一次 new 在 Heap 画块；每次 delete 擦块并将指针改为 nullptr',
        },
      ],
    },
    homework: {
      title: 'HW4：12 步内存图追踪与孤儿内存拦截',
      scenario: '跟踪连续 12 步指针赋值、解引用修改、动态数组分配与释放，精准定位每一处内存泄漏并补齐 delete。',
      specPath: 'csci60/CSCI60/hw4/hw4.pdf',
      solutionPaths: [
        { title: 'HW4 selfquiz.cpp', path: 'csci60/CSCI60/hw4/selfquiz.cpp', badge: '源码' },
        { title: 'HW4 memory diagram1.jpg', path: 'csci60/CSCI60/hw4/memory diagram1.jpg', badge: '手绘' },
        { title: 'HW4 memory diagram12.jpg', path: 'csci60/CSCI60/hw4/memory diagram12.jpg', badge: '手绘' },
      ],
      pitfallSummary: '动态数组 new int[n] 必须配对 delete[] arr; 而非 delete arr;，且切忌在改写指针指向后再去 delete 旧指针。',
      codeSnippet: `int* a = new int[3]{1, 2, 3};
int* b = a;
delete[] a;
a = nullptr;
// 此时 b 变成了什么？
cout << b[0]; // 危险！`,
      challengePrompt: '上述代码执行到 cout << b[0]; 时发生了什么经典内存错误？',
      options: [
        'Memory Leak（内存泄漏）',
        'Dangling Pointer（悬空指针解引用，未定义行为）',
        'Stack Overflow（栈溢出）',
        '完全正常，输出 1',
      ],
      correctIndex: 1,
      explanation: 'a 和 b 指向同一块堆数组，delete[] a 释放了该堆块后仅把 a 置空，b 仍指着已释放内存，成为悬空指针！',
    },
    exam: {
      title: 'CSCI 60 期中真题模拟（Midterm 精华复刻）',
      durationMinutes: 15,
      sourceRef: { title: 'Mike 期中实考原卷（40/55 复盘）', path: 'csci60/CSCI60/期中考试/期中考试.pdf', badge: '真题' },
      questions: [
        {
          id: '60-u2-e1',
          prompt: '（复刻期中 Q2 Point3D）在类外实现友元运算符重载 ostream& operator<<(ostream& out, const Point3D& p) 时，以下哪个写法会导致编译错误？',
          options: [
            '在 .h 类内声明 friend ostream& operator<<(ostream& out, const Point3D& p);',
            '在 .cpp 定义处加上 friend 关键字：friend ostream& operator<<(...)',
            '函数体内直接访问 p.x_ 私有成员',
            '函数末尾写 return out;',
          ],
          correctIndex: 1,
          explanation: 'friend 只能写在类内声明处，不能出现在 .cpp 定义处（Mike 期中实考在此细节被扣分）。',
        },
        {
          id: '60-u2-e2',
          prompt: '（复刻期中 Q4 Tracing）函数内部用 int* arr = new int[n]; 临时处理数据后直接 return sum;，未执行 delete[] arr;，结果是？',
          options: [
            '函数结束时堆数组自动释放',
            '造成孤儿内存（Memory Leak），堆空间一直被占用直到程序终止',
            '编译器报错拒绝通过',
            '触发 Double Free 崩溃',
          ],
          correctIndex: 1,
          explanation: '函数返回只会回收栈上的指针变量 arr，不会自动回收它指向的堆数组！',
        },
        {
          id: '60-u2-e3',
          prompt: '以下哪种传参方式既避免拷贝大对象，又能防止函数意外修改原对象？',
          options: ['void f(Bag b)', 'void f(Bag& b)', 'void f(const Bag& b)', 'void f(Bag* b)'],
          correctIndex: 2,
          explanation: 'const 引用传参（const Bag&）零拷贝且只读安全，是 C++ 最标准的传参惯例。',
        },
      ],
    },
  },
  {
    id: '60-u3',
    course: 'csci60',
    weekLabel: 'Week 6–7',
    title: '动态内存、Rule of Three 与模板动态容器',
    englishTitle: 'Dynamic Arrays, Big Three, Templates & 25% Shrink Bag<T>',
    summary: '掌握管理堆资源的类必须遵守的“三法则”（析构、深拷贝构造、拷贝赋值），并进化到泛型 template <typename T> 与翻倍扩容/25% 缩容动态容器。',
    linkedLabId: 'w60-bigthree',
    keyTakeaways: [
      '浅拷贝只复制指针地址，导致两个对象共享同一堆数组：改一处污染另一处，析构时必然 Double Free！',
      'Rule of Three：~T() 释放堆内存；T(const T& rhs) 申请新堆并深拷贝；operator= 必须先查 this == &rhs 再释放旧堆、分配拷贝、最后 return *this',
      '类模板实现必须放在 .h 中（不能单独编译在 .cpp），因为编译器实例化模板时需要看到完整定义',
      'Bag<T> 扩容策略：满时 cap *= 2（均摊 O(1)）；删至 size <= cap/4 时缩容 cap /= 2，防止在 1/2 边界频繁震荡',
    ],
    mikeNotes: [
      'HW7 bag.h 里 Mike 亲笔写下 25% 缩容直觉：「插入时是翻倍的，所以删除时是缩小到一半的四分之一，保持平衡防止频繁扩展收缩」。',
      'HW6 Parity 里出现过真实隐蔽 Bug：operator= 末尾漏写 return *this;，以及 remove 里对无符号 size_t i 做 i-- 发生下溢。',
      'Lab 5 dbiguint 从 V1 进化到 V2：修复了 "00042" 前导零多分配空间和 "999 + 1 = 1000" 进位自动扩容。',
    ],
    lectureMaterials: [
      { title: 'Lesson 11 动态内存预习（61 批注）', path: 'csci60/CSCI60/11-Destructor and Dynamic Memory/拿gpt生成的两套预习/第二套/lesson11demo.cpp', badge: '批注代码' },
      { title: 'Lec 14 vectors.cpp', path: 'csci60/CSCI60/14-vectors/vectors.cpp', badge: '课堂代码' },
      { title: 'HW7 动态模板 Bag<T> 源码', path: 'csci60/CSCI60/hw7/bag.h', badge: '核心代码' },
      { title: 'HW7 题目说明 PDF', path: 'csci60/CSCI60/hw7/hw7.pdf', badge: 'PDF' },
    ],
    practiceCodeRefs: [
      { title: 'HW6 Parity 实现', path: 'csci60/CSCI60/hw6/parity.cpp', badge: '作业代码' },
      { title: 'Lab 5 dbiguint.cpp', path: 'csci60/CSCIlab/Lab 5 Dynamic Arrays/dbiguint.cpp', badge: 'Lab代码' },
    ],
    practiceQuestions: [
      {
        id: '60-u3-p1',
        prompt: '如果在自定义拷贝赋值运算符 operator= 中漏写了 if (this == &rhs) return *this;，执行 a = a; 时会发生什么？',
        options: [
          '无事发生，只是多拷贝一次',
          '先 delete[] 释放了自己唯一的堆数组，接着试图从刚释放的无效内存拷贝数据，造成数据损毁或崩溃！',
          '编译阶段直接报错',
          '仅发生内存泄漏但数据完好',
        ],
        correctIndex: 1,
        explanation: '自赋值时 this 和 &rhs 指向同一对象，若未提前拦截，第一步 delete[] data_ 会把源数据直接销毁！',
      },
      {
        id: '60-u3-p2',
        prompt: '为什么动态数组 Bag<T> 在 size_ 降到 cap_/4（25%）时才缩容一半，而不是降到 cap_/2（50%）就立刻缩容？',
        options: [
          '为了节省 CPU 除法指令',
          '防止在容量一半的临界点交替执行一次 insert 和一次 erase 就反复触发 O(n) 搬家（滞回防抖动）',
          'C++ 规定数组最小容量是 4',
          '避免内存碎片',
        ],
        correctIndex: 1,
        explanation: '如果在 50% 处缩容，缩完后瞬间变满 100%，再插一个又得立刻 ×2 扩容，退化为每次操作 O(n)！25% 缩容留出了充足缓冲带。',
        mikeTip: '这正是 Mike 在 hw7/bag.h 自己悟出来的核心直觉！',
      },
    ],
    lab: {
      title: 'Lab 5：dbiguint 动态大整数升级实战',
      description: '把 Lab 3 的静态大整数升级为动态堆数组版，攻克去前导零精确分配、reserve() 扩容和最高位进位扩容。',
      materialRefs: [
        { title: 'Lab 5 dbiguint.h', path: 'csci60/CSCIlab/Lab 5 Dynamic Arrays/dbiguint.h', badge: '头文件' },
        { title: 'Lab 5 dbiguint.cpp', path: 'csci60/CSCIlab/Lab 5 Dynamic Arrays/dbiguint.cpp', badge: '源码' },
        { title: 'Lab 5 最终实验报告', path: 'csci60/CSCIlab/Lab 5 Dynamic Arrays/Lab 5 lab report final.docx', badge: '报告' },
      ],
      steps: [
        {
          title: 'Step 1 · 去除前导零但保留全零特例',
          instruction: '输入 "00042" 应只分配 2 格存 2, 4；但输入 "0000" 不能分配 0 格，必须保留 1 格存 0！',
          commandOrHint: 'while (start < s.size() - 1 && s[start] == \'0\') start++;',
        },
        {
          title: 'Step 2 · 999 + 1 = 1000 进位扩容',
          instruction: '加完最高位后若 carry > 0，需要调用 reserve(capacity_ + 1) 再把最高位写为 1。',
          commandOrHint: 'if (carry > 0) { reserve(capacity_ + 1); data_[capacity_ - 1] = carry; }',
          verifyQuestion: {
            prompt: '在 reserve(new_cap) 中，把旧数组元素拷到新数组 new_data 后，正确的最后两步顺序是？',
            options: [
              'data_ = new_data; delete[] data_;',
              'delete[] data_; data_ = new_data; capacity_ = new_cap;',
              'delete[] new_data; capacity_ = new_cap;',
              '直接修改 capacity_ 即可，无需 delete[]',
            ],
            correctIndex: 1,
            explanation: '必须先释放旧的 data_ 指向的堆空间，再把 data_ 改指向 new_data，否则旧数组泄露或误删新数组！',
          },
        },
      ],
    },
    homework: {
      title: 'HW5–HW7：Parity 动态数组版 & 模板 Bag<T> O(n) 双指针删除',
      scenario: 'HW7 中普通的 erase 每次删一个元素都把后面全部左移（O(n²)），要求升级为一次扫描的 O(n) 双指针压缩算法 erase_fast！',
      specPath: 'csci60/CSCI60/hw6/hw6.pdf',
      solutionPaths: [
        { title: 'HW5 Parity Part I 题面 PDF', path: 'csci60/CSCI60/hw5/hw5.pdf', badge: 'HW5 PDF' },
        { title: 'HW6 parity.cpp（含 Big Three）', path: 'csci60/CSCI60/hw6/parity.cpp', badge: '源码' },
        { title: 'HW7 bag.h（模板 + 25% 缩容）', path: 'csci60/CSCI60/hw7/bag.h', badge: '源码' },
      ],
      pitfallSummary: 'HW6 Parity 拷贝构造若写成 new int[nEven_] 会破坏“容量必须是 CAP=5 倍数”的类不变式；且 operator= 切记 return *this;。',
      codeSnippet: `// HW7 O(n) 双指针压缩删除所有等于 val 的元素
size_t write_pos = 0;
for (size_t i = 0; i < size_; ++i) {
  if (data_[i] != val) {
    data_[write_pos] = data_[i];
    ++write_pos;
  }
}
size_ = write_pos;`,
      challengePrompt: '对比“每遇到一个 val 就把后面元素逐个左移”的朴素写法，上面双指针写法的最坏时间复杂度从多少优化到了多少？',
      options: ['O(n²) → O(n log n)', 'O(n²) → O(n)', 'O(n log n) → O(1)', '没有优化，仍是 O(n²)'],
      correctIndex: 1,
      explanation: '读指针 i 和写指针 write_pos 都只单调向前走最多 n 步，总操作严格 O(n)！',
    },
    exam: {
      title: 'Unit 3 随堂测验（Big Three 与模板）',
      durationMinutes: 10,
      questions: [
        {
          id: '60-u3-e1',
          prompt: '下面哪段代码会触发“拷贝构造函数”而不是“拷贝赋值运算符 operator=”？',
          options: ['Bag b; b = a;', 'Bag b = a;', 'b.operator=(a);', 'a = b;'],
          correctIndex: 1,
          explanation: 'Bag b = a; 是在创建新对象 b 的同时初始化它，调用的是拷贝构造函数；只有对已存在的对象赋值才会调用 operator=。',
        },
        {
          id: '60-u3-e2',
          prompt: '在编写类模板 Bag<T> 时，为什么要把成员函数实现也写在 bag.h 里？',
          options: [
            '为了少建一个文件偷懒',
            '模板不是可直接编译的机器码，编译器必须在看到具体类型（如 Bag<int>）的头文件包含点实例化代码',
            '因为 .cpp 文件里不能写 template 关键字',
            'C++11 废弃了 .cpp 文件',
          ],
          correctIndex: 1,
          explanation: '分离编译时如果模板定义藏在单独 .cpp 里，主程序实例化 Bag<string> 时找不到模板实现会导致链接错误。',
        },
      ],
    },
  },
  {
    id: '60-u4',
    course: 'csci60',
    weekLabel: 'Week 8–9',
    title: '递归调用栈、链表节点与双轨归并迭代器',
    englishTitle: 'Recursion, Linked Lists (node<T>) & Custom Iterators (P_iterator)',
    summary: '用俄罗斯套娃直觉理解递归递进与回溯，攻克单链表指针操作，并完成全课最具史诗感的 HW9 Parity 双链表 + P_iterator 双轨归并迭代器！',
    linkedLabId: 'w60-linkedlist',
    keyTakeaways: [
      '递归 = Base Case（终止条件）+ 规模缩小的子问题；cout 在递归调用前打印正序，在递归调用后打印逆序（回溯栈）',
      '链表函数若需修改调用者的 head 指针本身，必须按引用传指针：node*& head',
      '删头/清空链表绝不能先 delete head 再 head = head->link()，必须先用 temp 保存下一个节点！',
      'C++ range-for 循环（for (auto x : p)）底层只需容器提供 begin()/end() 且迭代器支持 *、!=、++ 即可无缝工作',
    ],
    mikeNotes: [
      '俄罗斯套娃比喻：Unpacking #3→#2→#1（压栈），到达最里层后 Repacking #1→#2→#3（弹栈回溯）。',
      'Mike 的链表方法直译：->link() 就是跳到下一个节点，->set_link() 就是把当前节点和下一个节点连起来。',
      'HW9 的 P_iterator 同时拿着偶数链指针 currE 和奇数链指针 currO，每次比较两者较小者吐出并只推进那一轨！',
    ],
    lectureMaterials: [
      { title: 'Node 详细练习（65 条中文批注）', path: 'csci60/CSCI60/17-node（详细）/claude个人练习题/任务1 建立一个包含 5 个整数的链表，然后把它们都打印出来/practise.cpp', badge: '批注代码' },
      { title: 'nodemain.cpp（24 条批注）', path: 'csci60/CSCI60/17-node（详细）/nodemain.cpp', badge: '课堂代码' },
      { title: 'HW8 递归与链表 PDF', path: 'csci60/CSCI60/hw8/hw8.pdf', badge: '作业题面' },
      { title: 'HW9 双链表与迭代器 PDF', path: 'csci60/CSCI60/hw9/hw9.pdf', badge: '作业题面' },
    ],
    practiceCodeRefs: [
      { title: '模板链表 Bag 实现（34 条批注）', path: 'csci60/CSCI60/19-node+template/个人练习题/题目 1 完整实现基础 Bag 类/bag.cpp', badge: '练习代码' },
      { title: 'HW9 p_iterator.h', path: 'csci60/CSCI60/hw9/HW9 starter code/p_iterator.h', badge: '迭代器' },
    ],
    practiceQuestions: [
      {
        id: '60-u4-p1',
        prompt: '下面递归函数对链表 10 -> 20 -> 30 -> nullptr 调用 printRev(head) 的输出是什么？',
        code: 'void printRev(node* p) {\n  if (p == nullptr) return;\n  printRev(p->link());\n  cout << p->data() << " ";\n}',
        options: ['10 20 30', '30 20 10', '30', '无限递归栈溢出'],
        correctIndex: 1,
        explanation: '先递归深入到末尾 nullptr，再沿调用栈逐层回溯执行 cout，就像俄罗斯套娃 Repacking 一样倒序输出 30 20 10！',
      },
      {
        id: '60-u4-p2',
        prompt: '想把新节点插到链表头部并让外部的 head 变量指向新节点，函数签名必须怎么写？',
        options: [
          'void list_head_insert(node* head, int val)',
          'void list_head_insert(node*& head, int val)',
          'void list_head_insert(const node* head, int val)',
          'void list_head_insert(node head, int val)',
        ],
        correctIndex: 1,
        explanation: '如果只传 node* head（按值传指针），函数内部改的只是形参副本，外部的 head 纹丝不动！必须用 node*& head。',
      },
    ],
    lab: {
      title: '链表断桥修复 & Range-for 迭代器协议实战',
      description: '拆解链表头插、清空顺序陷阱，并理解如何给自定义容器加上支持 C++11 range-for 的迭代器。',
      materialRefs: [
        { title: 'HW8 node.h', path: 'csci60/CSCI60/hw8/node.h', badge: '头文件' },
        { title: 'HW9 p_iterator.cpp', path: 'csci60/CSCI60/hw9/HW9 starter code/p_iterator.cpp', badge: '源码' },
      ],
      steps: [
        {
          title: 'Step 1 · 安全销毁整条链表',
          instruction: '记住铁律：先保存 next，再 delete 当前节点，最后把 head 移到 next！',
          commandOrHint: 'while (head != nullptr) { node* next = head->link(); delete head; head = next; }',
        },
        {
          title: 'Step 2 · P_iterator 的边界处理',
          instruction: '当偶数链表已经走到 nullptr 而奇数链表还有元素时，operator*() 不能直接解引用 currE->data()，必须先判空！',
          commandOrHint: 'if (currE == nullptr) return currO->data();',
        },
      ],
    },
    homework: {
      title: 'HW8 & HW9：强制递归 4 题 & Parity 双链表归并终极重构',
      scenario: '把 HW5/6 的动态数组 Parity 彻底重构为两条有序单链表（偶链 headE + 奇链 headO），并用 P_iterator 实现自动按升序合并输出！',
      specPath: 'csci60/CSCI60/hw9/hw9.pdf',
      solutionPaths: [
        { title: 'HW8 main.cpp', path: 'csci60/CSCI60/hw8/main.cpp', badge: '源码' },
        { title: 'HW9 parity.cpp', path: 'csci60/CSCI60/hw9/HW9 starter code/parity.cpp', badge: '源码' },
      ],
      pitfallSummary: '双链表归并最容易漏掉“其中一条链表为空（nullptr）”的空指针判断，导致直接解引用段错误（Segfault）。',
      codeSnippet: `// P_iterator::operator++() 推进较小值的那条轨道
if (currE == nullptr) {
  currO = currO->link();
} else if (currO == nullptr) {
  currE = currE->link();
} else if (currE->data() < currO->data()) {
  currE = currE->link();
} else {
  currO = currO->link();
}`,
      challengePrompt: '若偶链为 [2 -> 8]，奇链为 [1 -> 5 -> 9]，P_iterator 依次输出的序列是？',
      options: ['2, 8, 1, 5, 9', '1, 2, 5, 8, 9', '1, 5, 9, 2, 8', '2, 1, 8, 5, 9'],
      correctIndex: 1,
      explanation: '每次比较两轨当前节点，吐出较小值并推进对应轨，等价于归并排序的 Merge 过程，O(n) 输出全局升序！',
    },
    exam: {
      title: 'Unit 4 随堂测验（递归、链表与迭代器）',
      durationMinutes: 10,
      questions: [
        {
          id: '60-u4-e1',
          prompt: '以下哪种操作顺序释放链表头节点会导致悬空指针访问（Use-After-Free）？',
          options: [
            'node* temp = head; head = head->link(); delete temp;',
            'delete head; head = head->link();',
            'node* next = head->link(); delete head; head = next;',
            '以上都安全',
          ],
          correctIndex: 1,
          explanation: '先 delete head 后，head 指向的节点已被销毁，紧接着访问 head->link() 是典型的 Use-After-Free 未定义行为！',
        },
        {
          id: '60-u4-e2',
          prompt: '前缀 ++it 和后缀 it++ 在 C++ 运算符重载签名上如何区分？',
          options: [
            '靠返回值类型区分',
            '后缀版本多带一个无名的哑元参数 int：operator++(int)',
            '前缀版本必须加 friend',
            '无法同时重载两个版本',
          ],
          correctIndex: 1,
          explanation: 'C++ 语法规定 operator++() 是前缀，operator++(int) 是后缀，哑元 int 仅用于编译器区分签名。',
        },
      ],
    },
  },
  {
    id: '60-u5',
    course: 'csci60',
    weekLabel: 'Week 10 & Final',
    title: '二叉搜索树 BST、栈迭代器与期末大考',
    englishTitle: 'Binary Search Trees, Stack-Based T_iterator & Final Review',
    summary: '收官 Lec 25 二叉搜索树与显式 std::stack 中序遍历迭代器，复盘期末综合题 Grade 与全部 Big Three/链表/BST 考点！',
    linkedLabId: 'w60-clinic',
    keyTakeaways: [
      'BST 性质：任意节点左子树所有值 < 节点值 < 右子树所有值；中序遍历（In-order）必得升序序列',
      'BST 形状高度依赖插入顺序：按有序序列插入（如 1, 2, 3, 4, 5）会退化成高度为 n 的歪脖单链表！',
      '因此拷贝构造 BST 绝对不能用中序遍历逐个插入，而应使用前序（Pre-order）或层序以保留原树形状！',
      '树迭代器 T_iterator 用显式 std::stack<node<T>*> 模拟递归调用栈：构造时一路向左压栈，++ 时弹栈并把右子树的左链压栈',
    ],
    mikeNotes: [
      'Lec 25 最精彩的思考题：为什么用中序遍历拷贝一棵平衡 BST 会灾难性地把它变成一条单链表？因为中序吐出的是严格递增序列！',
      'Mike 在期末自练 Grade（及格≥70 / 不及格<70 双降序链表 + GIterator）里，曾因拷贝构造忘写初始化列表而野指针崩溃，亲自修好后彻底融会贯通。',
    ],
    lectureMaterials: [
      { title: 'Lec 25 BSTs.pdf 讲义', path: 'csci60/CSCI60/25-Binary_search_tree/BSTs.pdf', badge: 'PDF' },
      { title: 'Lec 25 bst.h（含 T_iterator）', path: 'csci60/CSCI60/25-Binary_search_tree/bst.h', badge: '源码' },
      { title: '期末综合练习题（Grade）PDF', path: 'csci60/CSCI60/期末考试之前的自我练习/CSCI 60 期末考前综合练习题/FinalExam_Practice_Problem.md.pdf', badge: '期末真练' },
    ],
    practiceCodeRefs: [
      { title: 'bst.cpp 实现', path: 'csci60/CSCI60/25-Binary_search_tree/bst.cpp', badge: '源码' },
      { title: 'Final Review 自测题 number.cpp', path: 'csci60/CSCI60/Final_Review_Sheet/自测题1/number.cpp', badge: '自测' },
    ],
    practiceQuestions: [
      {
        id: '60-u5-p1',
        prompt: '如果用中序遍历（In-order）读取一棵平衡 BST 的所有元素，并按此顺序逐个 insert 进一棵新的空 BST，新树会长成什么样？',
        options: [
          '与原树形状完全一模一样',
          '退化成一条全部向右倾斜的“歪脖单链表”，查找退化为 O(n)',
          '变成完全二叉树',
          '左右镜像翻转',
        ],
        correctIndex: 1,
        explanation: '中序遍历输出严格递增序列，依次插入空 BST 会让每个新节点都挂在前一个节点的右孩子上，彻底退化成链表！',
      },
      {
        id: '60-u5-p2',
        prompt: '使用显式 std::stack 实现 BST 的中序迭代器 T_iterator 时，构造函数应该先把哪些节点压栈？',
        options: [
          '把整棵树的所有节点一次性压栈',
          '从 root 开始一路沿着 left 指针向下，把整条最左链压栈，直到 nullptr',
          '只压入 root 节点',
          '从 root 开始一路沿着 right 指针压栈',
        ],
        correctIndex: 1,
        explanation: '一路沿左链压栈后，栈顶恰好是整棵树的最小元素（中序第一个节点），且空间仅需 O(h)！',
      },
    ],
    lab: {
      title: 'Final Review 冲刺：Grade 双链表重构与全课 Checklist',
      description: '把 HW9 Parity 的经验迁移到期末综合 Boss 题 Grade（及格/不及格双降序链表 + 迭代器），完成 CSCI 60 终极闭环。',
      materialRefs: [
        { title: '期末复习模板大全', path: 'csci60/CSCI60/Final_Review_Sheet/自测题1/number.cpp', badge: '自测' },
        { title: 'BSTs.pdf', path: 'csci60/CSCI60/25-Binary_search_tree/BSTs.pdf', badge: '课件' },
      ],
      steps: [
        {
          title: 'Step 1 · 拷贝构造千万别忘初始化指针成员',
          instruction: '在拷贝构造 Grade(const Grade& rhs) 里直接调 insert() 前，必须先用初始化列表把 headPass_(nullptr), headFail_(nullptr) 置空！',
          commandOrHint: 'Grade(const Grade& rhs) : headPass_(nullptr), headFail_(nullptr), nPass_(0), nFail_(0) { ... }',
        },
        {
          title: 'Step 2 · 启动 60 学长 Debug 诊所通关考试',
          instruction: '点右上角「启动本节互动解谜关」进入 CSCI 60 Debug 诊所，扫清所有期中与期末雷区。',
          commandOrHint: '目标：一次通过 5 道真实 Bug 诊断！',
        },
      ],
    },
    homework: {
      title: '期末总复习实战：BST 析构与拷贝顺序陷阱',
      scenario: '编写 BST 析构函数释放全部节点时，遍历顺序必须谨慎选择，否则会像链表一样触发 Use-After-Free。',
      specPath: 'csci60/CSCI60/25-Binary_search_tree/BSTs.pdf',
      solutionPaths: [
        { title: 'bst.h', path: 'csci60/CSCI60/25-Binary_search_tree/bst.h', badge: '源码' },
        { title: 'bst.cpp', path: 'csci60/CSCI60/25-Binary_search_tree/bst.cpp', badge: '源码' },
      ],
      pitfallSummary: '析构整棵二叉树必须使用后序遍历（Post-order：先删左子树、再删右子树、最后 delete root），绝不能先 delete root 再递归孩子！',
      codeSnippet: `template <typename T>
void tree_clear(node<T>*& root) {
  if (root == nullptr) return;
  tree_clear(root->left());
  tree_clear(root->right());
  delete root;
  root = nullptr;
}`,
      challengePrompt: '上述 tree_clear 采用的是哪种遍历顺序，为什么？',
      options: [
        '前序遍历（Pre-order），因为根最重要',
        '中序遍历（In-order），因为按值从小到大删',
        '后序遍历（Post-order），因为必须先通过 root 找到并释放左右子树，最后才能销毁 root 本身',
        '任意顺序都可以',
      ],
      correctIndex: 2,
      explanation: '如果先 delete root，就再也无法安全读取 root->left() 和 root->right() 了；后序遍历保证子节点全部清空后再释放父节点。',
    },
    exam: {
      title: 'CSCI 60 期末综合模拟考（Final Exam）',
      durationMinutes: 15,
      sourceRef: { title: 'FinalExam_Practice_Problem.md.pdf', path: 'csci60/CSCI60/期末考试之前的自我练习/CSCI 60 期末考前综合练习题/FinalExam_Practice_Problem.md.pdf', badge: '期末练习' },
      questions: [
        {
          id: '60-u5-e1',
          prompt: '向一棵空 BST 依次插入 50, 30, 70, 20, 40, 60，然后删除整棵树时，哪个节点最先被 delete？',
          options: ['50', '20', '70', '60'],
          correctIndex: 1,
          explanation: '后序遍历（左 → 右 → 根）先到达最左叶子 20，因此 20 最先被 delete，根节点 50 最后被 delete。',
        },
        {
          id: '60-u5-e2',
          prompt: '以下关于 const 指针的声明中，哪一个表示“指针本身可以改指向别处，但不能通过该指针修改它所指的 int 值”？',
          options: ['int* const p', 'const int* p', 'const int* const p', 'int const* const p'],
          correctIndex: 1,
          explanation: '口诀「左定值，右定向」：const 在 * 左边（const int* p）限制不能改 *p 的值，但 p 可以重新指向其他地址。',
        },
        {
          id: '60-u5-e3',
          prompt: '若容器类使用了动态堆内存，却没有自定义拷贝构造和 operator=，默认行为会引发什么严重后果？',
          options: [
            '无法编译',
            '浅拷贝导致多个对象共享同一堆指针，析构时发生 Double Free 崩溃',
            '所有元素自动变为 0',
            '程序变慢但结果正确',
          ],
          correctIndex: 1,
          explanation: '编译器默认生成的拷贝只是逐字节复制指针值，两个对象析构时会对同一块堆地址执行两次 delete[]！',
        },
      ],
    },
  },
];
