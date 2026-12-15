#include<iostream>
using namespace std;

template <typename T>
class node {
public:
	node(T data, node<T>* link = nullptr) : data_(data), link_(link) {}
	const T& data() const { return data_; }//两个const分别修饰返回值和成员函数
	node<T>* link() const { return link_; }
	void set_data(T data) { data_ = data; }
	void set_link(node<T>* link) { link_ = link; }
private:
	T data_;
	node<T>* link_;
};

template <typename T>
class LinkedListIterator {
private:
	node<T>* current;
public:
	LinkedListIterator(node<T>* n = nullptr) : current(n) {}//构造函数，初始化current指针
	T& operator*() const {
		if (current == nullptr) {
			throw runtime_error("解引用空指针迭代器");
		}
		return current->data();
	}
	LinkedListIterator<T>& operator++() {//前置++
		if (current != nullptr) {
			current = current->link();
		}
		return *this;
	}
	LinkedListIterator<T> operator++(int) {//后置++
		LinkedListIterator<T> temp = *this;
		++(*this);
		return temp;
	}
	bool operator==(const LinkedListIterator<T>& other) const {
		return current == other.current;
	}
	bool operator!=(const LinkedListIterator<T>& other) const {
		return !(*this == other);//调用已实现的==
	}
};

template <typename T>
class LinkedList {
private:
	node<T>* head;
	node<T>* tail;
	size_t size;
public:
	LinkedList() : head(nullptr), size(0) {}
	~LinkedList() {
		while (head != nullptr) {
			node<T>* temp = head;
			head = head->link();
			delete temp;
		}
	}
	void push_back(const T& value) {//在链表末尾添加一个Grade元素，需要动态分配内存并更新size
		node<T>* newNode = new node<T>(value);
		if (head == nullptr) {
			head = tail = newNode;
		}
		else {
			tail->set_link(newNode);
			tail = newNode;
		}
		size++;
	}
	void pop_front() {//移除链表头部元素，释放内存并更新size
		if(head == nullptr) {
			throw runtime_error("链表为空，无法删除");
		}
		node<T>* temp = head;
		head = head->link();
		delete temp;
		size--;
	}
	void clear() {//移除所有元素，释放内存并将size设为0
		while (head != nullptr) {
			node<T>* temp = head;
			head = head->link();
			delete temp;
		}
		size = 0;
	}
	int getSize() const { return size; }
	LinkedListIterator<T> begin() {
		return LinkedListIterator<T>(head);//调用迭代器构造函数，传入head，返回一个指向head的迭代器
	}
	LinkedListIterator<T> end() {
		return LinkedListIterator<T>(nullptr);//返回一个指向nullptr的迭代器，表示链表结束
	}
};

// ==================== 成绩记录类 ====================
class Grade {
private:
	string studentName;
	string courseCode;
	double score;
public:
	Grade() : studentName(""), courseCode(""), score(0.0) {}
	Grade(const string& name, const string& code, double s)
		: studentName(name), courseCode(code), score(s) {
	}

	// getter
	string getStudentName() const { return studentName; }
	string getCourseCode() const { return courseCode; }
	double getScore() const { return score; }

	// 用于排序
	bool operator<(const Grade& other) const {
		if (studentName != other.studentName) {
			return studentName < other.studentName;
		}
		return courseCode < other.courseCode;
	}
};

// ==================== 成绩管理系统 ====================
class GradeSystem {
private:
	LinkedList<Grade> grades;

public:
	GradeSystem() {}

	void addGrade(const string& name, const string& code, double score) {
		grades.push_back(Grade(name, code, score));
	}

	// 需要你实现的部分：
	// 1. loadFromFile - 从文件读取成绩 (格式: StudentName CourseCode Score，每行一条)
	// 2. saveToFile - 保存所有成绩到文件
	// 3. printAllGrades - 使用迭代器遍历并打印所有成绩
	// 4. getStudentAverageScore - 计算某个学生的平均成绩
	// 5. sortByName - 对成绩列表进行排序

	void loadFromFile(const string& filename) {//filename是文件名
		ifstream infile(filename);//infile是ifstream类型的对象，用于读取文件
		if (!infile) {//!infile表示文件打开失败
			cout << "无法打开文件: " << filename << endl;//输出无法打开文件: 和文件名
			return;
		}
		string name, code;
		double score;
		while (infile >> name >> code >> score) {//逐行读取文件内容，直到文件结束
			grades.push_back(Grade(name, code, score));//将读取到的成绩添加到链表中
		}
		infile.close();//关闭文件
	}
	void saveToFile(const string& filename) const {
		ofstream fout(filename);
		if (!fout) {
			cout << "无法打开文件: " << filename << endl;
			return;
		}
		for (auto it = grades.begin(); it != grades.end(); ++it) {
			const Grade& grade = *it;
			fout << grade.getStudentName() << " "
				<< grade.getCourseCode() << " "
				<< grade.getScore() << endl;
		}
		fout.close();
	}
	void printAllGrades() const {
		for (auto it = grades.begin(); it != grades.end(); ++it) {
			const Grade& grade = *it;
			cout << "学生: " << grade.getStudentName()
				<< ", 课程: " << grade.getCourseCode()
				<< ", 成绩: " << grade.getScore() << endl;
		}
	}
	double getStudentAverageScore(const string& studentName) {
		double totalScore = 0.0;
		int count = 0;
		for (auto it = grades.begin(); it != grades.end(); ++it) {
			const Grade& grade = *it;
			if (grade.getStudentName() == studentName) {
				totalScore += grade.getScore();
				count++;
			}
		}
		if (count == 0) return 0.0;
		return totalScore / count;
	}
	void sortByName() {
		// 将链表内容复制到vector
		vector<Grade> gradeVec;
		for (auto it = grades.begin(); it != grades.end(); ++it) {
			gradeVec.push_back(*it);
		}
		// 使用标准库sort进行排序
		sort(gradeVec.begin(), gradeVec.end());
		// 清空原链表并重新插入排序后的内容
		grades.clear();
		for (const auto& grade : gradeVec) {
			grades.push_back(grade);
		}
	}
};

// ==================== 实现部分（你需要完成） ====================
// 需要完成的函数：
// 1. loadFromFile
// 2. saveToFile  
// 3. printAllGrades
// 4. getStudentAverageScore
// 5. sortByName

// 提示：
// - loadFromFile: 用ifstream打开文件，逐行读取三个字段，创建Grade对象并push_back
// - saveToFile: 用迭代器遍历grades，用ofstream写入每条记录
// - printAllGrades: 用范围循环 for(const auto& grade : grades) 遍历并打印
// - getStudentAverageScore: 遍历找出所有该学生的成绩，求和后除以数量
// - sortByName: 将链表转vector，用sort排序，再重建链表

// ==================== 主测试函数 ====================
int main() {
	GradeSystem system;

	// 测试数据
	system.addGrade("Alice", "CS101", 85.5);
	system.addGrade("Bob", "MATH201", 92.0);
	system.addGrade("Alice", "MATH201", 78.5);
	system.addGrade("Charlie", "CS101", 88.0);
	system.addGrade("Bob", "CS101", 95.0);
	system.addGrade("Alice", "PHYS301", 91.0);
	system.addGrade("Charlie", "MATH201", 82.5);

	cout << "=== 保存前的成绩 ===" << endl;
	system.printAllGrades();

	cout << "\n=== 保存到文件 ===" << endl;
	system.saveToFile("grades.txt");
	cout << "成绩已保存到 grades.txt" << endl;

	cout << "\n=== 学生平均成绩 ===" << endl;
	cout << "Alice 的平均成绩: " << system.getStudentAverageScore("Alice") << endl;
	cout << "Bob 的平均成绩: " << system.getStudentAverageScore("Bob") << endl;
	cout << "Charlie 的平均成绩: " << system.getStudentAverageScore("Charlie") << endl;

	cout << "\n=== 排序前的成绩 ===" << endl;
	system.printAllGrades();

	cout << "\n=== 按姓名排序后的成绩 ===" << endl;
	system.sortByName();
	system.printAllGrades();

	cout << "\n=== 从文件读取成绩 ===" << endl;
	GradeSystem system2;
	system2.loadFromFile("grades.txt");
	cout << "从文件读取的成绩: " << endl;
	system2.printAllGrades();

	return 0;
}
