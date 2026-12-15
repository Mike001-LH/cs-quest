#include <iostream>
#include <stdexcept>   
using namespace std;

class Node {
public:
    Node(int data, Node* link = nullptr) : data_(data), link_(link) {}
    
    // Getters
    int Data() const { return data_; }
    Node* link() const { return link_; }
    Node* getLink() const { return link_; }  // 注意：link() 和 getLink() 功能重复
    
    // Setter - 修正版
    void setLink(Node* link) { link_ = link; }
    
private:
    int data_;
    Node* link_;
};

class LinkedList {
public:
    LinkedList() : head_(nullptr), size_(0), tail_(nullptr) {}

    void PushBack(int data) {
        Node* newNode = new Node(data);
        if (head_ == nullptr) {
            head_ = newNode;
            tail_ = newNode;
        } else {
            tail_->setLink(newNode);
            tail_ = newNode;
        }
        size_++;
    }

    void PopBack() {
        if (!head_) return; // List is empty

        if (head_ == tail_) {
            delete head_;
            head_ = nullptr;
            tail_ = nullptr;
        } else {
            Node* current = head_;
            while (current->getLink() != tail_) {
                current = current->getLink();
            }
            delete tail_;
            tail_ = current;
            tail_->setLink(nullptr);
        }
        size_--;
    }
    
    void PrintList() const {
        Node* current = head_;
        while (current) {
            cout << current->Data() << " ";
            current = current->link();
        }
        cout << endl;
    }

    int Size() const { return size_; }

    int Back() const {
        if (!tail_) throw runtime_error("List is empty");
        return tail_->Data();
    }

private:
    Node* head_;
    int size_;
    Node* tail_;
};

class Iterator {    
public:
    Iterator(Node* node) : current_(node) {}

    int operator*() const { return current_->Data(); }

    Iterator& operator++() {
        if (current_) current_ = current_->link();
        return *this;
    }

    bool operator!=(const Iterator& other) const {
        return current_ != other.current_;
    }
private:
    Node* current_;
};

class Stack {
public:
    Stack() : top_(nullptr) {}
    void Push(int data) {
        Node* newNode = new Node(data, top_);
        top_ = newNode;
    }
    void Pop() {
        if (top_!=nullptr) {
            Node* temp = top_;
            top_ = top_->link();
            delete temp;
        }
    }
    int Top() const {
        if (top_==nullptr) throw runtime_error("Stack is empty");
        return top_->Data();
    }
private:
    Node* top_;
};

class Queue {
public:
    Queue() : front_(nullptr), back_(nullptr) {}
    void Enqueue(int data) {//入队，在队尾添加元素
        Node* newNode = new Node(data);
        if (back_==nullptr) {
            front_ = newNode;
            back_ = newNode;
        } else {
            back_->setLink(newNode);
            back_ = newNode;
        }
    }
    void Dequeue() {//出队，从队头删除元素
        if (front_!=nullptr) {
            Node* temp = front_;
            front_ = front_->link();
            if (front_==nullptr) back_ = nullptr;
            delete temp;
        }
    }
    int Front() const {
        if (front_==nullptr) throw runtime_error("Queue is empty");
        return front_->Data();
    }
private:
    Node* front_;
    Node* back_;
};

class HashTable {
public:
    HashTable() {
        for (int i = 0; i < table_size_; ++i) {
            table_[i] = nullptr;//初始化哈希表的每个链表头指针为nullptr
        }
    }
    int HashFunction(int key) const {
        return key % table_size_;//简单的哈希函数，取模运算，返回索引
    }
    void Insert(int key) {
        int index = HashFunction(key);//调用哈希函数获取索引
        Node* newNode = new Node(key, table_[index]);//创建新节点，数据为key，table_[index]为哈希表数组对应哈希值的链表头指针
        table_[index] = newNode;//将数组对应索引位置的链表头指针指向新节点，实现插入操作
    }
    bool Search(int key) const {
        int index = HashFunction(key);//调用哈希函数，获取哈希值对应的索引
        Node* current = table_[index];//创建一个临时指针，用来遍历对应index值的链表
        while (current != nullptr) {
            if (current->Data() == key) return true;//找到匹配的key，返回true
            current = current->link();//继续遍历链表
        }
        return false;
    }
private:
    static const int table_size_ = 10;//哈希表大小
    Node* table_[table_size_];//哈希表数组，每个index存储一个链表的头指针
};
/*
HashTable diagram example:
Index: 0 | Head -> [10] -> [20] -> nullptr
Index: 1 | Head -> nullptr
Index: 2 | Head -> [32] -> nullptr
...
*/
class TreeNode {
public:
    TreeNode(int data) : data_(data), left_(nullptr), right_(nullptr) {}//构造函数，初始化节点数据和左右子节点指针
    int Data() const { return data_; }
    TreeNode* left() const { return left_; }
    TreeNode* right() const { return right_; }
    void setLeft(TreeNode* left) { left_ = left; }
    void setRight(TreeNode* right) { right_ = right; }
private:
    int data_;
    TreeNode* left_;
    TreeNode* right_;
};

class BinarySearchTree {
public:
    BinarySearchTree() : root_(nullptr) {}
    void Insert(int data) {
        root_ = InsertRec(root_, data);
    }
    bool Search(int data) const {
        return SearchRec(root_, data);
    }
    
private:
    TreeNode* InsertRec(TreeNode* node, int data) {//递归插入节点，node为当前节点，data为要插入的数据
        if (node == nullptr) {
            return new TreeNode(data);//如果当前节点为空，创建新节点并返回
        }
        if (data < node->Data()) {//如果data小于当前节点数据，递归插入到左子树
            node->setLeft(InsertRec(node->left(), data));
        } else {//否则递归插入到右子树
            node->setRight(InsertRec(node->right(), data));
        }
        return node;
    }
    bool SearchRec(TreeNode* node, int data) const {//递归搜索节点
        if (node == nullptr) return false;
        if (node->Data() == data) return true;
        if (data < node->Data()) {
            return SearchRec(node->left(), data);
        } else {
            return SearchRec(node->right(), data);
        }
    }
    TreeNode* root_;//二叉搜索树的根节点
};

//接下来是csci61的算法class部分

class Algorithm {
public:
    static int Factorial(int n) {
        if (n < 0) throw invalid_argument("Negative input for factorial");
        if (n == 0 || n == 1) return 1;
        return n * Factorial(n - 1);
    }
    static int Fibonacci(int n) {
        if (n < 0) throw invalid_argument("Negative input for Fibonacci");
        if (n == 0) return 0;
        if (n == 1) return 1;
        return Fibonacci(n - 1) + Fibonacci(n - 2);
    }
    static void BubbleSort(int arr[], int size) {
        for (int i = 0; i < size - 1; ++i) {
            for (int j = 0; j < size - i - 1; ++j) {
                if (arr[j] > arr[j + 1]) {
                    swap(arr[j], arr[j + 1]);
                }
            }
        }
    }

};

int main() {
    LinkedList list;
    list.PushBack(10);
    list.PushBack(20);
    list.PushBack(30);
    
    cout << "List contents: ";
    list.PrintList();
    
    cout << "List size: " << list.Size() << endl;
    cout << "Last element: " << list.Back() << endl;
    
    list.PopBack();
    cout << "After PopBack, list contents: ";
    list.PrintList();
    
    return 0;
}
//接下来是csci61各个知识点的运用部分
//包括栈、队列、哈希表、二叉搜索树等数据结构的实现
//以及递归、排序等算法的实现

//1. 回文检测 (Palindrome Checker)
// 使用Stack判断一个字符串是否是回文
// 例如: "racecar" -> true, "hello" -> false
bool isPalindrome(string s) {
    Stack stack;//创建一个叫做stack的栈对象
    // 将前半部分字符入栈
    int len = s.length();//获取字符串长度
    for (int i = 0; i < len / 2; ++i) {
        stack.Push(s[i]);
    }
    
    // 从中间开始比较（如果长度为奇数，跳过中间字符）
    int start = (len % 2 == 0) ? len / 2 : len / 2 + 1;//如果字符串长度为偶数，从len/2开始比较；如果为奇数，从len/2+1开始比较
    for (int i = start; i < len; ++i) {//循环比较后半部分字符与栈顶字符
        if (stack.Top() != s[i]) {
            return false;
        }
        stack.Pop();//弹出栈顶字符，继续比较下一个字符
    }
    return true;
}

//2. 括号匹配 (Bracket Matching)
// 使用Stack检查括号是否匹配
// 例如: "{[()]}" -> true, "{[(])}" -> false
bool isBalanced(string expr) {
    Stack stack;//创建一个栈对象
    for (char ch : expr) {//遍历表达式中的每个字符
        if (ch == '{' || ch == '[' || ch == '(') {//先把左括号入栈
            stack.Push(ch);//如果是左括号，入栈
        } else if (ch == '}' || ch == ']' || ch == ')') {//如果是右括号，检查匹配情况
            if (stack.Top() == '\0') return false;//如果栈为空，说明没有匹配的左括号，返回false//注：\0表示栈空
            char top = stack.Top();//获取栈顶元素，也就是最近的左括号
            stack.Pop();//弹出栈顶元素，继续检查下一个字符
            // 检查是否匹配
            if ((ch == '}' && top != '{') ||
                (ch == ']' && top != '[') ||
                (ch == ')' && top != '(')) {
                return false;//如果不匹配，返回false
            }
        }
    }
    return stack.Top() == '\0';//最后检查栈是否为空，空则匹配成功
}

//3. 队列反转 (Reverse Queue)
// 使用Stack将Queue中的元素反转
// 输入Queue: front[1,2,3]back -> 输出: front[3,2,1]back
void reverseQueue(Queue& q){
    Stack stack;//创建一个栈对象
    while (true) {
        try {
            stack.Push(q.Front());//将队列前端元素入栈
            q.Dequeue();//出队
        } catch (runtime_error&) {
            break;//队列为空，跳出循环
        }
    }
    while (true) {
        try {
            int data = stack.Top();//获取栈顶元素
            stack.Pop();//弹出栈顶元素
            q.Enqueue(data);//将栈顶元素入队
        } catch (runtime_error&) {
            break;//栈为空，跳出循环
        }
    }
}