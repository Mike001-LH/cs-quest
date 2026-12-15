/*
====================================================================
CSCI 60 综合考试题目集合
====================================================================
难度：Medium 到 Hard
涵盖范围：Lab 8-10（模板、链表、迭代器）
====================================================================
*/

// ============================================================
// 题目 1：模板容器 + Big Three
// ============================================================

/*
【题目描述】

实现一个名为 DynamicBag<T> 的模板类，要求：

1. 该类使用动态数组存储 T 类型的元素
2. 初始容量为 10，当容量不足时自动扩容（扩大为原来的 2 倍）
3. 必须实现完整的 Big Three：拷贝构造、赋值运算符、析构函数
4. 实现以下成员函数：
   - void add(const T& item)：添加元素
   - T get(int index) const：获取指定位置的元素
   - int size() const：获取当前元素个数
   - int capacity() const：获取当前容量
   - void clear()：清空所有元素

【示例代码】
DynamicBag<int> bag1;
bag1.add(1);
bag1.add(2);
bag1.add(3);

DynamicBag<int> bag2 = bag1;  // 调用拷贝构造
bag2.add(4);

DynamicBag<string> str_bag;
str_bag.add("hello");
str_bag.add("world");

cout << "Size: " << bag1.size() << ", Capacity: " << bag1.capacity() << endl;

【提示】
- 注意深拷贝和浅拷贝的区别
- resize() 时要保留原有元素
- 自赋值检查不要忘！

*/

template <typename T>
class DynamicBag {
public:
    // TODO: 构造函数
    DynamicBag(int initial_capacity = 10) {
        capacity_ = initial_capacity;
        size_ = 0;
		items = new T[capacity_];//T[capacity_]的T是类型，就像int[capacity]一样
    }

    // TODO: 拷贝构造函数
    DynamicBag(const DynamicBag& other) {
        capacity_ = other.capacity_;
		size_ = other.size_;
        items = new T[capacity_];
        for (int i = 0; i < size_; i++) {
			items[i] = other.items[i];
        }
    }

    // TODO: 赋值运算符
    DynamicBag& operator=(const DynamicBag& other) {
        if (this == &other) {
            return *this;
        }
		delete[] items;//复制前要释放原有内存
		capacity_ = other.capacity_;
        size_ = other.size_;
		items = new T[capacity_];
		for (int i = 0; i < size_; i++) {
            items[i] = other.items[i];
        }
		return *this;
    }

    // TODO: 析构函数
    ~DynamicBag() {
        delete[] items;
    }

    // TODO: 添加元素
    void add(const T& item) {
        if (size_ >= capacity_) {
            resize();
        }
        items[size_] = item;
        size_++;
    }

    // TODO: 获取元素
    T get(int index) const {
        if (index < 0 || index >= size_) {
            throw out_of_range("Index out of range");
        }
		return items[index];
    }

    // TODO: 获取大小
    int size() const {
        return size_;
    }

    // TODO: 获取容量
    int capacity() const {
        return capacity_;
    }

    // TODO: 清空
    void clear() {
        delete[] items;
        capacity_ = 10;
		size_ = 0;
		items = new T[capacity_];//由于是清空而不是析构，所以要重新分配内存
    }

private:
    T* items;
    int capacity_;
    int size_;

    // TODO: 辅助函数：扩容
    void resize() {
        capacity_ *= 2;
		T* new_items = new T[capacity_];
        for (int i = 0; i < size_; i++) {
            new_items[i] = items[i];
        }
		delete[] items;//如果要删除数组，格式为delete[] 数组名;//其他类型的删除则为delete 指针名;
        items = new_items;
    }
};

// ============================================================
// 题目 2：模板链表 + 迭代器
// ============================================================

/*
【题目描述】

实现一个模板链表 TemplateLinkedList<T> 和对应的迭代器
TemplateIterator<T>，要求：

1. 节点类 TemplateNode<T>：
   - 构造函数：TemplateNode(T data, TemplateNode<T>* link = nullptr)
   - const 访问器：const T& data() const 和 TemplateNode<T>* link() const
   - 修改器：set_data(const T& newdata) 和 set_link(TemplateNode<T>* newlink)

2. 链表类 TemplateLinkedList<T>：
   - 构造函数和析构函数（需要释放所有节点！）
   - void push_front(const T& value)：前插
   - void push_back(const T& value)：后插
   - T pop_front()：前删，返回删除的值
   - TemplateIterator<T> begin() const：返回开始迭代器
   - TemplateIterator<T> end() const：返回结束迭代器
   - int size() const：返回链表大小

3. 迭代器类 TemplateIterator<T>：
   - 构造函数：TemplateIterator(TemplateNode<T>* start)
   - const T& operator*() const：解引用
   - TemplateIterator& operator++()：前置++
   - TemplateIterator operator++(int)：后置++
   - bool operator==(const TemplateIterator& other) const
   - bool operator!=(const TemplateIterator& other) const

【示例代码】
TemplateLinkedList<int> list;
list.push_back(10);
list.push_back(20);
list.push_back(30);
list.push_front(5);

// 用迭代器遍历
for (auto it = list.begin(); it != list.end(); ++it) {
    cout << *it << " ";  // 输出：5 10 20 30
}

int first = list.pop_front();  // 获得 5
cout << "Removed: " << first << endl;

【提示】
- 链表销毁时要依次 delete 所有节点
- push_back 时要正确处理 tail 指针
- 迭代器的后置++要返回修改前的拷贝

*/

template <typename T>
class TemplateNode {
public:
    // TODO: 构造函数
    TemplateNode(T data, TemplateNode<T>* link = nullptr) : data_(data), link_(link) {

    }

    // TODO: const 访问器
    const T& data() const {
        return data_;
    }

    TemplateNode<T>* link() const {
        return link_;
    }

    // TODO: 修改器
    void set_data(const T& newdata) {
        data_ = newdata;
    }

    void set_link(TemplateNode<T>* newlink) {
        link_ = newlink;
    }

private:
    T data_;
    TemplateNode<T>* link_;
};

template <typename T>
class TemplateIterator;  // 前向声明

template <typename T>
class TemplateLinkedList {
public:
    // TODO: 构造函数
    TemplateLinkedList() : head(nullptr), tail(nullptr), size_(0) {

    }

    // TODO: 析构函数
    ~TemplateLinkedList() {
        while (head != nullptr) {
            TemplateNode<T>* temp = head;
			head = head->link();
			delete temp;
        }
		tail = nullptr;//删除所有节点后，tail也要置为空，以防万一
		size_ = 0;//删除所有节点后，size也要置为0，以防万一
    }

    // TODO: 前插
    void push_front(const T& value) {
		TemplateNode<T>* new_node = new TemplateNode<T>(value, head);//调用上面写好的TemplateNode构造函数创建新节点
		head = new_node;//更新head指针指向新节点
        if (tail == nullptr) {
            tail = head;
        }
        size_++;
    }

    // TODO: 后插
    void push_back(const T& value) {
		TemplateNode<T>* new_node = new TemplateNode<T>(value);//没有写link参数，那么新节点默认是nullptr
        if (tail) {
            tail->set_link(new_node);
        } else {
            head = new_node;
        }
        tail = new_node;
        size_++;
    }

    // TODO: 前删
    T pop_front() {
        if (head == nullptr) {
			throw out_of_range("List is empty");
        }
        TemplateNode<T>* temp = head;
		T value = head->data();
        head = head->link();
        delete temp;
		size_--;
        if (head == nullptr) {
            tail = nullptr;
		}
		return value;
    }

    // TODO: 返回迭代器
    TemplateIterator<T> begin() const {
        return TemplateIterator<T>(head);
    }

    TemplateIterator<T> end() const {
		return TemplateIterator<T>(nullptr);
    }

    // TODO: 获取大小
    int size() const {
		return size_;
    }

private:
    TemplateNode<T>* head;
    TemplateNode<T>* tail;
    int size_;

	friend class TemplateIterator<T>;//让迭代器类成为友元类，以便访问私有成员
};

template <typename T>
class TemplateIterator {
public:
    // TODO: 构造函数
    TemplateIterator(TemplateNode<T>* start) : current(start) {

    }

    // TODO: 解引用
    const T& operator*() const {
		return current->data();
    }

    // TODO: 前置++
	TemplateIterator& operator++() {//作用是让current指向下一个节点
		current = current->link();
		return *this;
    }

    // TODO: 后置++
    TemplateIterator operator++(int) {
        TemplateIterator temp = *this;
		++(*this);
		return temp;
    }

    // TODO: 比较
    bool operator==(const TemplateIterator& other) const {
        return current == other.current;
    }

    bool operator!=(const TemplateIterator& other) const {
        return current != other.current;
    }

private:
    TemplateNode<T>* current;
};

// ============================================================
// 题目 3：特殊迭代器 - FilterIterator
// ============================================================

/*
【题目描述】

实现一个过滤迭代器 FilterIterator<T, Predicate>，可以在遍历链表时
只访问满足条件的元素。

要求：

1. 模板参数：
   - T：元素类型
   - Predicate：判断条件（可以是函数指针或 lambda）

2. 构造函数：
   FilterIterator(TemplateNode<T>* start, TemplateNode<T>* end,
                  Predicate p)
   - 初始化时自动跳到第一个满足条件的节点

3. 成员函数：
   - const T& operator*() const：解引用（保证当前节点满足条件）
   - FilterIterator& operator++()：跳到下一个满足条件的节点
   - bool operator!=(const FilterIterator& rhs) const：比较

【示例代码】

TemplateLinkedList<int> list;
list.push_back(1);
list.push_back(2);
list.push_back(3);
list.push_back(4);
list.push_back(5);

// 使用 lambda 作为过滤条件
auto is_even = [](int x) { return x % 2 == 0; };

// 遍历所有偶数
for (FilterIterator<int, decltype(is_even)> it(list.begin(),
                                                 list.end(),
                                                 is_even);
     it != FilterIterator<int, decltype(is_even)>(nullptr, nullptr, is_even);
     ++it) {
    cout << *it << " ";  // 输出：2 4
}

或者更简单地（如果支持 auto）：
auto is_odd = [](int x) { return x % 2 != 0; };
// 遍历所有奇数：1 3 5

【提示】
- skip_invalid() 帮助函数应该跳过所有不满足条件的节点
- 迭代器到达 end_ 时停止

*/

template <typename T, typename Predicate>
class FilterIterator {
public:
    // TODO: 构造函数
    FilterIterator(TemplateNode<T>* start, TemplateNode<T>* end,
        Predicate p) : current(start), end_(end), pred(p){
		skip_invalid();
    }

    // TODO: 解引用
    const T& operator*() const {
        if (current == nullptr) {
            throw out_of_range("Dereferencing end iterator");
		}
		return current->data();
    }

    // TODO: 前置++
    FilterIterator& operator++() {
        if (current == end_) {
			return *this;
        }
        current = current->link();      // ← 移动到下一个
        skip_invalid();                 // ← 跳到下一个满足条件的
        return *this;
    }

    // TODO: 比较
    bool operator!=(const FilterIterator& rhs) const {
        return current != rhs.current;
    }

private:
    TemplateNode<T>* current;
    TemplateNode<T>* end_;
	Predicate pred; // 存储传入的判断条件

    // 跳过不满足条件的节点
    void skip_invalid() {
		while (current != end_ && !pred(current->data())) {//!pred(current->data())表示当前节点的数据不满足条件
            current = current->link();
		}
    }
};

// ============================================================
// 题目 4：特殊迭代器 - ConstIterator（禁止修改）
// ============================================================

/*
【题目描述】

实现一个只读迭代器 ConstIterator，它不允许修改链表中的元素。

要求：

1. 构造函数：ConstIterator(TemplateNode<int>* p)

2. 成员函数：
   - const int operator*() const：解引用（返回 const，禁止修改）
   - ConstIterator& operator++()：前置++
   - bool operator==(const ConstIterator& rhs) const
   - bool operator!=(const ConstIterator& rhs) const

3. 特别要求：
   - 不能通过迭代器修改元素值
   - 可以与普通迭代器进行比较

【示例代码】
TemplateLinkedList<int> list;
list.push_back(10);
list.push_back(20);

const TemplateLinkedList<int>& const_list = list;

// 使用只读迭代器
for (ConstIterator it = const_list.begin(); it != const_list.end(); ++it) {
    cout << *it << " ";  // 可以读
    // *it = 100;        // ❌ 编译错误！禁止修改
}

*/

class ConstIterator {
public:
    // TODO: 构造函数
    ConstIterator(TemplateNode<int>* p) : current(p) {

    }

    // TODO: 解引用（返回 const，禁止修改）
    const int operator*() const {
        if (current == nullptr) {
            throw out_of_range("Dereferencing end iterator");
		}
		return current->data();
    }

    // TODO: 前置++
    ConstIterator& operator++() {
        current = current->link();
		return *this;
    }

    // TODO: 相等比较
    bool operator==(const ConstIterator& rhs) const {
        return current == rhs.current;
    }

    // TODO: 不相等比较
    bool operator!=(const ConstIterator& rhs) const {
        return current != rhs.current;
    }

private:
    TemplateNode<int>* current;
};

// ============================================================
// 题目 5：综合难题 - 双数据结构管理
// ============================================================

/*
【题目描述】

实现一个 PairContainer 类，同时维护两个链表：
- 一个存储偶数（even_list）
- 一个存储奇数（odd_list）

要求：

1. 构造函数和析构函数

2. void add(int value)：
   - 如果是偶数，加到 even_list
   - 如果是奇数，加到 odd_list

3. 迭代器支持：
   - TemplateIterator<int> begin_even() const
   - TemplateIterator<int> end_even() const
   - TemplateIterator<int> begin_odd() const
   - TemplateIterator<int> end_odd() const

4. 信息获取：
   - int even_count() const：偶数个数
   - int odd_count() const：奇数个数
   - int total_count() const：总数
   - void display_even()：显示所有偶数
   - void display_odd()：显示所有奇数

【示例代码】
PairContainer container;
container.add(1);
container.add(2);
container.add(3);
container.add(4);
container.add(5);

cout << "偶数个数: " << container.even_count() << endl;  // 2
cout << "奇数个数: " << container.odd_count() << endl;   // 3

cout << "偶数: ";
container.display_even();  // 2 4

cout << "奇数: ";
container.display_odd();   // 1 3 5

【提示】
- 需要两个 TemplateLinkedList<int>
- add() 时根据奇偶性判断添加到哪个链表
- 记得在析构函数中清理两个链表

*/

class PairContainer {
public:
    // 构造函数
    PairContainer() {
    }

    // 析构函数
    ~PairContainer() {
    }

    // 添加元素（自动分类到偶数或奇数链表）
    void add(int value) {
        if (value % 2 == 0) {
            even_list.push_back(value);
        }
        else {
            odd_list.push_back(value);
        }
    }

    // 偶数链表迭代器
    TemplateIterator<int> begin_even() const {
        return even_list.begin();
    }

    TemplateIterator<int> end_even() const {
        return even_list.end();
    }

    // 奇数链表迭代器
    TemplateIterator<int> begin_odd() const {
        return odd_list.begin();
    }

    TemplateIterator<int> end_odd() const {
        return odd_list.end();
    }

    // 计数函数
    int even_count() const {
        return even_list.size();
    }

    int odd_count() const {
        return odd_list.size();
    }

    int total_count() const {
        return even_list.size() + odd_list.size();
    }

    // 显示函数
    void display_even() const {
        for (auto it = begin_even(); it != end_even(); ++it) {
            cout << *it << " ";
        }
        cout << endl;
    }

    void display_odd() const {
        for (auto it = begin_odd(); it != end_odd(); ++it) {
            cout << *it << " ";
        }
        cout << endl;
    }

private:
    TemplateLinkedList<int> even_list;
    TemplateLinkedList<int> odd_list;
};


// ============================================================
// 题目 6：挑战题 - 自定义类存储在链表中
// ============================================================

/*
【题目描述】

定义一个 Student 类，然后使用之前实现的 TemplateLinkedList<T>
来存储学生对象。

1. Student 类：
   - 私有成员：int id, string name, double gpa
   - 构造函数：Student(int id = 0, string name = "", double gpa = 0.0)
   - 访问器：int get_id() const, string get_name() const, double get_gpa() const
   - 修改器：void set_gpa(double new_gpa)
   - 打印：void display() const（输出格式：ID Name GPA）
   - 运算符：bool operator>(const Student& other) const（按 GPA 比较）

2. 使用 TemplateLinkedList<Student> 创建学生链表

3. 实现以下功能：
   - 添加学生
   - 按照 GPA 从高到低显示所有学生
   - 查找特定学生（按 ID）
   - 更新学生 GPA

【示例代码】
TemplateLinkedList<Student> students;

Student s1(1, "Alice", 3.5);
Student s2(2, "Bob", 3.8);
Student s3(3, "Charlie", 3.2);

students.push_back(s1);
students.push_back(s2);
students.push_back(s3);

// 显示所有学生
cout << "所有学生：" << endl;
for (auto it = students.begin(); it != students.end(); ++it) {
    (*it).display();  // 注意：需要通过迭代器调用成员函数
}

【提示】
- 自定义类也可以存储在模板容器中
- 需要确保 Student 的构造函数正确
- 迭代器解引用后是对象引用，可以调用成员函数

*/

class Student {
public:
    // TODO: 构造函数
    Student(int id = 0, string name = "", double gpa = 0.0) : id(id), name(name), gpa(gpa) {}

    // TODO: 访问器
    int get_id() const {
		return id;
    }

    string get_name() const {
		return name;
    }

    double get_gpa() const {
		return gpa;
    }

    // TODO: 修改器
    void set_gpa(double new_gpa) {
        gpa = new_gpa;
    }

    // TODO: 显示函数
    void display() const {
        cout << "ID: " << id << " Name: " << name << " GPA: " << gpa << endl;
    }

    // TODO: 比较运算符
    bool operator>(const Student& other) const {
        return gpa > other.gpa;
    }

private:
    int id;
    string name;
    double gpa;
};

// ============================================================
// 答题说明
// ============================================================

/*
【答题步骤】

1. 仔细阅读题目要求和示例代码
2. 理清思路（画图、列清单）
3. 从构造函数开始实现
4. 实现核心功能（如链表的 push/pop）
5. 实现迭代器
6. 测试你的代码

【常见错误检查清单】

□ 是否实现了完整的 Big Three（拷贝构造、赋值、析构）？
□ 动态内存是否正确释放？是否有内存泄漏？
□ push_back 时 tail 指针是否正确更新？
□ pop_front 时是否处理了空链表的情况？
□ 迭代器的后置++ 是否返回修改前的拷贝？
□ const 限定符是否正确使用？
□ 自赋值检查是否添加？
□ 边界情况是否处理（如 size=0, capacity满等）？

【时间分配建议】

题目 1（DynamicBag）：20 分钟
题目 2（模板链表）：25 分钟
题目 3（FilterIterator）：15 分钟
题目 4（ConstIterator）：10 分钟
题目 5（PairContainer）：20 分钟
题目 6（Student 链表）：15 分钟

祝你考试顺利！加油！💪
*/