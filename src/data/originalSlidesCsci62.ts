import type { OriginalSlideDeck } from './originalSlidesTypes';

export const ORIGINAL_SLIDES_62: Record<string, OriginalSlideDeck> = {
  '62-u1': {
    unitId: '62-u1',
    deckTitleZh: 'CSCI 62 原创讲义 01：社交网络图、BFS/DFS、有向图三色判环与工具链',
    deckTitleEn: 'CSCI 62 Original Deck 01: Social Graphs, BFS/DFS, 3-Color Cycles & Tooling',
    subtitleZh: '慢节奏精讲 · 补齐旧版 Digraphs.ppt · 水波纹插图 + 伪代码 + 随堂小问与 Makefile/Git',
    subtitleEn: 'Gentle Pacing · Replaces Legacy Digraphs.ppt · BFS/DAG SVG Diagram, Pseudocode & Q&As',
    slides: [
      {
        badgeZh: '思维直觉 & 伪代码',
        badgeEn: 'Intuition & Pseudocode',
        titleZh: '先画图再写代码：用「池塘水波纹」理解社交网络 BFS 伪代码',
        titleEn: 'Mental Model & Pseudocode: Social Network Ripples (BFS)',
        visualId: 'bfs-rings-dag',
        bulletsZh: [
          '在一个 148 人的社交网络里，如何找到你和陌生大佬之间**最少隔了几个中间人**？',
          '想象往池塘丢一颗石子：第 1 圈水波是你的直接好友（距离 1），第 2 圈是好友的好友（距离 2，正好就是**好友推荐**的候选池！）……',
          '用 **FIFO 队列**按圈层扩张，并在**入队那一刻立刻标记 `visited`**，同时用 `prev[nbr] = curr` 记下面包屑，最后倒推 + `reverse` 就能还原完整最短好友链！',
        ],
        bulletsEn: [
          'In a 148-user social network, how do we find the shortest chain of friends between two people?',
          'Picture ripples in a pond: Ring 1 = direct friends (dist 1), Ring 2 = friends-of-friends (dist 2 — exact candidate pool for Friend Suggestions!).',
          'A **FIFO Queue** explores ring-by-ring; mark `visited` **ON ENQUEUE** and save `prev[nbr] = curr`, then walk backwards + `reverse`!',
        ],
        symbols: [
          { symbol: 'O(V + E)', zh: '图遍历线性复杂度：每个顶点 `V` 和每条边 `E` 最多访问常数次（邻接表 `vector<set<int>>` 即可达到！）。', en: 'Linear graph complexity: every vertex `V` and edge `E` is inspected a constant number of times using adjacency lists!' },
          { symbol: 'prev[]', zh: '前驱面包屑数组：记录“谁第一个发现了我”，用于从终点一路回溯到起点。', en: 'Predecessor array recording who first discovered each vertex so we can reconstruct the path.' },
        ],
        codeOrDiagram: {
          labelZh: '最短好友链 BFS · 10 行伪代码骨架',
          labelEn: 'Shortest Friend Path BFS · 10-Line Pseudocode',
          content: `ALGORITHM ShortestPath(graph, start, target):
    Queue Q;  visited[start] = true;  prev[start] = -1;  Q.push(start)
    WHILE Q not empty:
        u = Q.pop()
        IF u == target: BREAK
        FOR each friend nbr of u:
            IF NOT visited[nbr]:
                visited[nbr] = true   // mark ON ENQUEUE!
                prev[nbr] = u
                Q.push(nbr)
    WALK prev[] backwards from target -> start, then REVERSE!`,
        },
        quickCheck: {
          questionZh: '为什么 BFS 必须在「入队（push）」那一刻立刻标记 `visited[nbr] = true`，而不是等「出队（pop）」时再标记？',
          questionEn: 'Why must BFS mark `visited[nbr] = true` ON ENQUEUE instead of waiting until DEQUEUE?',
          answerZh: '如果等出队才标，同一层的两个共同好友都会以为 `nbr` 还没访问过，把同一个 `nbr` 重复塞进队列很多次——不仅浪费大量内存时间，还会覆盖掉原本正确的 `prev[nbr]`！',
          answerEn: 'If you wait until dequeue, multiple neighbors in the same ring will enqueue `nbr` repeatedly, wasting time/memory and potentially overwriting `prev[nbr]`!',
        },
        takeawayZh: '记牢三件套：邻接表省空间、BFS 入队即标 visited、用 `prev[] + reverse` 还原最短路径！',
        takeawayEn: 'Adjacency lists save RAM, BFS marks visited on enqueue, and `prev[] + reverse` rebuilds the shortest chain!',
      },
      {
        badgeZh: '有向图 · 补齐原 .ppt',
        badgeEn: 'Digraphs & TopoSort',
        titleZh: '有向图三色判环（0/1/2）与课程先修拓扑排序（DAG）',
        titleEn: 'Directed 3-Color Cycle Detection & Topological Sort (DAG)',
        bulletsZh: [
          '有向图（Digraph）的边有方向（比如选课先修关系 `CSCI 60 -> CSCI 61 -> CSCI 62`）。没有环的有向图叫 **DAG（有向无环图）**。',
          '为什么普通两态 `visited`（true/false）无法判有向图是否有环？假设 `A -> B -> C` 且 `A -> C`（菱形无环！）：走完 `C` 后再从 `A` 看到 `C`，两态法会误判成环！',
          '正确做法是 **DFS 三色标记**：`0 = 未访问`，`1 = 正在当前递归栈中`，`2 = 已全部探索完`！**只有撞上状态 `1`（回边 Back-Edge）才是真正的环**！',
          '拓扑排序（Topological Sort）：DFS 后序完成时压栈再逆序输出（或 Kahn 队列不断取入度为 0 的课），确保所有先修课排在前面！',
        ],
        bulletsEn: [
          'Directed graphs model one-way dependencies (like course prerequisites). An acyclic digraph is a **DAG**.',
          'Why does 2-state `visited` fail? In diamond `A->B->C` & `A->C` (NO cycle!), revisiting finished node `C` falsely triggers a cycle!',
          'Use **3-Color DFS**: `0 = Unvisited`, `1 = On Active Stack`, `2 = Finished`. ONLY hitting state `1` (a back-edge) is a true cycle!',
          'Topological Sort orders every edge `u -> v` with `u` before `v` (via reverse DFS post-order or Kahn’s in-degree-0 queue).',
        ],
        codeOrDiagram: {
          labelZh: 'DFS 三色判环核心代码（仅 10 行！）',
          labelEn: '3-Color Directed Cycle Check (10 Lines!)',
          content: `bool hasCycle(int u, const Adj& g, std::vector<int>& color) {
  color[u] = 1; // Currently on active DFS stack!
  for (int v : g[u]) {
    if (color[v] == 1) return true; // Back-edge -> TRUE CYCLE!
    if (color[v] == 0 && hasCycle(v, g, color)) return true;
  }
  color[u] = 2; // Completely finished
  return false;
}`,
        },
        quickCheck: {
          questionZh: '假设大学选课系统里错误配置了“学 A 必须先修 B，学 B 必须先修 A”，能排出合法的拓扑排序选课表吗？',
          questionEn: 'If a course catalog accidentally requires A before B AND B before A, does a valid Topological Sort exist?',
          answerZh: '**不存在！**数学定理：一个有向图存在拓扑排序，**当且仅当它是 DAG（完全无环）**！只要存在循环依赖，谁也无法先上！',
          answerEn: '**No!** A directed graph has a valid Topological Sort **if and only if it is a DAG (cycle-free)**!',
        },
        takeawayZh: '撞状态 `1`（栈中祖先）才是真环，撞状态 `2`（已完成）只是正常汇合！',
        takeawayEn: 'Hitting state `1` = Cycle! Hitting state `2` = Safe convergence in a DAG!',
      },
      {
        badgeZh: '工程工具链',
        badgeEn: 'Clean Code, Make & Git',
        titleZh: 'Clean Code 规范、Makefile 增量编译与 Git 协作三区',
        titleEn: 'Clean Code, Makefile Incremental Builds & Git Workflow',
        bulletsZh: [
          'Clean Code：单一职责、消灭裸数字（Magic Numbers）、写清契约注释 `// pre:` 与 `// post:`。',
          'Makefile 利用依赖图 + `g++ -c` 只重编改动的 `.cpp -> .o`，大项目秒级增量构建！',
          'Git 三状态流转：`Working（工作区）—git add→ Staging（暂存区）—git commit→ Repository（版本库）`。遇到 Merge Conflict 删除 `<<<`, `===`, `>>>` 标记保留正确代码再 `add + commit`！',
        ],
        bulletsEn: [
          'Clean Code: single-responsibility helpers, named constants (no magic numbers), and `// pre:` / `// post:` contract comments.',
          'Makefiles compile only changed `.cpp -> .o` with `g++ -c` for fast incremental builds.',
          'Git 3 stages: Working -> (`git add`) -> Staging -> (`git commit`) -> Repository. Fix merge conflicts by removing `<<< === >>>`, keeping the right code, then `add` + `commit`!',
        ],
        symbols: [
          { symbol: '$@ / $^ / $<', zh: 'Makefile 自动变量：`$@` = 当前目标文件名；`$^` = 全部依赖列表；`$<` = 第一个依赖文件。', en: 'Makefile auto-vars: `$@` = target name; `$^` = all prerequisites; `$<` = first prerequisite.' },
          { symbol: 'g++ -c', zh: '“只编译不链接”开关：把单个 `.cpp` 编译成 `.o` 目标文件，省去全量重编的时间！', en: 'Compile-only flag: turns one `.cpp` into a `.o` object file without linking yet.' },
        ],
        quickCheck: {
          questionZh: '你的项目有 20 个 `.cpp` 文件，今天你只改了其中 1 个 `user.cpp`。使用规范的 Makefile 执行 `make` 时，会重新编译几个 `.cpp` 文件？',
          questionEn: 'In a 20-file project with a proper Makefile, if you edit only `user.cpp` and run `make`, how many `.cpp` files get recompiled?',
          answerZh: '只会重新编译 **`1` 个**（`user.cpp -> user.o`），然后把新的 `user.o` 和另外 19 个现成的 `.o` 快速链接成可执行文件！',
          answerEn: 'Only **`1`** (`user.cpp -> user.o`), then the linker quickly combines it with the 19 untouched `.o` files!',
        },
        takeawayZh: '记得在 `.gitignore` 里排除 `.o` 和可执行文件，让代码仓库永远干净专业！',
        takeawayEn: 'Always list `.o` object files and compiled binaries in `.gitignore`!',
      },
    ],
  },

  '62-u2': {
    unitId: '62-u2',
    deckTitleZh: 'CSCI 62 原创讲义 02：虚函数多态、对象切片透视与抽象接口',
    deckTitleEn: 'CSCI 62 Original Deck 02: Virtual Polymorphism, Slicing & Interfaces',
    subtitleZh: '慢节奏精讲 · 图解对象切片 vs vtable 动态派发、纯虚函数 = 0 与随堂小问',
    subtitleEn: 'Gentle Pacing · Object Slicing vs vtable SVG Diagram, Pure Virtual `= 0` & Q&As',
    slides: [
      {
        badgeZh: '多态核心图解',
        badgeEn: 'Polymorphism & Slicing',
        titleZh: '为什么多态缺一不可：`vector<Post*>` 指针 + `virtual` 虚函数！',
        titleEn: 'Why Polymorphism Needs BOTH `vector<Post*>` AND `virtual`!',
        visualId: 'vtable-slicing',
        bulletsZh: [
          '场景：社交动态流里同时混着普通 `Post` 和带作者的 `IncomingPost`，怎么用一个统一循环自动调用各自版本的 `toString()`？',
          '**条件①（防对象切片 Object Slicing）**：如果写 `vector<Post>` 按值存放，把 `IncomingPost` 塞进去时子类多出来的 `author_` 字段会被直接切掉丢失！必须存基类指针 **`vector<Post*>`**（或引用）！',
          '**条件②（开启动态派发 vtable）**：如果不写 `virtual`，C++ 看指针类型是 `Post*` 就死板地静态调用父类版；写上 **`virtual`** 后，程序运行时顺着对象隐藏的 `vptr` 查 `vtable` 精准调用子类版！',
        ],
        bulletsEn: [
          'Goal: store mixed `Post` and `IncomingPost` items in one container and call each object’s own `toString()` automatically!',
          '**Requirement 1 (Avoid Slicing)**: `vector<Post>` copies by value and slices off `author_`! You MUST store pointers (`vector<Post*>`) or references!',
          '**Requirement 2 (Dynamic Dispatch)**: without `virtual`, C++ statically binds to `Post::toString()`; with **`virtual`**, the runtime checks the object’s `vtable` to invoke `IncomingPost::toString()`!',
        ],
        symbols: [
          { symbol: 'virtual', zh: '在父类成员函数前声明：开启运行时动态派发（vtable 查表），让 `Base*` 能调用真实子类方法！', en: 'Enables runtime dynamic dispatch via vtable on a base-class method.' },
          { symbol: 'override', zh: '写在子类重写函数末尾：让编译器帮你严格核对函数名、`const` 和参数有没有拼错！', en: 'Compiler safety check ensuring a derived method truly overrides a base `virtual` method.' },
          { symbol: 'virtual ~Base()', zh: '虚析构函数：只要类有多态用途就必写！否则 `delete basePtr;` 不会调用子类析构导致内存泄漏！', en: 'Virtual destructor: MANDATORY on polymorphic base classes so `delete basePtr;` cleans up Derived!' },
        ],
        codeOrDiagram: {
          labelZh: '最小多态范式（记住这 3 个关键字！）',
          labelEn: 'Minimal Polymorphism Checklist (3 Keywords)',
          content: `class Post {
public:
  virtual ~Post() = default;              // 1. virtual destructor
  virtual std::string toString() const;   // 2. virtual method
};
class IncomingPost : public Post {
public:
  std::string toString() const override;  // 3. override check
};`,
        },
        quickCheck: {
          questionZh: '假设 `Post::toString()` 写了 `virtual`，但你不小心把容器写成了 `std::vector<Post> feed;`（忘了星号 `*`）。往里放入 `IncomingPost` 后调用 `toString()`，会输出子类版本吗？',
          questionEn: 'Suppose `Post::toString()` IS `virtual`, but you accidentally wrote `std::vector<Post> feed;` (no `*`). Will calling `toString()` run `IncomingPost`’s version?',
          answerZh: '**不会！**发生了**对象切片（Object Slicing）**：存入 `vector<Post>` 时 `IncomingPost` 被强行拷贝截断成了一个纯 `Post`，子类字段和 vptr 都没了，永远只会调用父类版！指针与 `virtual` 缺一不可！',
          answerEn: '**No!** Copying by value into `vector<Post>` triggers **Object Slicing** — the object physically becomes a plain `Post`! You need BOTH pointers/refs AND `virtual`!',
        },
        takeawayZh: '口诀：缺指针 = 切片丢数据；缺 `virtual` = 静态调错版；缺虚析构 = 释放会泄漏！',
        takeawayEn: 'No pointers = Slicing; No `virtual` = Static binding; No virtual destructor = Undefined delete!',
      },
      {
        badgeZh: '抽象类 · = 0',
        badgeEn: 'Abstract Classes',
        titleZh: '纯虚函数（`= 0`）与抽象接口设计哲学',
        titleEn: 'Pure Virtual Functions (`= 0`) & Interface Design',
        bulletsZh: [
          '像“图形 `Shape`”这样太抽象的概念，根本不知道“一个笼统图形的面积怎么算”——这时在父类函数末尾写 **`= 0`**，声明为**纯虚函数**！',
          '包含至少一个纯虚函数的类叫**抽象类（Abstract Class）**：不能直接 `Shape s;` 造实物，但可以声明 `Shape* p = new Circle(5);` 统一操控所有具体子类！',
          '好处巨大：任何继承 `Shape` 的新子类如果忘了实现 `area()`，编译器直接报错提醒，强迫团队遵守接口契约！',
        ],
        bulletsEn: [
          'A generic `Shape` has no meaningful default `area()` formula — mark it pure virtual with **`= 0`**!',
          'A class with at least one pure virtual method is **Abstract**: you cannot instantiate `Shape s;`, but you CAN hold `Shape* p = new Circle(5);`!',
          'Any concrete subclass that forgets to implement `area()` is caught immediately by the compiler!',
        ],
        symbols: [
          { symbol: '= 0', zh: '纯虚函数标记：不是赋值 0，而是告诉编译器“父类只定规矩不给实现，子类必须自己写！”', en: 'Pure-virtual specifier: declares an interface contract that concrete subclasses MUST implement!' },
        ],
        codeOrDiagram: {
          labelZh: '抽象接口 `Shape` 范例',
          labelEn: 'Abstract Interface `Shape` Example',
          content: `class Shape {
public:
  virtual ~Shape() = default;
  virtual double area() const = 0; // Pure virtual -> Shape is Abstract!
};
// Shape s;                 // ERROR: cannot instantiate abstract class
Shape* p = new Circle(3.0); // OK! Calls Circle::area() dynamically`,
        },
        quickCheck: {
          questionZh: '如果 `Square` 继承了抽象类 `Shape`，但忘记实现 `area()`，请问 `Square sq;` 能编译通过吗？',
          questionEn: 'If `Square` inherits from abstract `Shape` but forgets to implement `area()`, can you instantiate `Square sq;`?',
          answerZh: '**编译失败！**未实现所有纯虚函数的子类依然是抽象类，不能直接创建对象——这正是纯虚接口防止队友漏写关键方法的威力！',
          answerEn: '**Compile error!** Until every pure virtual method is implemented, `Square` remains abstract and cannot be instantiated.',
        },
        takeawayZh: '纯虚函数 `= 0` = 用编译器强制执行接口规范！',
        takeawayEn: 'Pure virtual `= 0` lets the compiler enforce your architecture contracts automatically!',
      },
    ],
  },

  '62-u3': {
    unitId: '62-u3',
    deckTitleZh: 'CSCI 62 原创讲义 03：Qt GUI 事件驱动、MVC 架构与信号槽',
    deckTitleEn: 'CSCI 62 Original Deck 03: Qt GUI Event Loops, MVC & Signals/Slots',
    subtitleZh: '慢节奏精讲 · 图解 Signal -> Slot -> Model -> display() 闭环与防踩坑指南',
    subtitleEn: 'Gentle Pacing · MVC Event-Loop SVG Diagram, Qt Type Bridges & Mid-Slide Q&As',
    slides: [
      {
        badgeZh: 'GUI 架构 · MVC',
        badgeEn: 'Event-Driven MVC',
        titleZh: '为什么桌面 App 不再是 `main()` 从头跑到尾？认识事件循环与 MVC',
        titleEn: 'Event-Driven Apps & The MVC Architecture Loop',
        visualId: 'qt-mvc-loop',
        bulletsZh: [
          '控制台程序按顺序跑完 `main()` 就退出；而 GUI 桌面应用（如社交网络窗口）调用 `app.exec()` 后进入**事件循环**，安静等待用户点按钮、敲键盘！',
          '为了代码不变成一团乱麻，采用 **MVC 分层**：',
          '• **Model（模型）**：纯 C++ 核心业务类（`Network`、`User`、`Post`）——**绝对不 `#include` 任何 Qt 头文件**！',
          '• **View（视图）**：Qt 界面控件（`QLabel`、`QPushButton`、`QTableWidget`）。',
          '• **Controller（控制流）**：用 `connect()` 把按钮的 **Signal（信号）**连到窗口的 **Slot（槽函数）**，改完 Model 后统一调 `display()` 重绘所有控件！',
        ],
        bulletsEn: [
          'GUI apps enter an **Event Loop (`app.exec()`)** waiting for user clicks and keystrokes instead of running top-to-bottom and exiting.',
          'Keep large GUI projects clean with **MVC separation**:',
          '• **Model**: pure C++ domain classes (`Network`, `User`, `Post`) with **ZERO Qt headers**!',
          '• **View**: Qt widgets (`QLabel`, `QPushButton`, `QTableWidget`).',
          '• **Controller**: `connect()` wires a widget **Signal** to a **Slot** -> mutates Model -> calls centralized `display()` to refresh UI!',
        ],
        symbols: [
          { symbol: 'Q_OBJECT', zh: 'Qt 窗口类顶部的魔法宏：让 Qt 的元对象编译器 `moc` 为信号与槽生成粘合代码！', en: 'Required Qt macro processed by `moc` to enable Signals & Slots.' },
          { symbol: 'QString::fromStdString', zh: '类型转换桥：后端 C++ 用 `std::string`，传给 Qt 界面显示前要转成 `QString`（反过来用 `.toStdString()`）。', en: 'Bridge between backend `std::string` and Qt UI’s Unicode `QString`.' },
        ],
        codeOrDiagram: {
          labelZh: '现代 Qt 类型安全 `connect()` 绑定写法',
          labelEn: 'Type-Safe Qt `connect()` Pattern',
          content: `// In MainWindow constructor:
connect(ui->addFriendBtn, &QPushButton::clicked,
        this, &SocialWindow::onAddFriendClick);

void SocialWindow::onAddFriendClick() {
  net_.addConnection(loggedIn_, viewing_); // 1. Mutate Model
  display();                               // 2. Refresh ALL UI widgets!
}`,
        },
        quickCheck: {
          questionZh: '为什么强烈建议把“刷新标题、刷新好友表格、显示/隐藏按钮”全部集中写进一个 `display()` 函数里，而不是散落在每个按钮回调里？',
          questionEn: 'Why put ALL widget updates into one centralized `display()` method instead of updating labels piecemeal inside every button slot?',
          answerZh: '避免界面状态不同步（Stale UI Bug）！例如点了“添加好友”后，不仅好友表格多了一行，按钮也要隐藏、推荐列表也要刷新；集中由 `display()` 从 Model 重新同步，永远“所见即所得”！',
          answerEn: 'Prevents stale UI bugs! Adding a friend affects the table, the button visibility, AND friend suggestions — a single `display()` syncing from Model guarantees total consistency!',
        },
        takeawayZh: '黄金心法：Model 零 Qt 依赖；点按钮 → 改 Model → 调 `display()` 刷新全界面！',
        takeawayEn: 'Keep Model Qt-free; every click mutates Model first, then calls `display()` to re-sync UI!',
      },
      {
        badgeZh: 'Qt 实战技巧',
        badgeEn: 'Qt Practical Tips',
        titleZh: 'Qt 表格控件、文件读写与常见构建小坑',
        titleEn: 'Qt Tables, Safe File Paths & Common Build Pitfalls',
        bulletsZh: [
          '动态填充 `QTableWidget` 前，先用 `table->setRowCount(n)` 设好行数，再用 `new QTableWidgetItem(...)` 填入单元格（Qt 表格会接管 item 内存并自动释放）。',
          '监听表格双击/点击行：`connect(table, &QTableWidget::cellClicked, this, &Win::onRowClick)` 直接拿到 `(int row, int col)`！',
          '构建小坑：给类新加了 `Q_OBJECT` 后如果报链接错 `Undefined symbols for vtable`，在 Qt Creator 里点一下 **Run qmake / Clean & Rebuild** 让 `moc` 重新生成代码即可！',
        ],
        bulletsEn: [
          'Before filling `QTableWidget`, call `setRowCount(n)` and insert `new QTableWidgetItem(...)` (owned and freed by the table).',
          'Respond to row clicks cleanly via `&QTableWidget::cellClicked` which passes `(int row, int col)` to your slot!',
          'Classic Qt gotcha: adding `Q_OBJECT` later can trigger `Undefined vtable` errors — fix by running **qmake / Clean & Rebuild** so `moc` runs!',
        ],
        quickCheck: {
          questionZh: '用户在 Qt 界面输入框里输入了好友名字，类型为 `QString qName`，要传给后端 `Network::getId(std::string name)`，需要怎么转换？',
          questionEn: 'How do you convert `QString qName` from a Qt input box into `std::string` for `Network::getId(std::string)`?',
          answerZh: '调用 **`qName.toStdString()`** 即可！（反之把后端 `std::string s` 显示到 Qt 控件时调用 `QString::fromStdString(s)`）。',
          answerEn: 'Call **`qName.toStdString()`**! (And use `QString::fromStdString(s)` in the reverse direction.)',
        },
        takeawayZh: 'Qt 让你的 C++ 数据结构瞬间变成人人能点能玩的真实桌面软件！',
        takeawayEn: 'Qt turns your C++ algorithms and data structures into real interactive desktop apps!',
      },
    ],
  },

  '62-u4': {
    unitId: '62-u4',
    deckTitleZh: 'CSCI 62 原创讲义 04：机器学习分类器、过拟合与 AI 公平性审计',
    deckTitleEn: 'CSCI 62 Original Deck 04: ML Classifiers, Overfitting & AI Fairness',
    subtitleZh: '慢节奏精讲 · 图解防泄露切分与 2×2 混淆矩阵、决策树 vs KNN 与伦理偏见小问',
    subtitleEn: 'Gentle Pacing · Train/Test & 2×2 Confusion Matrix SVG, Overfitting & Fairness Q&As',
    slides: [
      {
        badgeZh: '机器学习三步曲',
        badgeEn: 'Supervised ML Basics',
        titleZh: 'Train/Test 切分、混淆矩阵（TP/FP/TN/FN）与过拟合陷阱',
        titleEn: 'Train/Test Split, 2×2 Confusion Matrix & Overfitting',
        visualId: 'ml-confusion',
        bulletsZh: [
          '监督学习核心：用带答案的历史数据（特征矩阵 `X` + 标签 `y`）训练模型，预测新样本的分类。',
          '**严防数据泄露（Data Leakage）**：必须先切分训练集（`fit` 学习用）与测试集（期末考试用）——绝不能把测试集喂给 `fit()`！',
          '**欠拟合（Underfitting）**= 模型太简单（如直线切分曲线数据），训练和测试都差；**过拟合（Overfitting）**= 死记硬背训练噪声（如决策树深度不限），训练 100% 但测试集惨败！',
          '**别只看总准确率（Accuracy）**！把预测拆成 2×2 混淆矩阵，看清 **FP（误报/冤枉好人）** 与 **FN（漏报/放过风险）**！',
        ],
        bulletsEn: [
          'Supervised ML learns patterns from labeled examples (`X` features + `y` labels) to classify unseen inputs.',
          '**Zero Data Leakage**: split Train vs Test FIRST — NEVER call `.fit()` on test data!',
          '**Underfitting** = too simple (poor on both train & test); **Overfitting** = memorizes training noise (100% train, poor test!).',
          'Never trust overall Accuracy alone — inspect the 2×2 Confusion Matrix (**FP** false alarms vs **FN** misses)!',
        ],
        symbols: [
          { symbol: 'TP / TN', zh: '猜对的两种情况：TP（真阳性：正类猜正）与 TN（真阴性：负类猜负）。', en: 'Correct predictions: True Positive (actual 1, pred 1) & True Negative (actual 0, pred 0).' },
          { symbol: 'FP / FN', zh: '猜错的两种代价：FP（假阳性：冤枉好人）与 FN（假阴性：漏掉真风险）。', en: 'Two distinct error types: False Positive (false alarm) & False Negative (missed case).' },
          { symbol: 'FPR', zh: '假阳性率 = `FP / (FP + TN)`：在所有真实无辜者中，被模型错误冤枉的比例！', en: 'False Positive Rate = `FP / (FP + TN)`: fraction of actual negatives wrongly flagged!' },
        ],
        codeOrDiagram: {
          labelZh: '标准 `scikit-learn` 训练评估 4 行模板',
          labelEn: 'Canonical 4-Line `scikit-learn` Workflow',
          content: `X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.25)
clf = DecisionTreeClassifier(max_depth=3)   # cap depth to curb overfitting!
clf.fit(X_train, y_train)
y_pred = clf.predict(X_test)`,
        },
        quickCheck: {
          questionZh: '一种罕见病发病率只有 1%（99% 的人健康）。一个“偷懒模型”无脑把所有人全猜成“健康（0）”，它的总准确率（Accuracy）是多少？这模型好用吗？',
          questionEn: 'A rare disease affects 1% of people. A lazy model blindly predicts “Healthy (0)” for everyone. What is its Accuracy — and is it useful?',
          answerZh: '总准确率高达 **99%**，但完全是个废物（甚至致命）！因为它把所有真正患病的 1% 全部漏报了（**TP = 0, Recall = 0%**）！这就是为什么必须看混淆矩阵，绝不能只看 Accuracy！',
          answerEn: '**99% Accuracy**, yet completely useless (and dangerous)! It misses 100% of actual patients (**TP = 0**). Always inspect the Confusion Matrix!',
        },
        takeawayZh: '好模型拼的是测试集泛化能力，不是训练集死记硬背；评估必看混淆矩阵！',
        takeawayEn: 'Generalization on unseen test data beats memorized training accuracy — always check the Confusion Matrix!',
      },
      {
        badgeZh: 'AI 伦理 · 公平性',
        badgeEn: 'AI Ethics & Fairness',
        titleZh: '为什么删掉“种族/性别”列依然会有算法歧视？（代理变量与公平悖论）',
        titleEn: 'Why Dropping Protected Columns Still Leaves Algorithmic Bias',
        bulletsZh: [
          '**代理变量（Proxy Variables）**：即使把种族/性别列删掉，邮编（ZIP Code）、历史记录、社区特征依然高度关联敏感属性——模型会自动重新学出隐性偏见！',
          '**历史数据偏见**：如果训练数据本身就带着过去社会的不公（Garbage In, Bias Out），算法只会把历史偏见规模化、自动化放大！',
          '**公平性数学悖论**：在真实世界两个群体基础发生率（Base Rate）不同时，数学上**不可能同时满足**「校准一致（预测分含义相同）」与「假阳性率 FPR 相等」——技术之外必须做透明的伦理权衡！',
        ],
        bulletsEn: [
          '**Proxy Variables**: even after removing race/gender columns, ZIP codes & correlated histories leak those exact attributes back into the model!',
          '**Historical Bias**: training on biased historical outcomes automates and scales past inequality (“Bias In, Bias Out”).',
          '**Fairness Impossibility**: when base rates differ across groups, it is mathematically impossible to satisfy equal calibration AND equal False Positive Rates simultaneously — requiring explicit ethical choices!',
        ],
        quickCheck: {
          questionZh: '某风险评分模型对 A、B 两个群体的总准确率都是 75%，但 A 群体的假阳性率（FPR）是 20%，B 群体却是 45%。你能说这个模型公平吗？',
          questionEn: 'A risk model has 75% overall accuracy for both Group A and Group B, yet FPR is 20% for A and 45% for B. Is it fair?',
          answerZh: '**不公平！**B 群体里无辜的人被错误打上“高风险”标签的概率是 A 群体的两倍多！这正是算法审计必须按子群体拆分计算 FPR / FNR 的原因。',
          answerEn: '**No!** Innocent individuals in Group B are wrongly flagged as high-risk at more than double the rate of Group A — always audit error rates per subgroup!',
        },
        takeawayZh: '工程师的责任不只是调高准确率，更要审计模型对真实世界每个群体的错误代价！',
        takeawayEn: 'Responsible engineers audit error disparities across groups — not just headline accuracy!',
      },
    ],
  },

  '62-u5': {
    unitId: '62-u5',
    deckTitleZh: 'CSCI 62 原创讲义 05：进程内存栈帧、Buffer Overflow 攻防与 RSA 密码学',
    deckTitleEn: 'CSCI 62 Original Deck 05: Stack Frames, Buffer Overflows & RSA Crypto',
    subtitleZh: '慢节奏精讲 · 补齐旧版 Memory.ppt · 栈帧剖面插图 + 溢出方向 + RSA 模幂小问',
    subtitleEn: 'Gentle Pacing · Replaces Legacy Memory.ppt · Stack Frame SVG, Overflow Defenses & RSA Q&As',
    slides: [
      {
        badgeZh: '内存布局 · 补齐原 .ppt',
        badgeEn: 'Memory & Stack Frames',
        titleZh: '图解进程内存与栈帧：为什么 `gets()` 会向上淹没返回地址？',
        titleEn: 'Stack Frame Anatomy: Why Unchecked Input Overflows UPWARD!',
        visualId: 'stack-frame-overflow',
        bulletsZh: [
          '进程地址空间从低到高排布：`Text（代码段）→ Data/BSS（全局变量）→ Heap（向上长） ··· Stack（从高地址向下长！）`。',
          '每次调用函数会压入一个 **Stack Frame（栈帧）**：注意看上图——局部数组 `char password[16]` 在**低地址**，而 `auth_flag`、**Stack Canary** 和 **Return Address（返回地址）**都压在它**正上方的高地址**！',
          '往数组写字符是**从低地址往高地址**推进的！所以只要用不检查长度的 `gets()` 写超 16 字节，溢出字节就会像洪水一样向上淹没 `auth_flag` 甚至劫持 **Return Address**！',
        ],
        bulletsEn: [
          'Process memory (low -> high): `Text (code) -> Data/BSS -> Heap (grows up) ··· Stack (grows down)`.',
          'Look closely at the Stack Frame diagram: local `char password[16]` sits at LOWER addresses, while `auth_flag`, **Stack Canary**, and **Return Address** sit directly ABOVE it!',
          'Writing bytes into a buffer advances from low -> high addresses — so overflowing `password[16]` floods UPWARD into `auth_flag` and the **Return Address**!',
        ],
        symbols: [
          { symbol: 'Return Address', zh: '函数结束时 CPU 要跳回去继续执行的指令地址——被改写就等于劫持程序控制权！', en: 'Saved instruction pointer CPU jumps back to on `return` — overwriting it hijacks execution!' },
          { symbol: 'Little-Endian', zh: '小端序（x86-64 / Apple Silicon）：多字节地址低位字节存低地址，如 `0x00000498` 在内存里按 `98 04 00 00` 排布！', en: 'Little-Endian byte order: least-significant byte goes first (`0x00000498` -> `98 04 00 00`).' },
        ],
        quickCheck: {
          questionZh: '如果 `char buf[8];` 存的是 C 字符串，最多只能安全放入几个可见英文字母？为什么不能放 8 个？',
          questionEn: 'How many visible ASCII letters fit safely inside a C-string buffer `char buf[8];` — and why not 8?',
          answerZh: '最多只能放 **`7` 个**！因为 C 字符串末尾会自动追加一个隐藏的空终止符 **`\\0`**（占第 8 字节）；如果硬塞 8 个字母，第 9 字节的 `\\0` 就会越界踩坏相邻内存（Off-by-One 溢出）！',
          answerEn: 'At most **`7`**! C-strings require 1 extra byte for the null terminator **`\\0`** — writing 8 letters overflows `\\0` into byte 9!',
        },
        takeawayZh: '从 CSCI 60 手画栈帧到 CSCI 62 系统安全：理解底层内存布局，才能写出牢不可破的代码！',
        takeawayEn: 'Full circle from CSCI 60 Stack diagrams to CSCI 62 security: knowing RAM layout is your shield!',
      },
      {
        badgeZh: '攻防三件套',
        badgeEn: 'Exploits & Defenses',
        titleZh: '现代系统三大防线（Canary / NX / ASLR）与治本安全编程',
        titleEn: '3 Modern Defenses (Canary, NX, ASLR) & Safe Coding Practices',
        bulletsZh: [
          '**防线① Stack Canary（栈哨兵）**：编译器在局部数组与返回地址之间塞一个随机暗号；函数返回前检查暗号是否被踩坏，一旦被改立刻强行终止程序！',
          '**防线② NX / DEP（栈不可执行）**：把栈内存标成“只能读写不能当代码运行”，即使攻击者注入 shellcode 也无法执行！',
          '**防线③ ASLR（地址空间随机化）**：每次运行程序都随机打乱栈和库的地址，让硬编码的返回地址彻底失效！',
          '**真正治本**：永远弃用 `gets()` / `strcpy()`，改用带长度边界的 `fgets()` / `snprintf()`，或在 C++ 中直接用自动管理边界的 **`std::string` / `std::vector`**！',
        ],
        bulletsEn: [
          '**Defense 1 — Stack Canary**: random guard value placed between buffers and Return Address; any tamper aborts before `return`!',
          '**Defense 2 — NX / DEP**: marks Stack non-executable so injected shellcode cannot run!',
          '**Defense 3 — ASLR**: randomizes memory addresses on every launch, breaking hardcoded jump targets!',
          '**Root Cure**: banish `gets()`/`strcpy()`, always pass bounds (`fgets`/`snprintf`), or use C++ `std::string` / `std::vector`!',
        ],
        codeOrDiagram: {
          labelZh: '危险旧 C 写法 vs 现代安全 C++ 写法',
          labelEn: 'Unsafe C vs Safe Modern C++',
          content: `// DANGEROUS (unbounded!):
char pwd[16];
gets(pwd);                      // NEVER USE! Removed in C11!

// SAFE (C++ automatic bounds):
std::string safePwd;
std::getline(std::cin, safePwd); // grows cleanly on Heap, zero overflow!`,
        },
        quickCheck: {
          questionZh: '假如攻击者想靠不断溢出覆盖栈上的返回地址，但目标程序开启了 Stack Canary，会在什么时候被当场抓获？',
          questionEn: 'If an attacker overflows past a buffer toward the Return Address on a binary with Stack Canary enabled, when is the attack caught?',
          answerZh: '在函数执行 **`return` 返回之前**！因为溢出想淹到返回地址必须先踩过中间的 Canary，函数返回前核对 Canary 发现数值变了，立刻触发 `stack smashing detected` 并终止进程！',
          answerEn: 'Right before the function executes **`return`**! Reaching the Return Address inevitably overwrites the Canary in between, triggering an immediate abort!',
        },
        takeawayZh: '纵深防御 = 安全代码（std::string / 边界检查）+ 编译器/系统防线（Canary + NX + ASLR）！',
        takeawayEn: 'Defense in depth = bounds-safe code (`std::string`) + Canary, NX, and ASLR!',
      },
      {
        badgeZh: '现代密码学 · RSA',
        badgeEn: 'Cryptography · RSA',
        titleZh: '非对称加密 RSA：公钥随便发，为何别人解不开密文？',
        titleEn: 'Public-Key Cryptography (RSA): Lock Openly, Unlock Privately',
        bulletsZh: [
          '对称加密（AES）像保险箱钥匙：发信和收信必须提前秘密共享同一把钥匙。',
          '**非对称加密（RSA）**像“挂锁 + 唯一私钥”：你把公钥 `(e, n)` 贴在公告栏谁都能用来锁信，但只有手握私钥 `d` 的你能打开！',
          '核心数学 4 步：① 选两个大质数 `p, q` 算 `n = p * q` 和欧拉函数 `φ(n) = (p-1)(q-1)`；② 选与 `φ(n)` 互质的公钥 `e`；③ 求模逆私钥 `d` 使 `e * d ≡ 1 (mod φ(n))`；④ 加密 `C = M^e mod n`，解密 `M = C^d mod n`！',
          '安全根基：正向算 `p × q = n` 只需毫秒，但已知 2048 位 `n` 反推质因数 `p, q` 在经典计算机上需要宇宙年龄！',
        ],
        bulletsEn: [
          'Symmetric crypto (AES) requires sharing one secret key ahead of time.',
          '**Asymmetric RSA** splits the key into a public padlock `(e, n)` anyone can lock with, and a private key `d` only you hold!',
          '4-step math: (1) Pick primes `p, q` -> `n = p*q`, `φ(n) = (p-1)(q-1)`; (2) pick coprime `e`; (3) find `d` where `e*d ≡ 1 (mod φ(n))`; (4) Encrypt `C = M^e mod n`, Decrypt `M = C^d mod n`!',
          'Security anchor: multiplying `p × q` is instant, while factoring a 2048-bit `n` back into `p, q` is infeasible!',
        ],
        symbols: [
          { symbol: 'φ(n) = (p-1)(q-1)', zh: '欧拉总计函数：小于 n 且与 n 互质的正整数个数，用来配对公钥 `e` 和私钥 `d`！', en: 'Euler’s Totient function: counts integers coprime to `n`, linking public `e` and private `d`!' },
          { symbol: '≡ (mod m)', zh: '同余符号：`a ≡ b (mod m)` 表示 `a` 和 `b` 除以 `m` 得到的余数完全相同！', en: 'Modular congruence: `a` and `b` leave the exact same remainder when divided by `m`!' },
        ],
        codeOrDiagram: {
          labelZh: '手算迷你 RSA 实战（p=11, q=13）',
          labelEn: 'Mini Hand-Worked RSA Example (p=11, q=13)',
          content: `p = 11, q = 13  ->  n = 143,  phi(n) = 10 * 12 = 120
Public key:  e = 7,  n = 143
Private key: d = 103   (check: 7 * 103 = 721 = 6*120 + 1 ≡ 1 mod 120!)
Encrypt M=42:  C = 42^7 mod 143 = 81
Decrypt C=81:  M = 81^103 mod 143 = 42!`,
        },
        quickCheck: {
          questionZh: '为什么 HTTPS 网站连接时通常先用 RSA（或 ECDH）交换一把临时密钥，真正传高清视频和大文件时却改用对称加密 AES？',
          questionEn: 'Why does HTTPS use asymmetric crypto (RSA/ECDH) only for the initial handshake, then switch to symmetric AES for bulk data?',
          answerZh: '因为 RSA 的大数模幂运算比 AES 慢成百上千倍！混合加密集两家之长：先用非对称加密安全传递“临时 AES 钥匙”，再用飞快的 AES 加密海量正文数据！',
          answerEn: 'RSA’s huge modular exponentiation is hundreds of times slower than AES! Hybrid encryption uses asymmetric crypto to safely exchange a session key, then fast AES for all bulk traffic!',
        },
        takeawayZh: '现代 HTTPS 黄金搭档：非对称加密安全握手交换密钥 + 对称加密 AES 高速传输数据！',
        takeawayEn: 'Modern HTTPS = Asymmetric handshake for key exchange + Symmetric AES for high-speed bulk data!',
      },
    ],
  },
};
