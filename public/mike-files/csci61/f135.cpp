    #include <iostream>
    #include <stack>
    #include <string>

    using namespace std;

    class Stack {
    public:
        Stack();              // 构造函数
        void push(char x);    // 入栈
        void pop();           // 出栈
        char top() const;     // 看栈顶
        bool empty() const;   // 是否为空

    private:
        static const int CAPACITY = 100;
        char data[CAPACITY];
        int used;             // = 当前元素个数（top index）
    };

    Stack::Stack() : used(0) {}
    void Stack::push(char x) {
        data[used] = x;
        used++;
    }
    void Stack::pop() {
        used--;
    }
    bool Stack::empty() const {//加const是为了保证该函数不会修改类的成员变量
        return used == 0;
    }


    bool is_balanced(const string& expression)
    // Postcondition: A true return value indicates that the parentheses in the given expression
    // are balanced. Otherwise the return value is false.
    // Library facilities used: stack, string (and using namespace std)
    {
        // Meaningful names for constants
        const char LEFT_PARENTHESIS  = '(';
        const char RIGHT_PARENTHESIS = ')';

        stack<char> store;        // Stack to store the left parentheses as they occur
        string::size_type i;      // An index into the string
        char next;                // The next character from the string
        bool failed = false;      // Becomes true if a needed parenthesis is not found

        for (i = 0; !failed && (i < expression.length()); ++i)
        {
            next = expression[i];
            if (next == LEFT_PARENTHESIS)
                store.push(next);
            else if ((next == RIGHT_PARENTHESIS) && (!store.empty()))
                store.pop();      // Pops the corresponding left parenthesis
            else if ((next == RIGHT_PARENTHESIS) && (store.empty()))
                failed = true;
        }

        return (store.empty() && !failed);
    }



    int main() {
        Stack s;
        string word = "NAT";

        for (char c : word) {
            s.push(c);
        }

        while (!s.empty()) {
            cout << s.top();
            s.pop();
        }
    }
