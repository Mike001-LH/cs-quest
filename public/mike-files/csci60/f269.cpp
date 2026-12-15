#include "giterator.h"

// === 构造函数 ===

GIterator::GIterator(Node* p, Node* f) {
    // TODO: 初始化两个指针
    // currentPass = ?
    // currentFail = ?
}

// === 迭代器操作 ===

bool GIterator::operator!=(const GIterator& rhs) const {
    // TODO: 不等于比较
    // 两个迭代器相同当且仅当：
    // - currentPass指向相同内存地址 AND
    // - currentFail指向相同内存地址
    // 
    // 因此不相等时返回true

}

int GIterator::operator*() const {
    // TODO: 解引用运算符 - 返回当前元素的值
    // 
    // 这是最复杂的！你需要处理以下情况：
    //
    // 情况1: 两个指针都为nullptr
    //   → 这表示end()迭代器，不应该被解引用
    //   → 但题目没有要求检查，所以不用处理
    //
    // 情况2: currentPass为nullptr，currentFail非nullptr
    //   → 返回 currentFail->get_data()
    //
    // 情况3: currentFail为nullptr，currentPass非nullptr
    //   → 返回 currentPass->get_data()
    //
    // 情况4: 两个都非nullptr
    //   → 比较两个指向的值
    //   → 返回较大的那个（记住：链表从高到低排序）
    //   → int passVal = currentPass->get_data();
    //   → int failVal = currentFail->get_data();
    //   → return (passVal > failVal) ? passVal : failVal;

}

GIterator& GIterator::operator++() {
    // TODO: 前缀递增 - 移动到下一个元素
    // 
    // 这也很复杂！逻辑与operator*类似：
    //
    // 情况1: currentPass为nullptr，currentFail非nullptr
    //   → currentFail = currentFail->get_link();
    //
    // 情况2: currentFail为nullptr，currentPass非nullptr
    //   → currentPass = currentPass->get_link();
    //
    // 情况3: 两个都非nullptr
    //   → 比较两个值，推进指向较大值的指针
    //   → if (currentPass->get_data() > currentFail->get_data()) {
    //       currentPass = currentPass->get_link();
    //     } else {
    //       currentFail = currentFail->get_link();
    //     }
    //
    // 返回 *this

}

// === 额外学分（可选）===

// 如果你要实现后缀递增：
// GIterator GIterator::operator++(int) {
//     GIterator temp = *this;  // 保存当前状态
//     ++(*this);               // 调用前缀版本
//     return temp;             // 返回修改前的副本
// }

// 其他比较运算符也类似...