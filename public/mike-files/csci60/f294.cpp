#include "MyClass.h"             // ① 引入对应的头文件

// ==============================
// Constructors
// ==============================
MyClass::MyClass() : id_(0), name_("Unknown") {
    // 默认构造函数
}

MyClass::MyClass(int id) : id_(id), name_("Unnamed") {
    // 带参构造函数
}

// ==============================
// Accessors
// ==============================
int MyClass::getId() const {
    return id_;
}

string MyClass::getName() const {
    return name_;
}

// ==============================
// Mutators
// ==============================
void MyClass::setName(const string& newName) {
    name_ = newName;
}

// ==============================
// Other Functions
// ==============================
void MyClass::printInfo() const {
    std::cout << "[MyClass Info] ID: " << id_
        << ", Name: " << name_ << std::endl;
}
