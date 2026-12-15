/*
Problem 4(a)

You are implementing a scheduling system for a coffee shop.

You are given the classes Time and Shift, and the skeleton of a class Employee.

You must implement:

bool canTake(Shift* s)

This method returns:

true if the employee can take the shift
false otherwise

An employee cannot take the shift if:

The shift overlaps with an already assigned shift
The shift would put them over their weekly maximum hours

Weekly maximum:

Full time employee: 40 hours
Part time employee: 25 hours
*/
#include <vector>
#include <string>
#include <algorithm>
#include <iostream>
using namespace std;

class Time{
public: // public fields for convenience
    string day; //"Sun"-"Sat"
    int hour;   //0-23
    int minute; //0-59

    Time(){
        day = "Sun";
        hour = 0;
        minute = 0;
    }

    Time(string d, int h, int m){
        day = d;
        hour = h;
        minute = m;
    }
};

class Shift{
public: // public fields for convenience
    double length; // in hours
    Time start;
    Time end;
    bool assigned;// whether this shift has been assigned to an employee

    Shift(); // Initializes fields to defaults

    Shift(Time s, Time e, bool a); // initializes fields using parameters

    bool overlap(Shift s);
    // returns true if s overlaps with the Shift,
    // false otherwise
};

class Employee{
private:
    string name;
    bool fullTime;
    vector<Shift*> shifts; // shifts for the week

public:
    Employee(){
        name = "";
        fullTime = false;
    }

    Employee(string n, bool ft, vector<Shift*> shifts){
        name = n;
        fullTime = ft;
        weeklyShifts = shifts;
    }

    bool assign(Shift* s){
        shifts.push_back(s);
    }

    bool unassign(Shift* s){
        erase(shifts, s);
    }

    bool getFullTime(){
        return fullTime;
    }

    vector<Shift*> getShifts(){
        return weeklyShifts;
    }

    //要实现的方法
    bool canTake(Shift* s){//传入的s是一个新的班次，判断员工是否可以接受这个班次。
        //第一部分：检查 overlap
        for (int i = 0; i < shifts.size(); i++){//shifts 是员工已经分配的班次列表，遍历这个列表来检查是否有任何一个班次与 s 重叠。
            if (s->overlap(*shifts[i])){
                return false; //如果有重叠，直接返回 false。
            }
        }
        //第二部分：检查总工时
        double totalHours = 0;
        for (int i = 0; i < shifts.size(); i++){
            totalHours += shifts[i]->length; //累加已经分配的班次的工时
        }
        totalHours += s->length; //加上新班次的工时
        //check weekly maximum
        if (fullTime){
            if (totalHours > 40){
                return false; //如果超过全职员工的最大工时，返回 false。
            }
        } else {
            if (totalHours > 25){
                return false; //如果超过兼职员工的最大工时，返回 false。
            }
        }
        return true; //如果通过所有检查，返回 true。
    }

};

/*
(b) (6 points) Create a class that inherits from Employee called MinorEmployee 
(which represents an employee under the age of 18). It has no additional fields. 
You will implement the following:

An overload in the MinorEmployee class of bool canTake(Shift* s) from Employee. 
A MinorEmployee must follow all of the same rules for taking a shift as an Employee, 
with the following additional restrictions: They can’t start work earlier than 6:00 
and can’t work later than 20:00 (8:00PM). Make the smallest change possible to the 
Employee class that ensures that this version of canTake will be called in as many 
cases as possible when invoked on a MinorEmployee object.
A default constructor, and a constructor that takes in the name and vector of 
Shift pointers to initialize those fields. Note that MinorEmployees are always 
part-time (not full-time).
*/
//答案：
class MinorEmployee : public Employee {
public:
    MinorEmployee() : Employee() {
        // MinorEmployee 的默认构造函数，调用 Employee 的默认构造函数。
    }
    MinorEmployee(string n, vector<Shift*> shifts) : Employee(n, false, shifts) {
        // MinorEmployee 的构造函数，调用 Employee 的构造函数，传入 name、false（表示兼职）和 shifts。
    }
    // 重载 canTake 方法，添加额外的时间限制。这里由于Employee上面没有写virtual，所以需要在此处用override来确保调用正确的版本。
    bool canTake(Shift* s) override {
        if (!Employee::canTake(s)) {
            return false; // 首先调用父类的 canTake 方法，如果不满足基本条件，直接返回 false。
        }
        // 添加额外的时间限制：不能早于 6:00，不能晚于 20:00。
        // 检查 s 的 start 和 end 时间是否满足这个条件。//第三条是在处理小时为 20 的情况，如果结束时间是 20:00 但分钟数大于 0，也不允许。
        if (s->start.hour < 6 || s->end.hour > 20 || s->end.hour == 20 && s->end.minute > 0) {
            return false; // 如果班次开始时间早于 6:00，或者结束时间晚于 20:00，返回 false。
        }
        return true; // 如果通过所有检查，返回 true。
    }
};

/*
(7 points) Write a function vector<Shift*> makeSchedule(vector<Shift*>& shifts,
vector<        *>& employees). This takes in a vector of pointers to Shifts, and vector of pointers
called employees (the type of the employee vector’s pointers should be chosen so that they can point to
Employees or MinorEmployee objects, ensuring that MinorEmployee’s methods will be called for
MinorEmployee objects). The method should assign as many unassigned Shifts in shifts as possible to
someone in employees. Note that you are not required to ensure an optimal assignment; if you have
assigned some of the shifts and then encounter a Shift that you can’t assign to anyone, you do not have to
undo your previous shift assignments. Instead you will add any shifts you can’t assign to a vector of Shift
pointers, and it is this vector of unassigned shifts that you will return.
*/

vector<Shift*> makeSchedule(vector<Shift*>& shifts, vector<Employee*>& employees) {
    vector<Shift*> unassigned;// 用于存储无法分配的班次。
    for (int i = 0; i < shifts.size(); i++) {// 遍历每个班次
        Shift* currentShift = shifts[i];// 当前要分配的班次
        if (!currentShift->assigned) {// 如果当前班次还没有被分配
            bool findEmployee = false;
            for (int j = 0; j < employees.size(); j++) {// 遍历每个员工，尝试分配当前班次
                if (employees[j]->canTake(currentShift)) {// 如果员工可以接受这个班次
                    employees[j]->assign(currentShift);// 分配班次给员工
                    currentShift->assigned = true;// 标记班次为已分配
                    findEmployee = true;// 找到合适的员工，设置标志
                    break; // 不需要继续寻找其他员工，跳出循环
                }
            }
            if (!findEmployee) {// 如果没有找到任何员工可以接受这个班次
                unassigned.push_back(currentShift);// 将这个班次添加到无法分配的列表中
            }
        }
    }
    return unassigned;// 返回无法分配的班次列表
}

/*
(d) (7 points) Given the main function below, start by crossing off any lines that would cause an error. 
If creation of an object would cause an error, cross out all lines of code using it. 
Then give the output of the fixed main function.
*/
int main() {

    vector<Shift*> shifts1;

    shifts1.push_back(new Shift(Time("Sun", 8, 0), Time("Sun", 13, 0), true));
    shifts1.push_back(new Shift(Time("Tues", 11, 0), Time("Tues", 18, 0), true));

    Employee e1 = Employee("Anh", false, shifts1);

    Employee* e2 = new MinorEmployee("Beatrice", false, shifts1);//报错，MinorEmployee的构造器只需要两个参数，MinorEmployee(string n, vector<Shift*> shifts)

    Employee e3 = MinorEmployee("Carlotta", false, shifts1);//报错，原因同上

    MinorEmployee m1 = MinorEmployee("Dinesh", false, shifts1);//报错，原因同上

    MinorEmployee* m2 = Employee("Ernesto", false, shifts1);//报错，不能把一个 Employee 对象赋值给一个 MinorEmployee* 指针，因为 Employee 不是 MinorEmployee 的子类。

    MinorEmployee m3 = Employee("Fai", false, shifts1);//报错，不能把一个 Employee 对象赋值给一个 MinorEmployee 对象，因为 Employee 不是 MinorEmployee 的子类。

    Shift* s = new Shift(Time("Wed", 5, 0), Time("Wed", 11, 0), false);

    cout << e1.canTake(s) << endl;

    cout << e2->canTake(s) << endl;//上面已经报错了，所以这一行也会报错。

    cout << e3.canTake(s) << endl;//上面已经报错了，所以这一行也会报错。

    cout << m1.canTake(s) << endl;//上面已经报错了，所以这一行也会报错。

    cout << m2->canTake(s) << endl;

    cout << m3.canTake(s) << endl;

}
/*
修复后的 main 函数：
int main() {

    vector<Shift*> shifts1;

    shifts1.push_back(new Shift(Time("Sun", 8, 0), Time("Sun", 13, 0), true));
    shifts1.push_back(new Shift(Time("Tues", 11, 0), Time("Tues", 18, 0), true));

    Employee e1 = Employee("Anh", false, shifts1);

    MinorEmployee* e2 = new MinorEmployee("Beatrice", shifts1);

    MinorEmployee e3 = MinorEmployee("Carlotta", shifts1);

    MinorEmployee m1 = MinorEmployee("Dinesh", shifts1);

    Employee* m2 = new Employee("Ernesto", false, shifts1);

    Employee m3 = Employee("Fai", false, shifts1);

    Shift* s = new Shift(Time("Wed", 5, 0), Time("Wed", 11, 0), false);

    cout << e1.canTake(s) << endl;//由于e1是普通员工，已有 shift：Sun 8-13=5小时，Tues 11-18=7小时，总共12小时。新 shift 是 Wed 5-11=6小时，12+6=18小时 < 25小时，所以输出 true。

    cout << e2->canTake(s) << endl;//e2 是 MinorEmployee，已有 shift：Sun 8-13=5小时，Tues 11-18=7小时，总共12小时。新 shift 是 Wed 5-11=6小时，12+6=18小时 < 25小时，但由于 MinorEmployee 不能早于 6:00 开始工作，而新 shift 的开始时间是 5:00，所以输出 false。

    cout << e3.canTake(s) << endl;//e3 是 MinorEmployee，情况同 e2，所以输出 false。

    cout << m1.canTake(s) << endl;//m1 是 MinorEmployee，情况同 e2，所以输出 false。

    cout << m2->canTake(s) << endl;//m2 是普通员工，情况同 e1，所以输出 true。

    cout << m3.canTake(s) << endl;//m3 是普通员工，情况同 e1，所以输出 true。

}

输出：
true
false
false
false
true
true
*/



/*
(e) 5 points. Note: this is the hardest problem on the exam. 
I suggest that you only attempt it after you complete the rest of the exam.

The version of makeSchedule that you wrote in part c will not always find a way to assign all 
of the shifts to employees, even if such an assignment exists. In this problem you will write 
a version that ensures that if there is a way to assign the shifts to employees, you will find 
one. You will model your solution on recursive depth first search. 
We can think of this problem as a graph if the vertices are configurations of assigned and 
unassigned shifts, and the edges are individual shift assignments (that is, a single change 
to the configuration of assigned and unassigned shifts). We are trying to reach a configuration 
where all of the shifts are assigned. Note that you will not actually work with a graph here, 
I’m merely trying to help you think about how to apply the idea of depth first search to this 
problem (even so it will require some tweaks).

This version will take in the same parameters as the version from part c, 
but it will instead return true if there is a valid assignment and false if there is not.
*/
//这题是让你写一个 会回溯的排班函数。
//Part c 是 greedy：
//看到一个 shift，就随便找第一个能接的人
//但 greedy 可能前面分错人，导致后面没法排。
//Part e 要求：
//如果存在一种排法能把所有 shifts 分配出去，你必须找到它
//所以要用：recursive DFS / backtracking
bool makeScheduleDFS(vector<Shift*>& shifts, vector<Employee*>& employees) {
    int index = -1;
    for (int i = 0; i < shifts.size(); i++) {
        if (!shifts[i]->assigned) {
            index = i;
            break; // 找到第一个未分配的 shift，记录它的索引
        }
    }
    if (index == -1) {
        return true; // 如果没有未分配的 shift，说明所有 shift 都已成功分配，返回 true。
    }
    Shift* currentShift = shifts[index];// 当前要分配的 shift
    for (int i = 0; i < employees.size(); i++) {
        if (employees[i]->canTake(currentShift)) {//如果员工可以接受这个shift
            employees[i]->assign(currentShift);//分配 shift 给员工
            currentShift->assigned = true;//标记 shift 已分配
            if (makeScheduleDFS(shifts, employees)) {
                return true; // 递归调用，如果成功分配剩余的 shift，返回 true。
            }
            // 回溯：撤销分配
            employees[i]->unassign(currentShift);//撤销分配 shift 给员工
            currentShift->assigned = false;//标记 shift 未分配
        }
    }
    return false; // 如果尝试了所有员工都无法分配当前 shift，返回 false。
}