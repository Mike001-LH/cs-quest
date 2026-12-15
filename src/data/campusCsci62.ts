import type { CampusUnit } from '../types';

export const CSCI62_UNITS: CampusUnit[] = [
  {
    id: '62-u1',
    course: 'csci62',
    weekLabel: 'Week 1–3',
    title: 'Good Code、社交网络起步、图遍历与工程工具链',
    englishTitle: 'Good Code, Graphs (BFS/DFS/TopoSort), Linux, Makefile & Git',
    summary: '开启贯穿全学期的 148 人社交网络系统！掌握 BFS 最短路径与推荐好友、DFS 连通分量与有向图三色判环/拓扑排序，同步上手 Linux/Makefile/Git 三大工程利器。',
    linkedLabId: 'w62-graph',
    keyTakeaways: [
      '邻接表 vector<set<int>> 自动去重且有序，查边 O(log d)；BFS 和 DFS 总时间复杂度均为 O(n + m)',
      'BFS 用 Queue（FIFO）按层扩张，天然保证无权图的最短路径！务必在“入队瞬间”就标记 visited，否则会重复入队爆炸',
      '有向图判环必须用三色状态（0 未访 / 1 正在当前递归栈 / 2 已完成），遇到状态 1 的回边才说明成环',
      'Makefile 用依赖图实现增量编译（-c 生成 .o），自动变量 $@（目标）、$^（全部依赖）、$<（首个依赖）',
    ],
    mikeNotes: [
      'Mike 在 HW1_副本/network.cpp 写了 34 条中文注释，还完成了 4 道 LeetCode 图论 Extra Credit（含 Pacific Atlantic & Word Ladder 完整手推图）。',
      '在 Quiz 1 和 Midterm 后，专门重写了有向图三色找环题并写了 31 条复盘注释，彻底区分无向图判环与有向图回边！',
    ],
    lectureMaterials: [
      { title: 'Introduction-62-post.pptx（课程导论）', path: 'csci62/ppt/Module 0/Introduction-62-post.pptx', badge: 'PPT' },
      { title: 'Day1-GoodCode.pptx', path: 'csci62/ppt/Module 0/Day1-GoodCode.pptx', badge: 'PPT' },
      { title: 'Breadth First Search.pptx', path: 'csci62/ppt/Module 1 graphs/Breadth First Search.pptx', badge: 'PPT' },
      { title: 'BFS-DFS-Runtime.pptx', path: 'csci62/ppt/Module 1 graphs/BFS-DFS-Runtime.pptx', badge: 'PPT' },
      { title: 'Digraphs Traversal.ppt（有向图）', path: 'csci62/ppt/Module 1 graphs/Digraphs Traversal.ppt', badge: 'PPT' },
      { title: 'Iterative DFS 追踪视频', path: 'csci62/ppt/Module 1 graphs/IterativeDFSTracingExample.mp4', badge: '视频' },
      { title: 'TopoSort 追踪视频', path: 'csci62/ppt/Module 1 graphs/TopoSortTracingExample.mp4', badge: '视频' },
    ],
    practiceCodeRefs: [
      { title: 'bfs3-shortestPath.cpp（11 批注）', path: 'csci62/code/1graph/bfs3-shortestPath.cpp', badge: '课堂代码' },
      { title: 'dfs3-toposort.cpp（15 批注）', path: 'csci62/code/1graph/dfs3-toposort.cpp', badge: '课堂代码' },
      { title: 'HW1_副本 network.cpp（34 批注）', path: 'csci62/Homework/HW1_副本/network.cpp', badge: '批注代码' },
      { title: 'Quiz 1 Graph Code Practice PDF', path: 'csci62/QuizAndPractise/quiz1/q1-graph-code-practice.pdf', badge: '真题练' },
      { title: 'Blank Quiz 1 for Practice PDF', path: 'csci62/QuizAndPractise/quiz1/Blank Quiz 1 for Practice.pdf', badge: '模拟卷' },
    ],
    practiceQuestions: [
      {
        id: '62-u1-p1',
        prompt: '在 BFS 中，为什么要在“节点刚被发现并 push 进队列时”就标记 visited = true，而不是等它从队头 pop 出来再标记？',
        options: [
          '无所谓，两种写法队列长度完全相同',
          '如果在 pop 时才标记，同一层的多个邻居会把同一个下一层节点反复 push 进队列，导致性能退化甚至逻辑错误',
          '因为 C++ queue 不允许在 pop 后修改数组',
          '为了节省一个 bool 变量',
        ],
        correctIndex: 1,
        explanation: '入队即标记保证每个顶点至多入队一次，从而严格守住 O(n + m) 的时间复杂度！',
        mikeTip: '去 Interactive Lab 的「社交网络图论雷达」亲手操控 148 人社交网子图跑 BFS/DFS！',
      },
      {
        id: '62-u1-p2',
        prompt: '在 Makefile 规则 app: main.o network.o 下面执行 $(CXX) -o $@ $^，其中 $@ 和 $^ 分别展开为？',
        options: [
          '$@ = main.o，$^ = app',
          '$@ = app，$^ = main.o network.o',
          '$@ = main.o network.o，$^ = main.o',
          '$@ = g++，$^ = -Wall',
        ],
        correctIndex: 1,
        explanation: '$@ 代表目标（target = app），$^ 代表所有依赖项（main.o network.o），$< 只代表第一个依赖项。',
      },
    ],
    lab: {
      title: 'MiniLab 2–4：Linux、Makefile 增量编译与 Git 合并冲突',
      description: '掌握软件工程三板斧：命令行操作、手写 Makefile 避免全量重编、以及在 Git 分支中亲手解决 Merge Conflict！',
      materialRefs: [
        { title: 'Week 2 Linux Minilab PDF', path: 'csci62/MiniLab/week2linux/linux minilab.pdf', badge: 'Lab PDF' },
        { title: 'Week 3 Makefile Minilab PDF', path: 'csci62/MiniLab/week3MakefileMinilab/makefile minilab(1).pdf', badge: 'Lab PDF' },
        { title: 'Week 4 Git Minilab PDF', path: 'csci62/MiniLab/week4gitminilab/git_minilab.pdf', badge: 'Lab PDF' },
      ],
      steps: [
        {
          title: 'Step 1 · 增量编译的威力',
          instruction: '若工程有 main.cpp、user.cpp、network.cpp，当你只修改了 user.cpp（未改任何 .h）后运行 make，只需要重编 user.o 再重新链接，main.o 和 network.o 直接复用！',
          commandOrHint: '%.o: %.cpp\n\t$(CXX) $(FLAGS) -c $< -o $@',
        },
        {
          title: 'Step 2 · 读懂 Git 冲突标记',
          instruction: '遇到 <<<<<<< HEAD ... ======= ... >>>>>>> branch 时，删掉三个标记行并保留你想要的最终代码，再 git add + git commit 完成合并。',
          commandOrHint: 'git status -> 手动修冲突 -> git add hello.cpp -> git commit',
        },
      ],
    },
    homework: {
      title: 'HW1 & HW2：社交网络核心引擎（shortestPath / suggestFriends / groups）',
      scenario: '基于 148 名真实用户（Aled Montes 等）的好友图，实现最短好友链、2 跳共同好友推荐算法以及社区连通分量划分！',
      specPath: 'csci62/Homework/HW2/作业2描述.docx',
      solutionPaths: [
        { title: 'HW2 network.cpp', path: 'csci62/Homework/HW2/network.cpp', badge: '作业源码' },
        { title: 'HW1 Demo 视频', path: 'csci62/Homework/HW1/HW1.mov', badge: '演示视频' },
      ],
      pitfallSummary: 'suggestFriends 只推荐“当前还不是好友、且不是自己、距离恰好为 2（有共同好友）”的用户，得分等于共同好友数量！',
      codeSnippet: `// BFS 回溯最短好友路径 (from -> to)
vector<int> path;
for (int cur = to; cur != -1; cur = prev[cur]) {
  path.push_back(cur);
}
reverse(path.begin(), path.end());`,
      challengePrompt: '在社交网络里，如果想找出用户 A 所在连通分量以外还有哪些孤立小圈子（HW2 groups()），应该怎么遍历？',
      options: [
        '只从用户 0 跑一次 BFS 就够了',
        '对每个尚未 visited 的用户 i 启动一次 DFS/BFS，每次启动收集到的点集就是一个独立社群',
        '把邻接表排序即可',
        '只能用 Dijkstra 算法',
      ],
      correctIndex: 1,
      explanation: '图可能不连通，外层循环遍历所有 0..n-1 顶点，每次从新的未访问点发起遍历即可找全所有连通分量！',
    },
    exam: {
      title: 'Quiz 1 真题模拟（Makefile & 图论遍历）',
      durationMinutes: 12,
      sourceRef: { title: 'Quiz 1 Distribution and Solution.pdf', path: 'csci62/QuizAndPractise/quiz1/Quiz 1 Distribution and Solution.pdf', badge: '真题解答' },
      questions: [
        {
          id: '62-u1-e1',
          prompt: '邻接表存储的图有 n 个顶点和 m 条边，执行完整 BFS（遍历所有连通分量）的时间复杂度是？',
          options: ['O(n²)', 'O(n + m)', 'O(n * m)', 'O(log n)'],
          correctIndex: 1,
          explanation: '每个顶点入队出队各一次 O(n)，每条边被检查至多两次 O(m)，合计严格 O(n + m)。',
        },
        {
          id: '62-u1-e2',
          prompt: '有向图中存在顶点 A → B、A → C、B → C，没有任何环。为什么简单的两态 visited[] 不能直接用来给有向图判环？',
          options: [
            '因为 C 会被从 A→B→C 访问一次，再从 A→C 再次碰到 visited[C]==true，会被两态算法误判成环！',
            '因为 C++ 不支持有向图',
            '因为两态算法无法访问 B',
            '两态算法其实可以正确判有向图环',
          ],
          correctIndex: 0,
          explanation: '跨支汇聚边（Cross/Forward edge）指向已完成节点（状态 2）不是环；只有指向当前递归路径上仍在栈中的节点（状态 1）才是真正的有向环！',
        },
      ],
    },
  },
  {
    id: '62-u2',
    course: 'csci62',
    weekLabel: 'Week 4–5',
    title: '继承、多态、对象切片与 Midterm 综合战',
    englishTitle: 'Inheritance, Polymorphism, Object Slicing, Abstract Classes & Midterm',
    summary: '彻底看懂 C++ 虚函数动态派发与对象切片陷阱：从 Post/IncomingPost 到抽象类 Shape/Sortable，再到 Midterm 咖啡店排班多态大题！',
    linkedLabId: 'w62-polyml',
    keyTakeaways: [
      'Object Slicing（对象切片）：把子类对象按值存入 vector<Post> 会直接把子类独有字段一刀切掉！必须存指针 vector<Post*>',
      '没有 virtual 关键字时，基类指针调用方法走静态绑定（永远调基类版）；加上 virtual 才通过 vtable 动态绑定到真实子类！',
      '含至少一个纯虚函数（= 0）的类是抽象类（如 Shape / Sortable<T>），不能直接实例化对象，但可以声明它的指针或引用',
      '向上转型（Animal* a = new Cat()）合法；向下裸转（Cat* c = new Animal()）非法！',
    ],
    mikeNotes: [
      'Mike 在 code/2inheritance_and_polymorphism/item.cpp 里特意标注了「这里是教授上课没讲解的地方」并深入研究了排序多态。',
      '考后自建了 SchoolClubEvent.cpp 专门验证对象切片与基类/子类指针赋值规则，还重写了咖啡店排班 Midterm Q4（60 条复盘注释）！',
    ],
    lectureMaterials: [
      { title: '2a Inheritance Polymorphism.pptx', path: 'csci62/ppt/Module 2 Inheritance and Polymorphism/2a Inheritance Polymorphism.pptx', badge: 'PPT' },
      { title: 'Abstract Classes & Polymorphism 视频', path: 'csci62/ppt/Module 2 Inheritance and Polymorphism/Abstract Classes, Inheritance and Polymorphism Wrap-up.mp4', badge: '视频' },
      { title: 'Midterm Review.pdf', path: 'csci62/QuizAndPractise/MidternReview/Midterm Review.pdf', badge: '期中复习' },
      { title: 'Midterm Practice DFS Application.pdf', path: 'csci62/QuizAndPractise/MidternReview/Midterm-Practice-DFS-Application.pdf', badge: '期中练' },
    ],
    practiceCodeRefs: [
      { title: 'item.cpp（10 条深入批注）', path: 'csci62/code/2inheritance_and_polymorphism/item.cpp', badge: '课堂代码' },
      { title: 'MedicalProvider.cpp（期中多态练习）', path: 'csci62/QuizAndPractise/MidternReview/MedicalProvider.cpp', badge: '练习' },
    ],
    practiceQuestions: [
      {
        id: '62-u2-p1',
        prompt: '若 Post 基类的 toString() 忘了加 virtual，而 IncomingPost 重写了 toString()。执行 Post* p = new IncomingPost(...); p->toString(); 会调用谁？',
        options: [
          '调用 IncomingPost::toString()',
          '调用 Post::toString()（静态绑定，按指针声明类型决定！）',
          '编译报错',
          '运行时崩溃',
        ],
        correctIndex: 1,
        explanation: 'C++ 默认采用静态绑定！只有基类方法标明 virtual，运行时才会根据实际堆对象的 vtable 派发到 IncomingPost！',
        mikeTip: '去 Interactive Lab 的「对象切片 X 光机」直观看看切掉字段和亮起 vtable 的区别！',
      },
      {
        id: '62-u2-p2',
        prompt: '若 Shape 类声明了纯虚函数 virtual double area() = 0;，下列哪行代码无法通过编译？',
        options: [
          'Shape* s = new Rectangle(3, 4);',
          'vector<Shape*> shapes;',
          'Shape s;',
          'void printArea(Shape& s);',
        ],
        correctIndex: 2,
        explanation: '抽象类不能直接实例化对象（Shape s; 编译失败），但完全可以作为指针或引用类型实现多态！',
      },
    ],
    lab: {
      title: '多态排错特训：Midterm 咖啡店员工排班系统',
      description: '复盘 Midterm Q4 的 Employee / MinorEmployee 继承体系，识别对象切片并掌握指针容器多态设计。',
      materialRefs: [
        { title: 'Midterm 原卷与官方解答 PDF', path: 'csci62/QuizAndPractise/MidternReview/期中考答案/Midterm Distribution and Solution s26 (2).pdf', badge: '期中解答' },
      ],
      steps: [
        {
          title: 'Step 1 · 永远给多态基类加上 virtual 析构函数',
          instruction: '当通过基类指针 delete postPtr; 销毁子类对象时，如果基类析构函数不是 virtual，只会调用基类析构造成子类资源泄漏！',
          commandOrHint: 'virtual ~Post() = default;',
        },
        {
          title: 'Step 2 · 区分 override 与重定义',
          instruction: '在派生类重写虚函数时写上 override，可以让编译器帮你检查函数签名（如漏写 const）是否完全匹配基类！',
          commandOrHint: 'std::string toString() const override;',
        },
      ],
    },
    homework: {
      title: 'HW3：社交网络多态帖子系统（Post & IncomingPost）',
      scenario: '为每位用户加入消息流 vector<Post*> messages_，支持普通发帖（Post）和他人留言（IncomingPost，带 author 与 public/private 权限），并在 writePosts 中按 messageId 排序写出。',
      specPath: 'csci62/Homework/HW3/作业3描述/作业3描述.docx',
      solutionPaths: [
        { title: 'HW3 network.cpp', path: 'csci62/Homework/HW3/network.cpp', badge: '作业源码' },
        { title: 'HW3 终端运行截图', path: 'csci62/Homework/HW3/terminal screen shot.png', badge: '截图' },
      ],
      pitfallSummary: '如果把用户的 messages_ 定义为 vector<Post>，塞入 IncomingPost 时 author_ 和 isPublic_ 会当场被切掉，且永远输出基类格式！',
      codeSnippet: `// HW3 Post vs IncomingPost 多态展示
for (Post* p : user->getPosts()) {
  if (onlyPublic && !p->getIsPublic()) continue;
  result += p->toString() + "\\n\\n";
}`,
      challengePrompt: '上述循环中，如果 p 实际指向一个私密 IncomingPost，必须让哪些基类方法成为 virtual 才能正确过滤并格式化输出？',
      options: [
        '只需要构造函数是 virtual',
        'getIsPublic() 和 toString() 都必须是 virtual',
        '都不需要 virtual，指针会自动调用子类',
        '只需要 getMessageId() 是 virtual',
      ],
      correctIndex: 1,
      explanation: 'Post 基类默认 getIsPublic() 返回 true，而 IncomingPost 返回自身 isPublic_；两者与 toString() 都必须声明 virtual 才能正确动态派发！',
    },
    exam: {
      title: 'CSCI 62 Midterm 期中真题模拟',
      durationMinutes: 15,
      sourceRef: { title: 'Blank midterm for practice.pdf', path: 'csci62/QuizAndPractise/MidternReview/期中考试试卷/Blank midterm for practice.pdf', badge: '空白期中卷' },
      questions: [
        {
          id: '62-u2-e1',
          prompt: '在咖啡店排班系统中，MinorEmployee 继承自 Employee 且覆盖了 canWorkShift() 限制 6:00–20:00。若主程序写 vector<Employee> staff; staff.push_back(minorEmp);，会发生什么？',
          options: [
            '完美保留 MinorEmployee 规则',
            '发生对象切片（Object Slicing），变成普通 Employee，未成年人时段限制全部失效！',
            '编译直接报错',
            '运行时抛出异常',
          ],
          correctIndex: 1,
          explanation: '值容器 vector<Employee> 只为每个元素分配基类大小空间，压入子类对象时发生对象切片，必须改为 vector<Employee*>！',
        },
        {
          id: '62-u2-e2',
          prompt: '如果父类成员声明为 private，子类成员函数能直接访问它吗？',
          options: [
            '可以，子类能访问父类一切成员',
            '不能，子类必须通过父类的 public/protected getter 或构造函数来访问',
            '只要用 public 继承就可以',
            '只有虚函数可以访问',
          ],
          correctIndex: 1,
          explanation: 'private 成员对子类同样严格隐藏；若希望子类直接访问但对外隐藏，才使用 protected。',
        },
      ],
    },
  },
  {
    id: '62-u3',
    course: 'csci62',
    weekLabel: 'Week 6–7',
    title: 'Qt GUI、MVC 架构、SDLC 与社交网络 Capstone',
    englishTitle: 'Qt Signals & Slots, MVC Architecture, SDLC & HW8 Capstone',
    summary: '将命令行社交网络升级为 Qt 桌面图形界面！践行 MVC 解耦黄金法则，体验从需求设计（HW5）到最终交付（HW8）与 Code Review 的完整软件生命周期。',
    linkedLabId: 'w62-clinic',
    keyTakeaways: [
      'MVC 黄金法则：Model（Network/User/Post）绝对不能知道或依赖 View（.ui）和 Controller（SocialNetworkWindow）！',
      'Qt Signals & Slots：用显式 connect(ui->btn, &QPushButton::clicked, this, &MyWindow::onClick) 绑定交互，避免脆弱的 Designer "Go to Slot"',
      'SDLC 四阶段：Requirements（Personas/Scenarios/Needs vs Wants）→ Design（MVP/UML）→ Implementation → Testing',
      '工程实战避坑：IDE 的 Working Directory 配置错误会导致相对路径 users.txt 读取失败！',
    ],
    mikeNotes: [
      'Mike 在 HW4 socialnetworkwindow.cpp 写了 65 条超详细中文注释，逐行记录 Qt 控件隐藏显示、QString 转换与 QTableWidget 渲染。',
      'HW8 Reflection.docx 记录了最真实的工程血泪史：「怎么都登录不了，查半天代码没问题，结果是 Qt Creator 的 Working Directory 配错没读到 users.txt！」',
    ],
    lectureMaterials: [
      { title: 'Simple UIs in Qt.pptx', path: 'csci62/ppt/Module 2 Inheritance and Polymorphism/Simple UIs in Qt(1).pptx', badge: 'PPT' },
      { title: 'SDLC, Design & MVC.pptx', path: 'csci62/ppt/Module 3 The Software Development Lifecycle/sldc-design-mvc before class diagrams.pptx', badge: 'PPT' },
      { title: 'Software Design 视频讲解', path: 'csci62/ppt/Module 2 Inheritance and Polymorphism/Video 2 for 5-1 Software Design (1).mp4', badge: '视频' },
      { title: 'HW8 社交网络最终演示视频', path: 'csci62/Homework/HW 8 Social Network Final Project/HW 8.mov', badge: 'Mike Demo' },
      { title: 'Quiz 2 Review Slides PDF', path: 'csci62/QuizAndPractise/quiz 2/Quiz 2 review (1).pdf', badge: 'Quiz 2 复习' },
    ],
    practiceCodeRefs: [
      { title: 'HW4 socialnetworkwindow.cpp（65 批注）', path: 'csci62/Homework/HW4/SocialNetworkWindow/socialnetworkwindow.cpp', badge: '批注代码' },
      { title: 'HW8 Capstone Reflection.docx', path: 'csci62/Homework/HW 8 Social Network Final Project/Reflection.docx', badge: '工程反思' },
    ],
    practiceQuestions: [
      {
        id: '62-u3-p1',
        prompt: '在 Qt 社交网络项目中，下面哪项改动违背了 MVC 架构的黄金法则？',
        options: [
          'SocialNetworkWindow（Controller）调用 network.suggestFriends(id) 并在表格中展示结果',
          '在 Network::addPost()（Model）内部直接 #include "ui_socialnetworkwindow.h" 并弹窗刷新按钮文字',
          '在 .ui 文件中调整按钮位置与字体大小',
          '为 Network 类编写独立的命令行单元测试',
        ],
        correctIndex: 1,
        explanation: 'Model 层必须保持纯净独立，绝不能引用任何 UI/Controller 代码，这样同一套 Network 才能同时服务 CLI 和 Qt GUI！',
      },
      {
        id: '62-u3-p2',
        prompt: '关于 MVP（Minimum Viable Product，最小可行产品），正确的工程做法是？',
        options: [
          '完全不做架构设计，想到哪写到哪',
          '先做好整体设计蓝图，再切分出最核心可用的最小版本先跑通并验证，之后增量迭代新功能',
          '把所有高级功能一次性全做完再第一次运行测试',
          '只画 PPT 不写代码',
        ],
        correctIndex: 1,
        explanation: 'MVP 强调“先全局设计，再小步快跑交付最小可用核心”，像 HW1→HW4→HW8 那样稳健演进！',
      },
    ],
    lab: {
      title: 'MiniLab 5 & 6：Qt Click Game 与小组 Code Review',
      description: '用 Counter Model + Qt 信号槽做出“点击 10 次获胜”小游戏，并体会同伴代码评审的价值。',
      materialRefs: [
        { title: 'Week 5 Qt Minilab PDF', path: 'csci62/MiniLab/week5 QT/qt minilab(1).pdf', badge: 'Lab PDF' },
        { title: 'Mike ClickGameWindow mainwindow.cpp', path: 'cs-quest/extra-qt-projects/ClickGameWindow/mainwindow.cpp', badge: 'Qt 源码' },
        { title: 'Mike 独立 Qt SocialNetworkWindow.cpp', path: 'cs-quest/extra-qt-projects/SocialNetworkWindow/socialnetworkwindow.cpp', badge: 'Qt 项目' },
        { title: 'HW8 Reflection.docx', path: 'csci62/Homework/HW 8 Social Network Final Project/Reflection.docx', badge: '反思' },
      ],
      steps: [
        {
          title: 'Step 1 · 牢记 QString 与 std::string 互转',
          instruction: 'Qt 控件读写用的是 QString，而你的 C++ Network 后端用 std::string，中间通过 QString::fromStdString() 和 .toStdString() 桥接。',
          commandOrHint: 'std::string name = ui->loginEdit->text().toStdString();',
        },
        {
          title: 'Step 2 · 排查“文件打不开”先查 Working Directory',
          instruction: '如果 ifstream 打开 users.txt 失败，别急着怀疑解析逻辑，先用 if (!fin.is_open()) 打印错误并检查构建目录！',
          commandOrHint: 'if (!fin) cerr << "Failed to open users.txt! Check Working Directory." << endl;',
        },
      ],
    },
    homework: {
      title: 'HW4–HW5 & HW8：社交网络桌面端与搜索/共同好友增强',
      scenario: '给 Qt 桌面端新增子串模糊搜索 searchUsers(keyword) 和共同好友集合求交 getMutualFriends(id1, id2)，完成个人 Capstone 作品。',
      specPath: 'csci62/Homework/HW 8 Social Network Final Project/作业8描述.docx',
      solutionPaths: [
        { title: '独立 Qt 项目 SocialNetworkWindow.cpp', path: 'cs-quest/extra-qt-projects/SocialNetworkWindow/socialnetworkwindow.cpp', badge: 'Qt 原工程' },
        { title: '独立 Qt 项目 network.cpp', path: 'cs-quest/extra-qt-projects/SocialNetworkWindow/network.cpp', badge: 'Qt 原工程' },
        { title: 'HW8 network.cpp', path: 'csci62/Homework/HW 8 Social Network Final Project/network.cpp', badge: '最终源码' },
        { title: 'HW8 socialnetworkwindow.cpp', path: 'csci62/Homework/HW 8 Social Network Final Project/socialnetworkwindow.cpp', badge: 'UI源码' },
        { title: 'HW8 Reflection.docx', path: 'csci62/Homework/HW 8 Social Network Final Project/Reflection.docx', badge: '个人复盘' },
      ],
      pitfallSummary: 'Mike 在复盘里总结了三大真实痛点：搜索从精确匹配改为子串滑窗匹配、多页面 hide()/show() 状态同步、以及 Working Directory 路径配置。',
      codeSnippet: `// HW8: 查找两个用户的共同好友交集
vector<int> Network::getMutualFriends(int id1, int id2) {
  vector<int> mutual;
  const set<int>& f1 = users_[id1]->getFriends();
  const set<int>& f2 = users_[id2]->getFriends();
  for (int f : f1) {
    if (f2.count(f)) mutual.push_back(f);
  }
  return mutual;
}`,
      challengePrompt: '若 f1 有 k1 个好友，f2 是 std::set<int> 有 k2 个好友，上述求共同好友的时间复杂度是？',
      options: ['O(k1 * k2)', 'O(k1 log k2)', 'O(1)', 'O(n²)'],
      correctIndex: 1,
      explanation: '外层遍历 k1 次，内层在红黑树 std::set 上执行 f2.count(f) 耗时 O(log k2)，总复杂度 O(k1 log k2)！',
    },
    exam: {
      title: 'Quiz 2 模拟考（SDLC、MVC、Git 与 Qt）',
      durationMinutes: 10,
      sourceRef: { title: 'Quiz 2 Solution and Distribution.pdf', path: 'csci62/QuizAndPractise/quiz 2/Quiz 2 Solution and Distribution.pdf', badge: '真题解答' },
      questions: [
        {
          id: '62-u3-e1',
          prompt: '在 UML 类图中，一个带空心三角形箭头的实线（A ──▷ B）表示什么关系？',
          options: ['A 包含 B 指针', 'A 继承自 B（A is-a B）', 'A 调用 B 的函数', 'A 和 B 互为友元'],
          correctIndex: 1,
          explanation: '实线空心三角箭头是 UML 中标准的类继承（Generalization / Inheritance）符号。',
        },
        {
          id: '62-u3-e2',
          prompt: '测试（Testing）与代码评审（Code Review）的核心区别在于？',
          options: [
            '测试只看代码风格，Code Review 只看运行结果',
            '测试通过运行程序验证输入输出正确性；Code Review 通过人工阅读提升可读性、架构设计与发现隐蔽设计缺陷',
            '有单元测试就不需要 Code Review',
            '两者完全一样',
          ],
          correctIndex: 1,
          explanation: '两者互补：测试证明代码“能跑对”，Code Review 确保代码“写得好、易维护、无架构坏味道”。',
        },
      ],
    },
  },
  {
    id: '62-u4',
    course: 'csci62',
    weekLabel: 'Week 8',
    title: '数据科学、分类边界与 AI 伦理',
    englishTitle: 'Data Science Pipeline, Linear vs Decision Tree & AI Ethics',
    summary: '切入 Python / scikit-learn 世界！用真实 Twitter Bot 数据集训练线性分类器与决策树，直击斜线边界下的维度灾难，并探讨混淆矩阵与算法公平性。',
    linkedLabId: 'w62-polyml',
    keyTakeaways: [
      'Data Science Pipeline：采集 → 清洗缺失值（drop/dropna/imputation）→ 可视化 → 特征工程（Bag-of-Words）→ 建模评估 → 伦理反思',
      'DecisionTreeClassifier 每次只能做单变量轴对齐切分（平行于坐标轴），切斜线 X1 + X2 > 1 需阶梯状多切口，高维下陷入维度灾难！',
      '类别极度不平衡时（如 99% 正常、1% 欺诈）只看 Accuracy 会被欺骗！必须看混淆矩阵、Precision、Recall 和 F1',
      'AI 伦理：COMPAS 等现实案例揭示不同公平性指标（FPR/FNR/Precision 均等）在数学上往往不可兼得',
    ],
    mikeNotes: [
      'Mike 拿下了 HW6 Extra Credit：针对 d ≥ 101 维超立方体，用组合数 C(d, (d-1)/2) ≈ 2^d / sqrt(d) 严谨证明了决策树叶节点的指数级爆炸！',
      '在 final upload.ipynb 里亲手对 5.4MB 的 Twitter Bot 数据做了缺失值清洗、散点图与 Bag-of-Words 特征工程。',
    ],
    lectureMaterials: [
      { title: 'DS Intro.pptx', path: 'csci62/ppt/Module 4 Data Science and Machine Learning/DS Intro.pptx', badge: 'PPT' },
      { title: 'Classification.pptx（线性 vs 决策树）', path: 'csci62/ppt/Module 4 Data Science and Machine Learning/Classification .pptx', badge: 'PPT' },
      { title: 'DS Discussion.pptx（AI 伦理与隐私）', path: 'csci62/ppt/Module 4 Data Science and Machine Learning/DS Discussion.pptx', badge: 'PPT' },
      { title: 'Python 速成视频', path: 'csci62/ppt/Module 4 Data Science and Machine Learning/Python (1).mp4', badge: '视频' },
    ],
    practiceCodeRefs: [
      { title: 'heart-inclass.ipynb（课堂 Notebook）', path: 'csci62/code/4data_science/heart-inclass.ipynb', badge: 'Jupyter' },
      { title: 'HW6 final upload.ipynb', path: 'csci62/Homework/HW 6 Data Science/final upload.ipynb', badge: '作业 Notebook' },
    ],
    practiceQuestions: [
      {
        id: '62-u4-p1',
        prompt: '在癌症早期筛查模型中，漏诊真实患者（False Negative, FN）的代价远高于虚警复查（False Positive, FP）。我们应该最优先提升哪个指标？',
        options: ['Specificity', 'Recall（召回率 = TP / (TP + FN)）', '只看 Accuracy', '降低特征数量'],
        correctIndex: 1,
        explanation: 'Recall 衡量“所有真实患病者中被成功揪出来的比例”，Recall 越高，致命的漏诊（FN）就越少！',
      },
      {
        id: '62-u4-p2',
        prompt: '数据满足线性斜边界 X1 + X2 > 1 时，为什么 LogisticRegression 轻松逼近 100% 而 max_depth=2 的 DecisionTree 表现明显落后？',
        options: [
          '因为决策树不能处理小数',
          '因为决策树只能沿坐标轴水平/垂直切分，切斜线只能用锯齿阶梯近似，浅层树切不够细',
          '因为 LogisticRegression 用了深度学习',
          '因为训练数据太少',
        ],
        correctIndex: 1,
        explanation: '快去 Interactive Lab 的「2D 分类边界画板」亲手用斜线和两刀水平/垂直切口切一遍，瞬间秒懂！',
      },
    ],
    lab: {
      title: 'Jupyter Notebook 数据流水线与维度灾难洞察',
      description: '阅读 Mike 的 HW6 Twitter Bot Notebook 和高维组合数证明文档，建立数据直觉。',
      materialRefs: [
        { title: 'HW6 final upload.ipynb', path: 'csci62/Homework/HW 6 Data Science/final upload.ipynb', badge: 'Notebook' },
        { title: 'Mike HW6 ExtraCredit 证明文档', path: 'csci62/Homework/HW 6 Data Science/ExtraCredit.docx', badge: '高光成就' },
      ],
      steps: [
        {
          title: 'Step 1 · train_test_split 为什么必须打乱（Shuffle）？',
          instruction: '如果数据原本按标签排过序（前一半全是 Bot、后一半全是真人），不打乱直接切分会造成训练集全是 1、测试集全是 0 的灾难！',
          commandOrHint: 'train_test_split(X, y, test_size=0.2, random_state=42)',
        },
        {
          title: 'Step 2 · 审视去匿名化隐私风险',
          instruction: '即便删掉姓名，仅凭“出生日期 + 性别 + 5 位邮编”就足以唯一锁定全美 87% 的人口（Netflix Prize / 医保记录重识别案例）。',
          commandOrHint: '隐私保护需要差分隐私（Differential Privacy）而非简单删姓名',
        },
      ],
    },
    homework: {
      title: 'HW6：Twitter Bot 识别与 X1+X2>1 分类器对决',
      scenario: '用 clean_data.csv（46.26% Bot）构建 Bag-of-Words 特征，对比浅决策树、深决策树与逻辑回归的泛化能力。',
      specPath: 'csci62/Homework/HW 6 Data Science/hw6 (1).pdf',
      solutionPaths: [
        { title: 'final upload.ipynb', path: 'csci62/Homework/HW 6 Data Science/final upload.ipynb', badge: 'Notebook' },
        { title: 'ExtraCredit.pdf（维度灾难证明 PDF）', path: 'csci62/Homework/HW 6 Data Science/ExtraCredit.pdf', badge: 'Extra Credit PDF' },
        { title: 'ExtraCredit.docx（维度灾难证明）', path: 'csci62/Homework/HW 6 Data Science/ExtraCredit.docx', badge: 'Extra Credit' },
      ],
      pitfallSummary: '深度无限制的决策树在训练集上能拿到 100% 准确率，但这往往是记住了噪声（Overfitting），在测试集上反而可能不如受控浅树或线性模型。',
      codeSnippet: `bag_of_words = ["bot", "follow me", "free", "fake", "virus", "troll"]
# 统计 description 中是否出现可疑关键词，转为二值特征
df["has_bot_word"] = df["description"].str.lower().apply(
  lambda s: int(any(w in str(s) for w in bag_of_words))
)`,
      challengePrompt: '如果一个数据集中 95% 是正常账号、5% 是机器人，一个“把所有人全猜成正常账号”的愚蠢分类器，它的 Accuracy 和 Recall 分别是？',
      options: ['Accuracy 95%, Recall 95%', 'Accuracy 95%, Recall 0%', 'Accuracy 5%, Recall 100%', 'Accuracy 50%, Recall 50%'],
      correctIndex: 1,
      explanation: '它猜对了所有 95% 正常账号所以 Accuracy 高达 95%，但抓到的 Bot 为 TP = 0，因此 Recall = 0%——这就是 Accuracy 陷阱！',
    },
    exam: {
      title: 'Unit 4 随堂测验（ML 分类、指标与伦理）',
      durationMinutes: 10,
      questions: [
        {
          id: '62-u4-e1',
          prompt: '已知混淆矩阵：TP = 40, FP = 10, FN = 10, TN = 40。则 Precision 和 Recall 分别是？',
          options: ['Precision 80%, Recall 80%', 'Precision 40%, Recall 40%', 'Precision 90%, Recall 80%', 'Precision 80%, Recall 50%'],
          correctIndex: 0,
          explanation: 'Precision = 40 / (40 + 10) = 80%；Recall = 40 / (40 + 10) = 80%。',
        },
        {
          id: '62-u4-e2',
          prompt: '以下哪种任务属于无监督学习（Unsupervised Learning）？',
          options: ['预测明天是否下雨', '用已标注数据识别垃圾邮件', '在没有标签的情况下用 K-Means 给电商客户自动分群', '预测房屋售价'],
          correctIndex: 2,
          explanation: 'K-Means 聚类和关联规则挖掘不需要预先标注答案标签，属于典型无监督学习。',
        },
      ],
    },
  },
  {
    id: '62-u5',
    course: 'csci62',
    weekLabel: 'Week 9–10 & Final',
    title: '内存栈帧、Buffer Overflow 攻防与 RSA 密码学',
    englishTitle: 'Stack Frames, Buffer Overflow Exploits, Defenses, RSA & Final',
    summary: '终极闭环！回到 CSCI 60 的栈内存世界，用 lldb 透视 ARM64 栈帧与小端序，亲历 Buffer Overflow 三连击，并用数学破译 RSA 密文解出彩蛋 42！',
    linkedLabId: 'w62-security',
    keyTakeaways: [
      '栈帧由高地址向低地址生长：返回地址（Return Address）和上一帧指针（PFP）压在局部变量上方（更高地址）！',
      'gets/strcpy 不检查缓冲区长度：往低地址 char password[16] 写入超过 16 字节就会一路向高地址覆盖相邻 auth_flag 甚至 Return Address！',
      '小端序（Little-Endian）：64 位地址 0x0000000100000498 在内存中按低字节在前排列为 98 04 00 00 01 00 00 00',
      '防御三件套：Stack Canary（金丝雀哨兵值防覆盖返回地址）、NX（栈不可执行）、ASLR（地址随机化）',
      'RSA 公钥 (n, e) 加密 c = m^e mod n，私钥 d 解密 m = c^d mod n，安全性依赖大合数 n = p*q 的质因数分解难题',
    ],
    mikeNotes: [
      'Mike 在 Apple Silicon Mac 上用 lldb 亲手攻破 HW7 Part 1 Problem 3 Extra Credit，构造 bytes3.txt 成功劫持控制流跳进 granted()！',
      'HW7 Part 2 亲手分解 19 位大合数 n = 8876044532898802067 = 1500450271 × 5915587277，解出彩蛋明文 4242424242424242424！',
    ],
    lectureMaterials: [
      { title: 'Memory - StackFrames 讲解视频', path: 'csci62/ppt/Module 5 Security/Memory - StackFrames.mp4', badge: '视频' },
      { title: 'Memory.ppt（内存布局课件）', path: 'csci62/ppt/Module 5 Security/Memory.ppt', badge: 'PPT' },
      { title: 'IntroToBufferOverflow 入门视频', path: 'csci62/ppt/Module 5 Security/IntroToBufferOverflow.mp4', badge: '视频' },
      { title: 'Buffer Overflow.pptx', path: 'csci62/ppt/Module 5 Security/Buffer Overflow.pptx', badge: 'PPT' },
      { title: 'BufferOverflow++ 进阶视频', path: 'csci62/ppt/Module 5 Security/BufferOverflow++.mp4', badge: '视频' },
      { title: 'Cryptography.pptx（凯撒/OTP/RSA）', path: 'csci62/ppt/Module 5 Security/Cryptography.pptx', badge: 'PPT' },
      { title: 'Final Exam Review.pdf', path: 'csci62/QuizAndPractise/final exam review/Final Exam Review.pdf', badge: '期末总复习' },
      { title: 'Final Graph Practice Problems PDF', path: 'csci62/QuizAndPractise/final exam review/ProgrammingPracticeProblemsWithGraphsFromClass.pdf', badge: '期末真练' },
    ],
    practiceCodeRefs: [
      { title: 'buffer_overflow.cpp', path: 'csci62/code/5security/buffer_overflow.cpp', badge: '漏洞代码' },
      { title: 'HW7 Part 1 实验报告', path: 'csci62/Homework/HW7 security (Part 1)/HW7 Answer upload.docx', badge: '攻防报告' },
      { title: 'HW7 Part 2 RSA 破译报告', path: 'csci62/Homework/HW 7 Security (Part 2)/HW 7 Security (Part 2).docx', badge: '破译报告' },
    ],
    practiceQuestions: [
      {
        id: '62-u5-p1',
        prompt: 'char password[16] 紧邻高地址侧的 int auth_flag = 0;。用 gets(password) 输入 17 个字母 "A"（ASCII 0x41 = 65），auth_flag 的十进制值会变成？',
        options: ['0', '1', '65', '17'],
        correctIndex: 2,
        explanation: '前 16 个 A 填满 password[0..15]，第 17 个 A（0x41）溢出到 auth_flag 最低字节，使 auth_flag = 65 != 0，直接绕过密码检查！',
        mikeTip: '快进「栈帧黑客实验室」亲手敲 17 和 18 个 A，实时看十六进制字节淹没 auth_flag！',
      },
      {
        id: '62-u5-p2',
        prompt: '在 HTTPS 银行登录场景中，Alice 想用 RSA 把自己的银行密码安全发给 Bank，Alice 应该用哪把钥匙加密？',
        options: [
          'Alice 自己的公钥',
          'Bank 的公钥（这样只有拥有对应私钥的 Bank 能解密！）',
          'Bank 的私钥',
          'Alice 自己的私钥',
        ],
        correctIndex: 1,
        explanation: '公钥加密、私钥解密：谁要收秘密，就用谁的公钥加密！窃听者就算截获密文和 Bank 公钥，没有 Bank 私钥也解不开。',
      },
    ],
    lab: {
      title: 'Debugger Minilab：用 lldb 透视栈内存十六进制',
      description: '学习 -g 编译、断点 b、栈回溯 bt，以及用 x/24xb 直接在屏幕上看到内存中的小端字节流！',
      materialRefs: [
        { title: 'gdb and lldb Minilab.pdf', path: 'csci62/MiniLab/Debugger Minilab/gdb and lldb Minilab.pdf', badge: 'Lab PDF' },
        { title: 'Mike lldb 实操记录 PDF', path: 'csci62/MiniLab/Debugger Minilab/lldb.pdf', badge: '实操' },
      ],
      steps: [
        {
          title: 'Step 1 · 定位目标函数与缓冲区地址',
          instruction: '在 lldb 里先在漏洞函数下断点，再用 p &password 和 p granted 查出精确十六进制地址，相减即得溢出偏移！',
          commandOrHint: 'lldb ./problem3 -> b main -> r -> p &password -> p granted',
        },
        {
          title: 'Step 2 · 倒序写出小端序返回地址',
          instruction: '把 0x0000000100000498 从右往左每两位拆成一个字节：98 04 00 00 01 00 00 00，用 hex2raw 转二进制注入！',
          commandOrHint: './hex2raw < bytes3.txt > attack.txt && ./problem3 < attack.txt',
        },
      ],
    },
    homework: {
      title: 'HW7 Part 1 & 2：缓冲区溢出三连击 + 破译 RSA 彩蛋 42',
      scenario: '从输入 17 个 A 绕过 auth_flag，到注入原始字节 0x01 绕过 assert，再到覆盖返回地址劫持跳转 granted()；Part 2 质因数分解攻破小模数 RSA！',
      specPath: 'csci62/Homework/HW 7 Security (Part 2)/作业7第二部分描述.docx',
      solutionPaths: [
        { title: 'bytes2.txt（绕过 assert）', path: 'csci62/Homework/HW7 security (Part 1)/bytes2.txt', badge: 'Payload' },
        { title: 'bytes3.txt（劫持 granted()）', path: 'csci62/Homework/HW7 security (Part 1)/bytes3.txt', badge: 'Extra Credit' },
        { title: 'HW7 Part 2 RSA 完整解答', path: 'csci62/Homework/HW 7 Security (Part 2)/HW 7 Security (Part 2).docx', badge: '解答' },
      ],
      pitfallSummary: '键盘直接打字符 "1" 写入的是 ASCII 0x31（十进制 49），会被 assert(auth_flag == 0 || auth_flag == 1) 拦死！必须用 hex2raw 写入原始字节 0x01。',
      codeSnippet: `// Problem 2 防御与绕过
assert(auth_flag == 0 || auth_flag == 1);
// 键盘输入 '1' -> 0x31 = 49 (assert 失败崩溃!)
// bytes2.txt: 41 41 ... (16次) 01 00 00 00 -> auth_flag == 1 (绕过!)`,
      challengePrompt: '如果编译器开启了 Stack Canary（在局部缓冲区与返回地址之间塞入随机哨兵值），覆盖返回地址的攻击会发生什么？',
      options: [
        '攻击照样成功',
        '溢出必然先踩坏 Canary，函数返回前检测到哨兵值被篡改立即中止程序，阻止跳转！',
        '自动把密码改成正确密码',
        'Canary 只防堆溢出不防栈溢出',
      ],
      correctIndex: 1,
      explanation: '要从低地址缓冲区一路写到高地址返回地址，必经 Canary；只要 Canary 被改写，函数 ret 前立刻触发 __stack_chk_fail 中止！',
    },
    exam: {
      title: 'CSCI 62 Final Exam 期末综合大考',
      durationMinutes: 15,
      sourceRef: { title: 'Final Review Stack Frame Solution.pdf', path: 'csci62/QuizAndPractise/final exam review/Final Review Stack Frame Solution.pdf', badge: '栈帧真题解' },
      questions: [
        {
          id: '62-u5-e1',
          prompt: '向 char buff[4] 调用 strcpy(buff, "Hello")，实际写入了多少字节，为什么越界？',
          options: [
            '写入 4 字节，没有越界',
            '写入 5 字节，越界 1 字节',
            '写入 6 字节（5 个字母 + 末尾终止符 \\0），越界 2 字节破坏相邻栈内存！',
            'strcpy 会自动截断为 4 字节',
          ],
          correctIndex: 2,
          explanation: 'C 字符串永远自带隐藏的结尾空字节 \\0！"Hello" 实际占 6 字节，塞进 4 字节数组直接溢出 2 字节！',
        },
        {
          id: '62-u5-e2',
          prompt: '在密码学中，唯一被数学证明具有“信息论完美安全性（不可破译）”的加密方案是？',
          options: ['凯撒密码（Caesar Cipher）', '一次性密码本（One-Time Pad，真随机密钥且与明文等长、永不复用）', '固定短密钥的维吉尼亚密码', '64 位小模数 RSA'],
          correctIndex: 1,
          explanation: 'One-Time Pad 理论绝对不可破译，但痛点在于双方必须提前安全共享与明文一样长且绝不重复的密钥。',
        },
        {
          id: '62-u5-e3',
          prompt: '从 CSCI 60 的指针内存图 → CSCI 61 的数据结构 → CSCI 62 的安全与系统，下面哪项防御技术专门通过“每次运行随机打乱栈/堆/代码地址”来阻止硬编码地址跳转？',
          options: ['BFS', 'ASLR（Address Space Layout Randomization）', 'MVC', 'Big Three'],
          correctIndex: 1,
          explanation: 'ASLR 让每次运行程序时 granted() 和栈的地址随机变化，使固定写入 bytes3.txt 的跳转地址瞬间失效！',
        },
      ],
    },
  },
];
