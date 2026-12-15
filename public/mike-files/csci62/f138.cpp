/*
4. (30 points over parts a-e) Note: All methods should be public unless otherwise specified.

Note: If you aren’t sure how to do an earlier part of the problem, you can still do later 
parts of the problem, by writing the code for later parts as if the earlier parts are correctly
 implemented.

Note: You may write additional private helper methods if you wish.

(a) (5 points) You are implementing a scheduling system for a coffee shop. 
You are given the below classes Time and Shift. In the interest of simplicity, 
I have not given the full method implementations. 
You are also given the skeleton of a class Employee that has the following:

• Fields for the Employee’s name, whether they are a full-time employee, 
and a vector holding pointers to all of their Shifts assigned for the week.
• Two constructors
• A void method assign(Shift* s) that adds s to the Employee’s vector of Shift pointers.

You will add the following to Employee:

• Implement a method canTake(Shift* s) that returns true if the Employee can take the Shift 
and false if not. An employee can’t take a shift if it overlaps with an already-scheduled 
shift or if it would put them over their weekly maximum: The weekly maximum is 40 hours for 
full time employees and 25 hours for part time employees.
*/
#include <vector>
#include <string>
using namespace std;

class Time{
public: // public fields for convenience

    string day;   // "Sun"--"Sat"
    int hour;     // 0-23
    int minute;   // 0-59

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
    bool assigned;

    Shift(); // initializes fields to defaults

    Shift(Time s, Time e, bool a);
    // initializes fields using parameters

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

    virtual bool canTake(Shift* s) {
        if(s->assigned) {// 如果这个 Shift 已经被分配了，那么不能再分配给这个员工了。
            return false;
        }
        double amt = 0;// 用于计算这个员工已经被分配的 Shift 的总小时数。
        amt += s->length;// 首先把这个 Shift 的小时数加上。
        for (auto shift : shifts) {
            if (s->overlap(*shift)) {// 如果这个 Shift 和员工已经被分配的 Shift 有重叠，那么这个员工不能再分配这个 Shift 了。
                return false;
            }
            amt += shift->length;// 把员工已经被分配的 Shift 的小时数加上。
        }
        if (fullTime && amt > 40) {// 如果这个员工是全职的，并且总小时数超过了 40 小时，那么这个员工不能再分配这个 Shift 了。
            return false;
        }
        if (!fullTime && amt > 25) {// 如果这个员工是兼职的，并且总小时数超过了 25 小时，那么这个员工不能再分配这个 Shift 了。
            return false;
        }
        return true;
    }
};



/*
(b) (6 points) Create a class that inherits from Employee called MinorEmployee 
(which represents an employee under the age of 18). It has no additional fields. 
You will implement the following:

• An overload in the MinorEmployee class of bool canTake(Shift* s) from Employee. 
A MinorEmployee must follow all of the same rules for taking a shift as an Employee, 
with the following additional restrictions: 
They can’t start work earlier than 6:00 and can’t work later than 20:00 (8:00PM). 
Make the smallest change possible to the Employee class that ensures that this version 
of canTake will be called in as many cases as possible when invoked on a MinorEmployee object.

• A default constructor, and a constructor that takes in the name and vector of Shift pointers 
to initialize those fields. Note that MinorEmployees are always part-time (not full-time).
*/

class MinorEmployee : public Employee {
public:
    MinorEmployee() : Employee() {
        //默认构造函数，调用父类的默认构造函数
    }
    MinorEmployee(string n, vector<Shift*> shifts) : Employee(n, false, shifts) {//由于 MinorEmployees 总是兼职的，所以在调用父类构造函数时，传入 false 作为 fullTime 参数。
        //构造函数，调用父类的构造函数，传入名字、兼职标志和班次列表
    }
    bool canTake(Shift* s) {
        if (s->start.hour < 6 || s->end.hour > 20 || (s->end.hour == 20 && s->end.minute > 0)) {// 如果这个 Shift 的开始时间早于 6:00 或者结束时间晚于 20:00，那么这个 MinorEmployee 不能再分配这个 Shift 了。
            return false;
        }
        return Employee::canTake(s); // 调用父类的 canTake 方法，这里的scope resolution operator 确保了我们调用的是 Employee 类的 canTake 方法，而不是 MinorEmployee 类的 canTake 方法，从而避免了递归调用。
    }
};

/*
(c) (7 points) Write a function

vector<Shift*> makeSchedule(vector<Shift*>& shifts,
                            vector<        *>& employees)

This takes in a vector of pointers to Shifts, and vector of pointers called employees 
(the type of the employee vector’s pointers should be chosen so that they can point to 
Employee or MinorEmployee objects, ensuring that MinorEmployee’s methods will be called 
for MinorEmployee objects).

The method should assign as many unassigned Shifts in shifts as possible to someone in employees. 
Note that you are not required to ensure an optimal assignment; if you have assigned some of 
the shifts and then encounter a Shift that you can’t assign to anyone, 
you do not have to undo your previous shift assignments.

Instead you will add any shifts you can’t assign to a vector of Shift pointers, and it is this vector of unassigned shifts that you will return.
*/

vector<Shift*> makeSchedule(vector<Shift*>& shifts, vector<Employee*>& employees) {
    vector<Shift*> unassigned; // 用于存储无法分配的 Shift 指针。
    for (auto shift : shifts) {
        for (auto e : employees) {
            if (e->canTake(shift)) {
                e->assign(shift); // 如果这个员工可以分配这个 Shift，那么就把这个 Shift 分配给这个员工。
                shift->assigned = true; // 标记这个 Shift 已经被分配了。
                //不需要break，题目说了不需要确保最优分配，所以我们可以继续尝试把这个 Shift 分配给其他员工，看看能不能找到更多的员工来分配这个 Shift。
            }
        }
    }
    for (auto s : shifts) {// 遍历所有的 Shift，如果有些 Shift 没有被分配，那么就把它们添加到 unassigned 向量中。
        if (!(s->assigned)) {
            unassigned.push_back(s);
        }
    }
    return unassigned;
}

/*
(d) (7 points) Given the main function below, start by crossing off any lines that would cause 
an error. If creation of an object would cause an error, cross out all lines of code using it. 
Then give the output of the fixed main function.
*/

int main(){

    vector<Shift*> shifts1;

    shifts1.push_back(new Shift(Time("Sun",8,0),Time("Sun",13,0),true));//8-13一共5小时
    shifts1.push_back(new Shift(Time("Tues",11,0),Time("Tues",18,0),true));//11-18一共7小时

    Employee e1=Employee("Anh",false,shifts1);
    Employee* e2=new MinorEmployee("Beatrice",shifts1);
    Employee e3=MinorEmployee("Carlotta",shifts1);// 这里会发生 object slicing，e3 会被切成一个普通的 Employee 对象，丢失 MinorEmployee 的部分，所以 e3 实际上是一个 Employee，而不是 MinorEmployee。

    MinorEmployee m1 = MinorEmployee(“Dinesh”, false, shifts1); 
    //MinorEmployee* m2= Employee(“Ernesto”, false, shifts1); //错误，父类不一定是子类
    //MinorEmployee m3 = Employee(“Fai”, false, shifts1); //你不能用 Employee 初始化 MinorEmployee。因为：Employee 缺少 MinorEmployee 的部分

    Shift* s = new Shift(Time(“Wed”, 5, 0), Time(“Wed”, 11, 0), false));// 5-11 一共 6 小时
    
    cout<< e1.canTake(s) <<endl; //1    // e1 是普通employee，s没有和 e1 已经被分配的 shift 重叠，并且 e1 是兼职的，分配这个 shift 不会超过 25 小时（5+7+6=18），所以 e1 可以分配这个 shift。
    cout<< e2->canTake(s) <<endl; //0    // e2 是 MinorEmployee，s 的开始时间是 5:00，早于 6:00，所以 e2 不能分配这个 shift。
    cout<< e3.canTake(s) <<endl; //1    // e3 是 Employee e3 = MinorEmployee(...)，会发生 object slicing，子类部分被切掉，所以它变成普通 Employee，输出 1。

    cout<< m1.canTake(s) <<endl; //0    // m1 是 MinorEmployee，s 的开始时间是 5:00，早于 6:00，所以 m1 不能分配这个 shift。
    //cout<< m2->canTake(s) <<endl; //错误，m2 没有被正确初始化，所以不能调用 canTake 方法。
    //cout<< m3.canTake(s) <<endl; //错误，m3 没有被正确初始化，所以不能调用 canTake 方法。
}

/*
(e) 5 points. Note: this is the hardest problem on the exam. 
I suggest that you only attempt it after you complete the rest of the exam.

The version of makeSchedule that you wrote in part c will not always find a way to assign all 
of the shifts to employees, even if such an assignment exists. In this problem you will write 
a version that ensures that if there is a way to assign the shifts to employees, you will find 
one. You will model your solution on recursive depth first search. We can think of this problem 
as a graph if the vertices are configurations of assigned and unassigned shifts, and the edges 
are individual shift assignments (that is, a single change to the configuration of assigned and 
unassigned shifts). We are trying to reach a configuration where all of the shifts are assigned. 
Note that you will not actually work with a graph here, I’m merely trying to help you think 
about how to apply the idea of depth first search to this problem (even so it will require some tweaks).

This version will take in the same parameters as the version from part c, but it will instead 
return true if there is a valid assignment and false if there is not.
*/

//整体思路：DFS + backtracking

//Version 1:
bool makeSchedule(vector<Shift*>& shifts, vector<Employee*>& employees){
    for(auto s: shifts){// 遍历每个 Shift
        if(!s->assigned){// 如果这个 Shift 还没有被分配
            for(int i = 0; i<employees.size(); ++i){// 遍历每个员工
                Employee* e = employees[i];
                if(e->canTake(s)){// 如果这个员工可以分配这个 Shift
                    e->assign(s);// 把这个 Shift 分配给这个员工
                    s->assigned = true;// 标记这个 Shift 已经被分配了
                    if(!makeSchedule(shifts, employees)){// 递归调用，看看剩下的 Shift 能不能被分配，递归生效的原因是每次调用都会检查当前shift有没有分配，上一个递归分配了一个shift之后，当前shift就被标记为assigned了，所以下一个递归就会跳过这个shift，继续检查下一个shift。
                        //如果在递归调用中发现剩下的 Shift 无法被分配，那么就回退这个分配，撤销这个分配，把这个 Shift 标记为未分
                        s->assigned = false;
                        e->unassign(s);
                    }
                    else
                        return true;//如果在递归调用中发现剩下的 Shift 都能被分配，那么就直接返回 true，说明我们找到了一个有效的分配方案。
                }
            }
            return false;//如果我们尝试了所有的员工都无法分配这个 Shift，那么就返回 false，说明这个 Shift 无法被分配。
        }
    }
    return true;
}


//Version 2:

bool makeSchedule(vector<Shift*>& shifts, vector<Employee*>& employees){
    return makeScheduleHelper(0, shifts, employees);// 从第 0 个班次开始
}

bool makeScheduleHelper(int shiftIndex, vector<Shift*>& shifts, vector<Employee*>& employees){
    if(shiftIndex >= shifts.size())//这里的 base case 是当 shiftIndex 超过了 shifts 的大小，说明我们已经成功地为所有的班次找到了员工，返回 true。
        return true;
    Shift* s = shifts[shiftIndex];//当前的shifts
    if(!s->assigned){//如果还没有被分配
        for(int i = 0; i < employees.size(); ++i){//遍历所有的员工，看看有没有员工可以分配这个班次
            Employee* e = employees[i];//当前的员工
            if(e->canTake(s)){//如果这个员工可以分配这个班次
                e->assign(s);//把这个班次分配给这个员工
                s->assigned = true;//标记这个班次已经被分配了
                if(!makeScheduleHelper(shiftIndex + 1, shifts, employees)){//递归调用剩下的班次，一个一个看看能不能分配给剩下的员工
                    //如果在递归调用中发现剩下的班次无法分配，那么就回退这个分配，撤销这个分配，把这个班次标记为未分配，并且从这个员工的班次列表中移除这个班次。
                    s->assigned = false;
                    e->unassign(s);
                }
                else
                    return true;//如果在递归调用中发现剩下的班次都能分配，那么就直接返回 true，说明我们找到了一个有效的分配方案。
            }
        }
        return false;//如果我们尝试了所有的员工都无法分配这个班次，那么就返回 false，说明这个班次无法被分配。
    }
}