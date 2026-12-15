#include <iostream>
#include <vector>
#include <list>
#include <deque>
#include <string>
#include <algorithm>

using namespace std;

// ============================================================================
// 第一部分：基础Iterator用法
// ============================================================================

void example1_basic_usage() {
    cout << "\n=== 例子1：基础Iterator遍历 ===" << endl;

    vector<int> v = { 10, 20, 30, 40, 50 };

    // 方式1：使用Iterator显式遍历
    cout << "方式1 - 显式Iterator：";
    for (auto it = v.begin(); it != v.end(); ++it) {
        cout << *it << " ";
    }
    cout << endl;

    // 方式2：范围for（实际上也是用Iterator实现的）
    cout << "方式2 - 范围for：";
    for (auto val : v) {
        cout << val << " ";
    }
    cout << endl;

    // 方式3：反向遍历
    cout << "方式3 - 反向Iterator：";
    for (auto it = v.rbegin(); it != v.rend(); ++it) {
        cout << *it << " ";
    }
    cout << endl;
}

// ============================================================================
// 第二部分：Iterator失效问题 - 这很重要！
// ============================================================================

void example2_iterator_invalidation() {
    cout << "\n=== 例子2：Iterator失效问题 ===" << endl;

    // 场景：删除容器中的偶数
    cout << "\n---删除偶数的错误方式---" << endl;
    vector<int> v_wrong = { 1, 2, 3, 4, 5, 6 };
    cout << "原始：";
    for (auto x : v_wrong) cout << x << " ";
    cout << endl;

    // 错误做法：会跳过元素
    // （为了安全，这里不演示会导致段错误的代码）
    cout << "（不演示会导致段错误的错误方式，直接看正确方式）" << endl;

    // 正确做法
    cout << "\n---删除偶数的正确方式---" << endl;
    vector<int> v_correct = { 1, 2, 3, 4, 5, 6 };
    cout << "原始：";
    for (auto x : v_correct) cout << x << " ";
    cout << endl;

    // 正确做法：erase返回下一个有效的Iterator
    for (auto it = v_correct.begin(); it != v_correct.end(); ) {
        if (*it % 2 == 0) {
            it = v_correct.erase(it);  // erase返回指向下一个元素的Iterator
        }
        else {
            ++it;
        }
    }
    cout << "正确结果：";
    for (auto x : v_correct) cout << x << " ";
    cout << endl;

    // list也有相同问题，但处理方式相同
    cout << "\n---list中删除偶数---" << endl;
    list<int> lst = { 1, 2, 3, 4, 5, 6 };
    cout << "原始：";
    for (auto x : lst) cout << x << " ";
    cout << endl;

    for (auto it = lst.begin(); it != lst.end(); ) {
        if (*it % 2 == 0) {
            it = lst.erase(it);  // 相同的方法，也返回下一个有效Iterator
        }
        else {
            ++it;
        }
    }
    cout << "结果：";
    for (auto x : lst) cout << x << " ";
    cout << endl;
}

// ============================================================================
// 第三部分：不同容器的Iterator性能差异
// ============================================================================

void example3_container_differences() {
    cout << "\n=== 例子3：不同容器的Iterator特性 ===" << endl;

    // vector: Random Access Iterator
    {
        cout << "\n--- vector (随机访问) ---" << endl;
        vector<int> v = { 1, 2, 3, 4, 5 };
        auto it = v.begin();

        cout << "*it = " << *it << endl;           // 解引用
        cout << "it[2] = " << it[2] << endl;       // 下标访问 ✓
        cout << "*(it + 3) = " << *(it + 3) << endl; // 随机访问 ✓

        it += 2;  // 可以直接+=
        cout << "加2后，*it = " << *it << endl;
    }

    // list: Bidirectional Iterator
    {
        cout << "\n--- list (双向，不支持随机访问) ---" << endl;
        list<int> lst = { 1, 2, 3, 4, 5 };
        auto it = lst.begin();

        cout << "*it = " << *it << endl;           // 解引用
        // cout << "it[2] = " << it[2] << endl;   // 错误！list不支持下标
        // it += 2;                                // 错误！list不支持+=

        ++it;  // 只能++
        --it;  // 可以--（双向的特点）
        cout << "支持++和--" << endl;
        cout << "*it = " << *it << endl;
    }

    // deque: Random Access Iterator
    {
        cout << "\n--- deque (随机访问，像vector) ---" << endl;
        deque<int> dq = { 1, 2, 3, 4, 5 };
        auto it = dq.begin();

        cout << "it[1] = " << it[1] << endl;       // ✓ 支持下标
        it += 2;                                    // ✓ 支持+=
        cout << "加2后，*it = " << *it << endl;
    }
}

// ============================================================================
// 第四部分：Iterator与STL算法
// ============================================================================

void example4_stl_algorithms() {
    cout << "\n=== 例子4：Iterator与STL算法 ===" << endl;

    vector<int> v = { 5, 2, 8, 1, 9, 3 };

    // 查找
    cout << "\n--- std::find ---" << endl;
    auto it = find(v.begin(), v.end(), 8);
    if (it != v.end()) {
        cout << "找到8，位置距离begin: " << (it - v.begin()) << endl;
    }

    // 条件查找
    cout << "\n--- std::find_if ---" << endl;
    auto it2 = find_if(v.begin(), v.end(), [](int x) {
        return x > 5;  // 找第一个大于5的
        });
    if (it2 != v.end()) {
        cout << "第一个大于5的数是: " << *it2 << endl;
    }

    // 排序
    cout << "\n--- std::sort ---" << endl;
    vector<int> v2 = v;  // 复制一份
    sort(v2.begin(), v2.end());
    cout << "排序后: ";
    for (auto x : v2) cout << x << " ";
    cout << endl;

    // 计数
    cout << "\n--- std::count ---" << endl;
    int cnt = count(v.begin(), v.end(), 3);
    cout << "3出现了 " << cnt << " 次" << endl;

    // 求和（需要#include <numeric>）
    cout << "\n--- 手动遍历求和 ---" << endl;
    int sum = 0;
    for (auto it = v.begin(); it != v.end(); ++it) {
        sum += *it;
    }
    cout << "总和: " << sum << endl;
}

// ============================================================================
// 第五部分：Const Iterator
// ============================================================================

void example5_const_iterator() {
    cout << "\n=== 例子5：Const Iterator ===" << endl;

    vector<int> v = { 1, 2, 3, 4, 5 };

    // 普通Iterator
    {
        auto it = v.begin();
        *it = 10;  // 可以修改
        cout << "修改后的v[0]: " << v[0] << endl;
    }

    // 显式const_iterator
    {
        vector<int>::const_iterator cit = v.begin();
        // *cit = 20;  // 错误！不能通过const_iterator修改
        cout << "const_iterator指向: " << *cit << endl;
    }

    // 用cbegin()获取const_iterator
    {
        auto cit = v.cbegin();  // 总是返回const_iterator
        cout << "cbegin()返回const_iterator，值为: " << *cit << endl;
    }

    // 常数容器自动返回const_iterator
    {
        const vector<int> cv = { 1, 2, 3, 4, 5 };
        auto it = cv.begin();  // 自动是const_iterator
        // *it = 100;  // 错误
        cout << "常数容器的begin()自动返回const_iterator" << endl;
    }
}

// ============================================================================
// 第六部分：反向Iterator
// ============================================================================

void example6_reverse_iterator() {
    cout << "\n=== 例子6：反向Iterator ===" << endl;

    vector<int> v = { 1, 2, 3, 4, 5 };

    cout << "正向遍历: ";
    for (auto it = v.begin(); it != v.end(); ++it) {
        cout << *it << " ";
    }
    cout << endl;

    cout << "反向遍历: ";
    for (auto it = v.rbegin(); it != v.rend(); ++it) {
        cout << *it << " ";
    }
    cout << endl;

    // 找到某个元素，从那里反向遍历
    cout << "\nfind + reverse：" << endl;
    auto it = find(v.begin(), v.end(), 3);
    if (it != v.end()) {
        cout << "从3开始反向遍历：";
        // 注意：不能直接用it创建reverse_iterator
        // 需要用advance或其他方法
        auto rit = vector<int>::reverse_iterator(it + 1);
        while (rit != v.rend()) {
            cout << *rit << " ";
            ++rit;
        }
        cout << endl;
    }
}

// ============================================================================
// 第七部分：自定义容器的Iterator实现
// ============================================================================

// 一个简单的动态数组类
template <typename T>
class SimpleArray {
private:
    T* data;
    int size;
    int capacity;

public:
    // 迭代器类定义
    class Iterator {
    private:
        T* ptr;

    public:
        // 构造函数
        Iterator(T* p = nullptr) : ptr(p) {}

        // 解引用操作符
        T& operator*() { return *ptr; }
        T* operator->() { return ptr; }

        // 前缀++
        Iterator& operator++() {
            ++ptr;
            return *this;
        }

        // 后缀++
        Iterator operator++(int) {
            Iterator tmp = *this;
            ++ptr;
            return tmp;
        }

        // 比较操作符
        bool operator==(const Iterator& other) const {
            return ptr == other.ptr;
        }

        bool operator!=(const Iterator& other) const {
            return ptr != other.ptr;
        }

        // 随机访问
        Iterator operator+(int n) const {
            return Iterator(ptr + n);
        }

        Iterator operator-(int n) const {
            return Iterator(ptr - n);
        }

        int operator-(const Iterator& other) const {
            return ptr - other.ptr;
        }

        Iterator& operator+=(int n) {
            ptr += n;
            return *this;
        }

        Iterator& operator-=(int n) {
            ptr -= n;
            return *this;
        }

        T& operator[](int n) {
            return *(ptr + n);
        }

        // 前缀--
        Iterator& operator--() {
            --ptr;
            return *this;
        }

        // 后缀--
        Iterator operator--(int) {
            Iterator tmp = *this;
            --ptr;
            return tmp;
        }
    };

public:
    SimpleArray(int cap = 10) : size(0), capacity(cap) {
        data = new T[capacity];
    }

    ~SimpleArray() {
        delete[] data;
    }

    void push_back(const T& val) {
        if (size >= capacity) {
            // 扩容
            capacity *= 2;
            T* newData = new T[capacity];
            for (int i = 0; i < size; i++) {
                newData[i] = data[i];
            }
            delete[] data;
            data = newData;
        }
        data[size++] = val;
    }

    // 获取begin和end迭代器
    Iterator begin() { return Iterator(data); }
    Iterator end() { return Iterator(data + size); }

    int getSize() const { return size; }
};

void example7_custom_iterator() {
    cout << "\n=== 例子7：自定义容器的Iterator ===" << endl;

    SimpleArray<int> arr;
    arr.push_back(10);
    arr.push_back(20);
    arr.push_back(30);
    arr.push_back(40);
    arr.push_back(50);

    // 用Iterator遍历
    cout << "遍历自定义容器：";
    for (auto it = arr.begin(); it != arr.end(); ++it) {
        cout << *it << " ";
    }
    cout << endl;

    // 用范围for遍历（需要begin/end）
    cout << "范围for遍历：";
    for (auto val : arr) {
        cout << val << " ";
    }
    cout << endl;

    // 随机访问
    auto it = arr.begin();
    cout << "it[2] = " << it[2] << endl;
    it += 2;
    cout << "加2后，*it = " << *it << endl;
}

// ============================================================================
// 第八部分：实际应用 - 过滤和变换
// ============================================================================

void example8_practical_use() {
    cout << "\n=== 例子8：实际应用 ===" << endl;

    vector<int> v = { 1, 2, 3, 4, 5, 6, 7, 8, 9, 10 };

    // 应用1：提取所有偶数
    cout << "提取偶数：";
    for (auto it = v.begin(); it != v.end(); ++it) {
        if (*it % 2 == 0) {
            cout << *it << " ";
        }
    }
    cout << endl;

    // 应用2：查找第一个大于5的数，打印它之后的所有数
    cout << "第一个>5的数之后：";
    auto it = find_if(v.begin(), v.end(), [](int x) { return x > 5; });
    if (it != v.end()) {
        ++it;  // 移到下一个
        for (; it != v.end(); ++it) {
            cout << *it << " ";
        }
    }
    cout << endl;

    // 应用3：从容器中删除所有小于5的数
    cout << "\n删除<5的数" << endl;
    cout << "删除前：";
    for (auto x : v) cout << x << " ";
    cout << endl;

    for (auto it = v.begin(); it != v.end(); ) {
        if (*it < 5) {
            it = v.erase(it);
        }
        else {
            ++it;
        }
    }

    cout << "删除后：";
    for (auto x : v) cout << x << " ";
    cout << endl;
}

// ============================================================================
// main函数
// ============================================================================

int main() {
    cout << "========================================" << endl;
    cout << "     Iterator 实战代码示例" << endl;
    cout << "========================================" << endl;

    example1_basic_usage();
    example2_iterator_invalidation();
    example3_container_differences();
    example4_stl_algorithms();
    example5_const_iterator();
    example6_reverse_iterator();
    example7_custom_iterator();
    example8_practical_use();

    cout << "\n========================================" << endl;
    cout << "完成！" << endl;
    cout << "========================================" << endl;

    return 0;
}