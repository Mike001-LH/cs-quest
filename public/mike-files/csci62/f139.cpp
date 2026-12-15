/*
4. (30 points over parts a-e) Note: All methods should be public unless otherwise specified.

Note: If you aren’t sure how to do an earlier part of the problem, you can still do later parts of the problem, by writing the code for later parts of the problem as if the earlier parts are correctly implemented.

Note: You may write additional private helper methods if you wish.

(a) (5 points) You are implementing a scheduling system for a coffee shop. You are given the below classes Time and Shift. In the interest of simplicity, I have not given the full method implementations. You are also given the skeleton of a class Employee that has the following:

• Fields for the Employee’s name, whether they are a full-time employee, and a vector holding pointers to all of their Shifts assigned for the week.

• Two constructors

• A void method assign(Shift* s) that adds s to the Employee’s vector of Shift pointers.

You will add the following to Employee:

• Implement a method canTake(Shift* s) that returns true if the Employee can take the Shift and false if not. An employee can’t take a shift if it overlaps with an already-scheduled shift or if it would put them over their weekly maximum: The weekly maximum is 40 hours for full time employees and 25 hours for part time employees.
*/
#include <iostream>
#include <vector>
using namespace std;

class Time{
public: // public fields for convenience
    string day;   // "Sun"-"Sat"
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

    bool getFullTime(){ return fullTime; }

    vector<Shift*> getShifts(){ return weeklyShifts; }

    bool canTake(Shift* s){
        if (s->assigned) return false; // can't take an already assigned shift
        double amt = 0;
        amt += s->length; // add the length of the new shift
        for (auto shift : shifts) {
            if (s->overlap(*shift)) return false;
            amt += shift->length; // add the length of existing shifts
        }
        if (fullTime) {
            if (amt > 40) return false;
        } else {
            if (amt > 25) return false;
        }
        return true;
    }
};

/*
(b) (6 points) Create a class that inherits from Employee called MinorEmployee (which represents an employee under the age of 18). It has no additional fields. You will implement the following:

An overload in the MinorEmployee class of bool canTake(Shift* s) from Employee. A MinorEmployee must follow all of the same rules for taking a shift as an Employee, with the following additional restrictions: They can’t start work earlier than 6:00 and can’t work later than 20:00 (8:00PM). Make the smallest change possible to the Employee class that ensures that this version of canTake will be called in as many cases as possible when invoked on a MinorEmployee object.
A default constructor, and a constructor that takes in the name and vector of Shift pointers to initialize those fields. Note that MinorEmployees are always part-time (not full-time).
*/

class MinorEmployee : public Employee {
public:
    MinorEmployee() : Employee() {}
    MinorEmployee(string n, vector<Shift*> shifts) : Employee(n, false, shifts) {}
    bool canTake(Shift* s) {
        if((s->start.hour < 6 || s->end.hour > 21)||(s->start.hour == 20 && s->start.minute > 0))
            return false;
        return Employee::canTake(s);
    }
};

/*
(c) (7 points) Write a function

vector<Shift*> makeSchedule(vector<Shift*>& shifts,
                            vector<      *>& employees)

This takes in a vector of pointers to Shifts, and vector of pointers called employees (the type of the employee vector’s pointers should be chosen so that they can point to Employees or MinorEmployee objects, ensuring that MinorEmployee’s methods will be called for MinorEmployee objects).

The method should assign as many unassigned Shifts in shifts as possible to someone in employees.

Note that you are not required to ensure an optimal assignment; if you have assigned some of the shifts and then encounter a Shift that you can’t assign to anyone, you do not have to undo your previous shift assignments.

Instead you will add any shifts you can’t assign to a vector of Shift pointers, and it is this vector of unassigned shifts that you will return.
*/
vector<Shift*> makeSchedule(vector<Shift*>& shifts, vector<Employee*>& employees){//这里之所以选择的Employee*是因为MinorEmployee也是Employee的子类，所以可以用Employee*来指向MinorEmployee对象
    vector<Shift*> unassigned;
    for (auto shift : shifts) {
        for (auto e : employees) {
            if (e->canTake(shift)) {
                e->assign(shift);
                shift->assigned = true;
            }
        }
    }
    for (auto s : shifts) {
        if(!s->assigned) unassigned.push_back(s);
    }
    return unassigned;
}

//思路：对于每个shift，遍历所有员工，看看哪个员工可以接受这个shift，如果有员工可以接受，就把这个shift分配给这个员工，并标记这个shift已经被分配了。最后再遍历一遍shifts，把没有被分配的shift添加到unassigned vector中返回。
bool makeSchedule(vector<Shift*>& shifts, vector<Employee*>& employees){
    for (auto s : shifts) {
        for (auto e : employees) {
            if (e->canTake(s)) {
                e->assign(s);
                s->assigned = true;
                if (!makeSchedule(shifts, employees)) {//这里递归
                    e->unassign(s);
                    s->assigned = false;
                }
                else {
                    return true;
                }
            }
            return false;//如果没有任何员工可以接受这个shift，那么就返回false，表示无法完成排班
        }
    }
    return true;
}

//version 2
bool makeSchedule(vector<Shift*>& shifts, vector<Employee*>& employees){ 
    return makeScheduleHelper(0, shifts, employees); 
}

bool makeScheduleHelper(int shiftIndex, vector<Shift*>& shifts, vector<Employee*>& employees){
    if (shiftIndex == shifts.size()) return true;
    Shift* s = shifts[shiftIndex];//对于当前的shift，尝试分配给每个员工
    if (!s->assigned) {
        for (int i = 0; i < employees.size(); i++) {
            Employee* e = employees[i];
            if (e->canTake(s)) {
                e->assign(s);
                s->assigned = true;
                if (!makeScheduleHelper(shiftIndex + 1, shifts, employees)) {//如果成功分配了下一个shift，那么就继续分配下一个shift
                    s->assigned = false;
                    e->unassign(s);
                }
                else {
                    return true;//如果成功分配了下一个shift，那么就返回true，表示成功完成排班
                }
            }
            return false;//如果没有任何员工可以接受这个shift，那么就返回false，表示无法完成排班
        }
    }
    return true;
}