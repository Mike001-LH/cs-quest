import type { LiveCodeWalkthrough } from './liveCodeTypes';

export const LIVE_CODE_62: Record<string, LiveCodeWalkthrough> = {
  '62-u1': {
    unitId: '62-u1',
    fileName: 'social_bfs.cpp',
    language: 'cpp',
    titleZh: '从空白文件写起：社交网络邻接表 + BFS 最短好友路径回溯',
    titleEn: 'From Blank File: Social Network Adjacency List & BFS Shortest Path',
    goalZh: '把刚才的“池塘水波纹”伪代码逐行写成真正的社交网络 C++ 引擎：用邻接表存好友、入队即标记 visited、用 prev[] 还原最短相识链！',
    goalEn: 'Turn our pond-ripple BFS pseudocode into a working Social Network engine: adjacency sets, mark-on-enqueue visited array, and prev[] path reconstruction!',
    pseudocodeRecap: `GRAPH: vector<set<int>> adj (undirected friendships)
BFS(start, target):
  queue Q; visited[start] = true; prev[start] = -1; Q.push(start)
  while Q not empty:
    u = Q.front(); Q.pop(); if u == target break
    for nbr in adj[u]:
      if !visited[nbr]: visited[nbr]=true; prev[nbr]=u; Q.push(nbr)
  reconstruct path from target back to start and reverse!`,
    steps: [
      {
        stepTitleZh: '第 1 步：用邻接表 vector<set<int>> 建模无向好友图',
        stepTitleEn: 'Step 1: Model Undirected Friendships with vector<set<int>>',
        explainZh: '每个用户有一个编号 0..n-1，用 `adj[u]` 存 u 的所有好友集合（用 std::set 自动去重且有序），加好友时双向都要插入！',
        explainEn: 'Represent each user by ID `0..n-1`. `adj[u]` stores sorted, duplicate-free friend IDs; adding a friendship inserts both `u -> v` and `v -> u`.',
        code: `#include <iostream>
#include <vector>
#include <set>
#include <queue>
#include <algorithm>

class MiniNetwork {
  std::vector<std::set<int>> adj_;
public:
  MiniNetwork(int n) : adj_(n) {}

  void addFriend(int u, int v) {
    if (u == v) return;
    adj_[u].insert(v);
    adj_[v].insert(u);
  }
};`,
        tokenNotes: [
          {
            token: 'std::vector<std::set<int>> adj_;',
            zh: '稀疏图最优雅的表示法：总空间只需 O(n + m)，绝不浪费 n×n 矩阵内存！',
            en: 'Sparse graph adjacency list: uses O(n + m) space instead of O(n²).',
          },
        ],
      },
      {
        stepTitleZh: '第 2 步：填满 BFS 队列主循环（记住入队即标 visited！）',
        stepTitleEn: 'Step 2: Write BFS Queue Loop (Mark Visited on Enqueue!)',
        explainZh: '准备 `visited` 布尔表和 `prev` 面包屑数组（默认 -1）。关键细节：发现未访问邻居时，必须**在入队那一刻立刻标记 visited = true**，防止同一个人在队列里被重复塞很多次！',
        explainEn: 'Set `visited[nbr] = true` IMMEDIATELY when pushing `nbr` onto the queue (not when popping!) so no user enters the queue twice.',
        code: `#include <iostream>
#include <vector>
#include <set>
#include <queue>
#include <algorithm>

class MiniNetwork {
  std::vector<std::set<int>> adj_;
public:
  MiniNetwork(int n) : adj_(n) {}

  void addFriend(int u, int v) {
    if (u == v) return;
    adj_[u].insert(v);
    adj_[v].insert(u);
  }

  std::vector<int> shortestPath(int start, int target) const {
    int n = static_cast<int>(adj_.size());
    std::vector<bool> visited(n, false);
    std::vector<int> prev(n, -1);
    std::queue<int> q;

    visited[start] = true;
    q.push(start);

    while (!q.empty()) {
      int u = q.front(); q.pop();
      if (u == target) break;
      for (int nbr : adj_[u]) {
        if (!visited[nbr]) {
          visited[nbr] = true;   // Mark ON ENQUEUE!
          prev[nbr] = u;         // Save breadcrumb
          q.push(nbr);
        }
      }
    }
    return {}; // Path reconstruction next!
  }
};`,
        tokenNotes: [
          {
            token: 'prev[nbr] = u;',
            zh: '面包屑记录：“我是通过好友 u 第一次认识 nbr 的”，等会儿就能顺藤摸瓜倒推出完整路径！',
            en: 'Breadcrumb trail: records which friend first discovered `nbr`.',
          },
        ],
      },
      {
        stepTitleZh: '第 3 步：顺着 prev[] 倒推路径 + reverse 翻转，并在 main() 运行！',
        stepTitleEn: 'Step 3: Reconstruct Path via prev[] + std::reverse & Run!',
        explainZh: '如果 `!visited[target]` 说明两人根本不连通，返回空列表；否则从 target 一路跳 `cur = prev[cur]` 走回起点，再 `std::reverse` 翻回正向！',
        explainEn: 'If `!visited[target]`, no path exists. Otherwise walk backwards `cur = prev[cur]` until `-1` and `std::reverse` to get `start -> ... -> target`!',
        code: `#include <iostream>
#include <vector>
#include <set>
#include <queue>
#include <algorithm>

class MiniNetwork {
  std::vector<std::set<int>> adj_;
public:
  MiniNetwork(int n) : adj_(n) {}

  void addFriend(int u, int v) {
    if (u == v) return;
    adj_[u].insert(v);
    adj_[v].insert(u);
  }

  std::vector<int> shortestPath(int start, int target) const {
    int n = static_cast<int>(adj_.size());
    std::vector<bool> visited(n, false);
    std::vector<int> prev(n, -1);
    std::queue<int> q;

    visited[start] = true;
    q.push(start);
    while (!q.empty()) {
      int u = q.front(); q.pop();
      if (u == target) break;
      for (int nbr : adj_[u]) {
        if (!visited[nbr]) {
          visited[nbr] = true;
          prev[nbr] = u;
          q.push(nbr);
        }
      }
    }

    if (!visited[target]) return {};
    std::vector<int> path;
    for (int cur = target; cur != -1; cur = prev[cur]) path.push_back(cur);
    std::reverse(path.begin(), path.end());
    return path;
  }
};

int main() {
  MiniNetwork net(5);
  net.addFriend(0, 1); net.addFriend(1, 2);
  net.addFriend(2, 4); net.addFriend(0, 3); net.addFriend(3, 4);

  auto path = net.shortestPath(0, 4);
  std::cout << "Shortest chain (0 -> 4): ";
  for (int id : path) std::cout << id << " ";
  std::cout << "\\n";
  return 0;
}`,
        tokenNotes: [
          {
            token: 'std::reverse(path.begin(), path.end());',
            zh: '倒推出来的顺序是 4 -> 3 -> 0，翻转后才变成正确的 0 -> 3 -> 4！',
            en: 'Tracing `prev` produces target-to-start; reversing restores start-to-target order.',
          },
        ],
        terminalOutput: `$ g++ -std=c++11 -Wall social_bfs.cpp -o social_bfs
$ ./social_bfs
Shortest chain (0 -> 4): 0 3 4 `,
      },
    ],
  },

  '62-u2': {
    unitId: '62-u2',
    fileName: 'feed_polymorphism.cpp',
    language: 'cpp',
    titleZh: '从空白文件写起：社交动态多态继承与防“对象切片”实战',
    titleEn: 'From Blank File: Polymorphic Post Feed & Preventing Object Slicing',
    goalZh: '亲手写一遍 Post 与 IncomingPost 的虚函数多态，亲眼看懂为什么容器必须存 `vector<Post*>` 并且父类必须写 `virtual ~Post()`！',
    goalEn: 'Build a polymorphic `Post` / `IncomingPost` feed from scratch and see why both `virtual` methods and `vector<Post*>` pointers are mandatory!',
    pseudocodeRecap: `BASE Post: virtual ~Post(), virtual toString()
DERIVED IncomingPost : public Post: adds author + isPublic, overrides toString()
FEED: store vector<Post*> (NOT vector<Post>!) -> loop calls p->toString() dynamically`,
    steps: [
      {
        stepTitleZh: '第 1 步：定义基类 Post（加上 virtual 析构与虚函数）',
        stepTitleEn: 'Step 1: Define Base Class Post with virtual Destructor & Method',
        explainZh: '基类只要准备被多态继承，第一件事永远是把析构函数和需要子类重写的成员函数标上 `virtual`，启动运行时动态派发（vtable）！',
        explainEn: 'Always mark polymorphic methods and the base destructor `virtual` so C++ dispatches dynamically through the vtable at runtime.',
        code: `#include <iostream>
#include <string>
#include <vector>

class Post {
protected:
  std::string msg_;
  int likes_;
public:
  Post(const std::string& m, int l) : msg_(m), likes_(l) {}
  virtual ~Post() = default;  // Mandatory for safe delete via Post*!

  virtual std::string toString() const {
    return msg_ + " (" + std::to_string(likes_) + " likes)";
  }
};`,
        tokenNotes: [
          {
            token: 'virtual ~Post() = default;',
            zh: '没有虚析构的话，将来 `delete postPtr;` 只会析构父类部分，导致子类独有资源泄漏！',
            en: 'Without a virtual destructor, deleting a Derived object via Base* causes Undefined Behavior / leaks!',
          },
        ],
      },
      {
        stepTitleZh: '第 2 步：派生 IncomingPost 子类并 override 重写 toString()',
        stepTitleEn: 'Step 2: Derive IncomingPost & Override toString()',
        explainZh: '子类新增发送人 author_ 与可见性 isPublic_，重写 `toString()` 时加上 `override` 让编译器帮我们检查签名有没有拼错，并复用 `Post::toString()` 避免重复代码！',
        explainEn: 'Add `author_` and `isPublic_` in `IncomingPost`, use `override` for compiler safety, and reuse `Post::toString()` instead of copy-pasting!',
        code: `#include <iostream>
#include <string>
#include <vector>

class Post {
protected:
  std::string msg_;
  int likes_;
public:
  Post(const std::string& m, int l) : msg_(m), likes_(l) {}
  virtual ~Post() = default;

  virtual std::string toString() const {
    return msg_ + " (" + std::to_string(likes_) + " likes)";
  }
};

class IncomingPost : public Post {
  std::string author_;
  bool isPublic_;
public:
  IncomingPost(const std::string& m, int l, const std::string& a, bool pub)
      : Post(m, l), author_(a), isPublic_(pub) {}

  std::string toString() const override {
    std::string tag = isPublic_ ? "" : " (private)";
    return author_ + " wrote" + tag + ": " + Post::toString();
  }
};`,
        tokenNotes: [
          {
            token: 'Post::toString()',
            zh: '显式调用父类原版实现，避免递归调用自己造成无限循环栈溢出！',
            en: 'Explicitly calls the base version instead of recursing infinitely into itself!',
          },
        ],
      },
      {
        stepTitleZh: '第 3 步：用 vector<Post*> 混存两类动态，验证零切片动态派发！',
        stepTitleEn: 'Step 3: Store Mixed Posts in vector<Post*> & Verify Dynamic Dispatch',
        explainZh: '在 main() 中把 Post 和 IncomingPost 指针放进同一个 `vector<Post*>`，统一调用 `p->toString()` 就能自动各显神通，退出前统一释放！',
        explainEn: 'Mix `Post*` and `IncomingPost*` inside one `vector<Post*>`: each `p->toString()` dispatches to the real runtime type with zero Object Slicing!',
        code: `#include <iostream>
#include <string>
#include <vector>

class Post {
protected:
  std::string msg_;
  int likes_;
public:
  Post(const std::string& m, int l) : msg_(m), likes_(l) {}
  virtual ~Post() = default;
  virtual std::string toString() const {
    return msg_ + " (" + std::to_string(likes_) + " likes)";
  }
};

class IncomingPost : public Post {
  std::string author_;
  bool isPublic_;
public:
  IncomingPost(const std::string& m, int l, const std::string& a, bool pub)
      : Post(m, l), author_(a), isPublic_(pub) {}
  std::string toString() const override {
    std::string tag = isPublic_ ? "" : " (private)";
    return author_ + " wrote" + tag + ": " + Post::toString();
  }
};

int main() {
  std::vector<Post*> feed;
  feed.push_back(new Post("Finished my graph lab!", 12));
  feed.push_back(new IncomingPost("Congrats!!", 5, "Sam", false));

  for (const Post* p : feed) {
    std::cout << p->toString() << "\\n"; // Dynamic dispatch via vtable!
  }
  for (Post* p : feed) delete p; // Safe thanks to virtual ~Post()!
  return 0;
}`,
        tokenNotes: [
          {
            token: 'std::vector<Post*> feed;',
            zh: '如果写成 `vector<Post>`，IncomingPost 放进去时 `author_` 会被无情切掉（Object Slicing）！',
            en: 'Using `vector<Post>` by value slices off `author_` and `isPublic_`!',
          },
        ],
        terminalOutput: `$ g++ -std=c++11 -Wall feed_polymorphism.cpp -o feed_polymorphism
$ ./feed_polymorphism
Finished my graph lab! (12 likes)
Sam wrote (private): Congrats!! (5 likes)`,
      },
    ],
  },

  '62-u3': {
    unitId: '62-u3',
    fileName: 'mini_qt_mvc.cpp',
    language: 'cpp',
    titleZh: '从空白文件写起：Qt GUI 事件驱动与 MVC 信号槽骨架',
    titleEn: 'From Blank File: Qt GUI Event-Driven MVC & Signal/Slot Wiring',
    goalZh: '看懂 Qt 桌面 App 是怎么组织的：数据放在 Model、界面在 View、点击按钮通过 `connect()` 触发 Slot 更新 Model 并重绘界面！',
    goalEn: 'See how a Qt desktop app is structured step-by-step: Model holds state, View renders widgets, and `connect()` wires button clicks to Slots!',
    pseudocodeRecap: `MODEL: loggedInUser, viewingUser, friendsList
VIEW:  QLabel title, QPushButton addFriendBtn, QTableWidget friendsTable
CONTROLLER (connect):
  WHEN addFriendBtn clicked -> call onAddFriendClicked():
    1. Update Model (network.addConnection)
    2. Call display() to sync EVERY widget from Model!`,
    steps: [
      {
        stepTitleZh: '第 1 步：声明带 Q_OBJECT 宏的窗口类（分离 Model 与 View）',
        stepTitleEn: 'Step 1: Declare QMainWindow Class with Q_OBJECT & MVC State',
        explainZh: 'Qt 窗口类必须写 `Q_OBJECT` 宏才能使用信号槽！牢记把业务数据（Model：谁登录了、正在看谁的主页）和界面控件（View）清晰分开。',
        explainEn: 'Any Qt class using Signals & Slots must include `Q_OBJECT`. Keep Model state (`loggedIn_`, `viewing_`) cleanly separated from UI widgets.',
        code: `#include <QMainWindow>
#include <QPushButton>
#include <QLabel>
#include <string>

class ProfileWindow : public QMainWindow {
  Q_OBJECT
private:
  // Model state (data only)
  std::string loggedIn_ = "Alex";
  std::string viewing_  = "Sam";
  bool isFriend_ = false;

  // View widgets (UI only)
  QLabel* statusLabel_;
  QPushButton* addBtn_;

public:
  explicit ProfileWindow(QWidget* parent = nullptr);
  void display();          // Single source of truth for syncing UI!
  void onAddFriendClick(); // Slot triggered by button click
};`,
        tokenNotes: [
          {
            token: 'Q_OBJECT',
            zh: 'Qt 元对象编译器（moc）识别标记：没有它，信号与槽机制无法生效。',
            en: 'Required macro processed by Qt’s Meta-Object Compiler (moc) to enable signals/slots.',
          },
          {
            token: 'void display();',
            zh: 'MVC 黄金技巧：把所有界面刷新集中在一个 `display()` 函数里，每次数据变化只调它，绝不漏更新！',
            en: 'Centralized `display()` syncs every widget from Model state so UI never goes out of sync.',
          },
        ],
      },
      {
        stepTitleZh: '第 2 步：在构造函数里绑定 connect() 信号槽并实现 display()',
        stepTitleEn: 'Step 2: Wire connect() Signal -> Slot & Implement display()',
        explainZh: 'GUI 程序不是从上到下跑完就退出的，而是进入 `app.exec()` 事件循环等待用户点击！用 `connect(按钮, 点击信号, 当前窗口, 回调函数)` 把“点按钮”和“改数据+刷新界面”连起来！',
        explainEn: 'Wire `addBtn_`’s `clicked` signal to `onAddFriendClick` via `connect(...)`. Inside the slot, mutate the Model first, then call `display()`!',
        code: `#include <QMainWindow>
#include <QPushButton>
#include <QLabel>
#include <string>

class ProfileWindow : public QMainWindow {
  Q_OBJECT
private:
  std::string loggedIn_ = "Alex";
  std::string viewing_  = "Sam";
  bool isFriend_ = false;
  QLabel* statusLabel_;
  QPushButton* addBtn_;

public:
  explicit ProfileWindow(QWidget* parent = nullptr) : QMainWindow(parent) {
    statusLabel_ = new QLabel(this);
    addBtn_      = new QPushButton("Add Friend", this);

    // Controller wiring: Signal (button clicked) -> Slot (handler method)
    connect(addBtn_, &QPushButton::clicked,
            this, &ProfileWindow::onAddFriendClick);

    display(); // Initial render
  }

  void onAddFriendClick() {
    isFriend_ = true;     // 1. Update Model first
    display();            // 2. Re-sync entire View!
  }

  void display() {
    std::string text = viewing_ + (isFriend_ ? " (Friends!)" : " (Not friends)");
    statusLabel_->setText(QString::fromStdString(text));
    addBtn_->setVisible(!isFriend_); // Hide button once already friends
  }
};`,
        tokenNotes: [
          {
            token: 'connect(addBtn_, &QPushButton::clicked, this, &ProfileWindow::onAddFriendClick);',
            zh: 'Qt 核心四元组：(发件人, 信号函数指针, 收件人, 槽函数指针)——编译期就能检查类型安全！',
            en: 'Type-safe Qt5/6 connection: `(sender, &Sender::signal, receiver, &Receiver::slot)`.',
          },
          {
            token: 'QString::fromStdString(text)',
            zh: '桥梁转换：后端 C++ 用 `std::string`，喂给 Qt 界面控件前转成 `QString`！',
            en: 'Converts backend `std::string` into Qt’s Unicode `QString` for UI labels.',
          },
        ],
        terminalOutput: `[Qt Event Loop Running]
Initial UI:   Label="Sam (Not friends)" | Button="Add Friend" (visible)
User clicks "Add Friend" -> onAddFriendClick() fires -> display() runs
Updated UI:   Label="Sam (Friends!)"    | Button hidden`,
      },
    ],
  },

  '62-u4': {
    unitId: '62-u4',
    fileName: 'ml_fairness_eval.py',
    language: 'python',
    titleZh: '从空白文件写起：Python 机器学习训练、预测与公平性审计',
    titleEn: 'From Blank File: Python ML Classification & Fairness Confusion Audit',
    goalZh: '从 0 写完标准机器学习三步曲（切分数据 → 训练模型 → 预测评估），并亲手算出 False Positive Rate 来检查模型是否对不同群体存在偏见！',
    goalEn: 'Write the canonical ML pipeline in Python (split -> fit -> predict) and compute group-level False Positive Rates to audit algorithmic fairness!',
    pseudocodeRecap: `1. SPLIT dataset into Train (for learning) and Test (NEVER peeked during fit!)
2. FIT DecisionTreeClassifier on (X_train, y_train)
3. PREDICT y_pred on X_test
4. AUDIT Confusion Matrix: Accuracy + False Positive Rate (FP / (FP + TN))`,
    steps: [
      {
        stepTitleZh: '第 1 步：准备特征矩阵 X 与标签 y，严格切分训练集/测试集',
        stepTitleEn: 'Step 1: Prepare Features X, Labels y & Strict Train/Test Split',
        explainZh: '机器学习第一铁律：绝不能拿考卷去复习（Data Leakage）！必须先把数据切分为训练集（用来学规律）和测试集（留到最后当期末考）。',
        explainEn: 'Golden rule of ML: NEVER evaluate on training data (Data Leakage)! Split cleanly into training data and unseen test data first.',
        code: `from sklearn.model_selection import train_test_split
from sklearn.tree import DecisionTreeClassifier

# Toy features: [study_hours, practice_score], label: 1=pass, 0=fail
X = [[1, 40], [2, 45], [3, 55], [5, 70], [6, 80], [8, 92], [2, 50], [7, 88]]
y = [0, 0, 0, 1, 1, 1, 0, 1]

X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.25, random_state=42
)`,
        tokenNotes: [
          {
            token: 'random_state=42',
            zh: '固定随机种子，让每次运行切分结果完全一致，方便复现实验结果。',
            en: 'Fixes the random seed so your split is 100% reproducible across runs.',
          },
        ],
      },
      {
        stepTitleZh: '第 2 步：fit() 训练决策树、predict() 预测并计算 FPR 混淆矩阵',
        stepTitleEn: 'Step 2: Fit DecisionTree, Predict & Compute Accuracy + FPR',
        explainZh: '注意 `fit` 只能喂 `X_train, y_train`！预测完不仅看总准确率（Accuracy），还要算误判率 FPR = FP / (FP + TN)，因为总准确率一样高时，对特定群体的误判率仍可能严重失衡！',
        explainEn: 'Call `.fit()` ONLY on training data, then compute both overall Accuracy and False Positive Rate (`FP / (FP + TN)`) to audit fairness beyond accuracy alone!',
        code: `from sklearn.model_selection import train_test_split
from sklearn.tree import DecisionTreeClassifier

X = [[1, 40], [2, 45], [3, 55], [5, 70], [6, 80], [8, 92], [2, 50], [7, 88]]
y = [0, 0, 0, 1, 1, 1, 0, 1]

X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.25, random_state=42
)

# 1. Train ONLY on training split
clf = DecisionTreeClassifier(max_depth=2, random_state=42)
clf.fit(X_train, y_train)

# 2. Evaluate on unseen test split
y_pred = clf.predict(X_test)
tp = sum(1 for yt, yp in zip(y_test, y_pred) if yt == 1 and yp == 1)
fp = sum(1 for yt, yp in zip(y_test, y_pred) if yt == 0 and yp == 1)
tn = sum(1 for yt, yp in zip(y_test, y_pred) if yt == 0 and yp == 0)
fn = sum(1 for yt, yp in zip(y_test, y_pred) if yt == 1 and yp == 0)

accuracy = (tp + tn) / len(y_test)
fpr = fp / (fp + tn) if (fp + tn) > 0 else 0.0
print(f"Accuracy={accuracy:.2f}, FPR={fpr:.2f} (TP={tp}, FP={fp}, TN={tn}, FN={fn})")`,
        tokenNotes: [
          {
            token: 'max_depth=2',
            zh: '限制决策树最大深度，防止树长得太复杂死记硬背训练噪声（Overfitting 过拟合）！',
            en: 'Caps tree depth to prevent memorizing training noise (Overfitting).',
          },
          {
            token: 'fpr = fp / (fp + tn)',
            zh: '假阳性率（冤枉好人的比例）：在医疗、信贷和司法风控中是核心公平性指标！',
            en: 'False Positive Rate: fraction of actual negatives wrongly flagged positive — critical for fairness audits!',
          },
        ],
        terminalOutput: `$ python3 ml_fairness_eval.py
Accuracy=1.00, FPR=0.00 (TP=1, FP=0, TN=1, FN=0)`,
      },
    ],
  },

  '62-u5': {
    unitId: '62-u5',
    fileName: 'safe_buffer_rsa.cpp',
    language: 'cpp',
    titleZh: '从空白文件写起：防缓冲区溢出边界检查 + 快速模幂 RSA',
    titleEn: 'From Blank File: Safe Buffer Bounds & Fast Modular Exponentiation RSA',
    goalZh: '把 CSCI 62 压轴安全课写成可运行代码：对比危险越界与安全拷贝，再手写 O(log e) 快速模幂完成公钥加密 & 私钥解密！',
    goalEn: 'Write defensive C++ buffer handling (no unchecked `strcpy`/`gets`) plus O(log e) modular exponentiation to encrypt and decrypt a real RSA message!',
    pseudocodeRecap: `SAFE_INPUT: NEVER use gets()/strcpy()! Always pass explicit buffer size (fgets/snprintf)
RSA_MODPOW(base, exp, mod):
  result = 1; base %= mod
  while exp > 0:
    if exp is odd -> result = (result * base) % mod
    base = (base * base) % mod; exp /= 2`,
    steps: [
      {
        stepTitleZh: '第 1 步：用带边界参数的 snprintf() 替代危险的无界拷贝',
        stepTitleEn: 'Step 1: Replace Unbounded Copies with Bounds-Checked snprintf()',
        explainZh: '缓冲区溢出的本质就是“往 8 字节杯子里倒 20 字节的水，溢出来淹没了旁边的变量和返回地址”。用 `snprintf(buf, sizeof(buf), ...)` 强制截断并自动补 `\\0`，彻底封死越界！',
        explainEn: 'Buffer overflows happen when writing past a fixed array’s end into adjacent stack variables/return addresses. `snprintf` enforces `sizeof(buf)` and always null-terminates!',
        code: `#include <iostream>
#include <cstdio>
#include <cstdint>

void safeStoreUser(const char* untrusted) {
  char buf[8];
  // SAFE: writes at most 7 chars + '\\0', NEVER overflows stack frame!
  std::snprintf(buf, sizeof(buf), "%s", untrusted);
  std::cout << "Safely stored (max 7 chars): [" << buf << "]\\n";
}`,
        tokenNotes: [
          {
            token: 'sizeof(buf)',
            zh: '自动把数组总容量（8 字节）传给安全函数，预留最后 1 字节给 C 字符串结束符 `\\0`！',
            en: 'Passes the exact 8-byte buffer limit, reserving byte 8 for the terminating `\\0`.',
          },
        ],
        trapZh: 'C 字符串永远要多留 1 字节给末尾隐藏的 `\\0`！`char buf[8]` 最多只能安全放 7 个可见字符。',
        trapEn: 'C-strings always need 1 extra byte for `\\0`! `char buf[8]` safely holds at most 7 visible characters.',
      },
      {
        stepTitleZh: '第 2 步：手写 O(log e) 快速模幂，完成 RSA 加密与解密！',
        stepTitleEn: 'Step 2: Write O(log e) Fast Modular Exponentiation & Run RSA!',
        explainZh: 'RSA 加密公式是 C = M^e mod n，解密是 M = C^d mod n。直接算 M^e 早就 64 位溢出了！用“平方求幂 + 每步取模”只需 log₂(e) 步就精准算出答案！',
        explainEn: 'Computing M^e directly overflows 64-bit integers instantly! Repeated squaring with `% mod` at every step computes M^e mod n in O(log e) time without overflow.',
        code: `#include <iostream>
#include <cstdio>
#include <cstdint>

void safeStoreUser(const char* untrusted) {
  char buf[8];
  std::snprintf(buf, sizeof(buf), "%s", untrusted);
  std::cout << "Safely stored (max 7 chars): [" << buf << "]\\n";
}

// Fast modular exponentiation: computes (base^exp) % mod in O(log exp)
std::uint64_t modPow(std::uint64_t base, std::uint64_t exp, std::uint64_t mod) {
  std::uint64_t result = 1;
  base %= mod;
  while (exp > 0) {
    if (exp & 1) result = (result * base) % mod; // odd bit -> multiply in
    base = (base * base) % mod;                  // square base
    exp >>= 1;                                   // divide exponent by 2
  }
  return result;
}

int main() {
  safeStoreUser("AAAAAAAAAAAAAAAAAAAA"); // Truncated safely, zero overflow!

  // Toy RSA keys: p=11, q=13 -> n=143, phi=120, e=7, d=103 (7*103 ≡ 1 mod 120)
  std::uint64_t n = 143, e = 7, d = 103;
  std::uint64_t msg = 42;
  std::uint64_t cipher = modPow(msg, e, n);
  std::uint64_t plain  = modPow(cipher, d, n);

  std::cout << "RSA msg=" << msg << " -> cipher=" << cipher
            << " -> decrypted=" << plain << "\\n";
  return 0;
}`,
        tokenNotes: [
          {
            token: 'exp & 1 / exp >>= 1',
            zh: '位运算小技巧：`exp & 1` 检查当前二进制最低位是不是 1（奇数），`exp >>= 1` 相当于整数除以 2！',
            en: 'Bitwise ops: `exp & 1` tests if `exp` is odd; `exp >>= 1` divides `exp` by 2.',
          },
        ],
        terminalOutput: `$ g++ -std=c++11 -Wall safe_buffer_rsa.cpp -o safe_buffer_rsa
$ ./safe_buffer_rsa
Safely stored (max 7 chars): [AAAAAAA]
RSA msg=42 -> cipher=81 -> decrypted=42`,
      },
    ],
  },
};
