#include "grade.h"
#include <algorithm>

// === 构造函数和析构函数 ===

Grade::Grade() : headPass(nullptr), tailPass(nullptr), nPass(0), headFail(nullptr), tailFail(nullptr), nFail(0) {
    // TODO: 初始化所有成员变量为空/0
    // headPass = ?
    // tailPass = ?
    // nPass = ?
    // headFail = ?
    // tailFail = ?
    // nFail = ?
    // ✅ 已通过初始化列表完成！

}

Grade::Grade(const Grade& rhs) : headPass(nullptr), tailPass(nullptr), nPass(0), headFail(nullptr), tailFail(nullptr), nFail(0) {
    // TODO: 深拷贝构造函数
    // 1. 先调用默认构造函数初始化当前对象（或在这里直接初始化所有成员）
    // 2. 遍历rhs的及格链表，依次插入所有成绩
    // 3. 遍历rhs的不及格链表，依次插入所有成绩
    // 
    // 注意：使用insert()函数来插入，这样可以复用排序逻辑
    // 时间复杂度应该是O(n)

    // ✅ 关键修复：添加了初始化列表！
    Node* curr = rhs.headPass;
    while (curr != nullptr) {
        insert(curr->get_data());
        curr = curr->get_link();
    }
    curr = rhs.headFail;
    while (curr != nullptr) {
        insert(curr->get_data());
        curr = curr->get_link();
    }
}

Grade::~Grade() {
    // TODO: 析构函数 - 释放所有内存
    // 1. 调用list_clear()清空及格链表
    // 2. 调用list_clear()清空不及格链表
    // 3. 重置所有成员变量为默认值
    Node::list_clear(headPass);
    Node::list_clear(headFail);
    headPass = nullptr;
    tailPass = nullptr;
    nPass = 0;
    headFail = nullptr;
    tailFail = nullptr;
    nFail = 0;
}

// === 修改函数 ===

void Grade::insert(int score) {
    // TODO: 插入一个新成绩，保持排序顺序
    // 1. 检查score是否在有效范围内（建议0-100）
    // 2. 如果score >= 70，调用 Node::list_insert_sorted(headPass, tailPass, score)
    //    并递增nPass
    // 3. 如果score < 70，调用 Node::list_insert_sorted(headFail, tailFail, score)
    //    并递增nFail
    if (score >= 0 && score <= 100) {
        if (score >= 70) {
            Node::list_insert_sorted(headPass, tailPass, score);//
            nPass++;
        }
        else {
            Node::list_insert_sorted(headFail, tailFail, score);
            nFail++;
        }
    }
}

Grade& Grade::operator=(const Grade& rhs) {
    // TODO: 赋值运算符 - 深拷贝
    // 1. 检查自赋值（this == &rhs）
    // 2. 如果不是自赋值：
    //    a. 释放当前对象的所有内存（调用list_clear）
    //    b. 初始化成员变量为空
    //    c. 复制rhs的所有成绩（遍历链表并插入）
    // 3. 返回 *this

    // ✅ 关键修复：
    // 问题1：原代码直接删除节点然后遍历rhs修改它的指针（错误！不能修改const对象）
    // 问题2：重复递增nPass和nFail（insert()已经做了）
    // 解决方案：使用Node::list_clear()，只读取rhs，不修改它

    if (this == &rhs) {
        return *this;
    }

    // ✅ 改为使用list_clear()
    Node::list_clear(headPass);
    Node::list_clear(headFail);

    headPass = nullptr;
    tailPass = nullptr;
    nPass = 0;
    headFail = nullptr;
    tailFail = nullptr;
    nFail = 0;

    // ✅ 关键改进：遍历rhs时不修改它，只读取数据
    // insert()会自动处理递增nPass/nFail
    Node* curr = rhs.headPass;
    while (curr != nullptr) {
        insert(curr->get_data());
        curr = curr->get_link();
    }

    curr = rhs.headFail;
    while (curr != nullptr) {
        insert(curr->get_data());
        curr = curr->get_link();
    }

    return *this;
}

// === 访问函数 ===

int Grade::min() const {
    // TODO: 返回所有成绩中的最小值
    // 提示：使用Node::list_min()对两个链表都调用
    //      然后返回两个结果中较小的那个
    // 注意：需要处理某个链表为空的情况
    int minPass = Node::list_min(headPass);
    int minFail = Node::list_min(headFail);

    if (headPass == nullptr) return minFail;
    if (headFail == nullptr) return minPass;
    return std::min(minPass, minFail);
}

int Grade::max() const {
    // TODO: 返回所有成绩中的最大值
    // 提示：使用Node::list_max()对两个链表都调用
    //      然后返回两个结果中较大的那个
    // 注意：需要处理某个链表为空的情况
    int maxPass = Node::list_max(headPass);
    int maxFail = Node::list_max(headFail);

    if (headPass == nullptr) return maxFail;
    if (headFail == nullptr) return maxPass;
    return std::max(maxPass, maxFail);
}

// === 迭代器支持 ===

GIterator Grade::begin() const {
    // TODO: 返回指向第一个元素的迭代器
    // 创建一个GIterator，初始化为指向两个链表的头部
    // return GIterator(?, ?);
    return GIterator(headPass, headFail);
}

GIterator Grade::end() const {
    // TODO: 返回超过末尾的迭代器
    // 创建一个GIterator，两个指针都为nullptr
    // return GIterator(?, ?);
    return GIterator(nullptr, nullptr);
}

// === 友元函数 ===

ostream& operator<<(ostream& out, const Grade& g) {
    // TODO: 实现流插入运算符
    // 输出格式：
    // "Pass: " + 及格成绩列表（逗号分隔，最后也要逗号） + "\n"
    // "Fail: " + 不及格成绩列表（逗号分隔，最后也要逗号） + "\n"
    //
    // 示例输出：
    // Pass: 92, 88, 78,
    // Fail: 65, 55,
    //
    // 即使某个列表为空，仍要输出标签
    // 
    // 提示：遍历每个链表，使用Node的get_data()和get_link()
    out << "Pass: ";
    Node* curr = g.headPass;
    while (curr != nullptr) {
        out << curr->get_data() << ", ";
        curr = curr->get_link();
    }
    out << "\n";

    out << "Fail: ";
    curr = g.headFail;
    while (curr != nullptr) {
        out << curr->get_data() << ", ";
        curr = curr->get_link();
    }
    out << "\n";

    return out;
}