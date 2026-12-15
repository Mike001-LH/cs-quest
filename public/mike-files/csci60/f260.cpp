/*
定义一个 BankAccount 类，包含：
私有属性 string name; double balance;
构造函数：默认构造函数设 name="Anonymous", balance=0
成员函数：
void deposit(double amt)
bool withdraw(double amt)（余额足够时返回 true，否则 false）
void display()（输出账户名与余额）
*/
#include <iostream>
using namespace std;

// TODO: define the BankAccount class here
class BankAccount {
public:
    BankAccount(string n = "Anonymous", double b = 0.0) : name(n), balance(b) {}//constructor写法：
	//这里定义了一个带有默认参数的构造函数。如果在创建 BankAccount 对象时没有提供参数，name 将默认为 "Anonymous"，balance 将默认为 0.0。
	void deposit(double amt) { balance += amt; }//简单地将存款金额添加到余额中
    bool withdraw(double amt) {
        if((balance - amt) >= 0){
            balance -= amt;
            return true;
        } else {
            return false;
		})
    }
    void display() {
        cout << "Name: " << name << ", Balance: $" << balance << endl;
    }
private:
    string name;
    double balance;
};


int main() {
    // TODO: create two BankAccount objects
    // call deposit(), withdraw(), and display()
	BankAccount account1; // uses default constructor//创建一个账户，默认名字"Anonymous"和余额0
	account1.deposit(500);//存入500
	account1.withdraw(200);//取出200
	account1.display();//显示账户信息
	BankAccount account2("Alice", 100) // uses parameterized constructor
	account2.deposit(300);//存入300
	if (account2.withdraw(500)) {//尝试取出500
        cout << "Withdrawal successful." << endl;
    } else {
		cout << "Insufficient funds." << endl;//实际上400<500，所以会输出这行
    }
	account2.display();//show account info
	return 0;
}
