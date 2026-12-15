#include <iostream>
#include <vector>
#include <string>
#include <algorithm>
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

    //题目要求添加的函数
    virtual bool canTake(Shift* s){
        if(s->assigned) return false;
        double amt = 0; amt += s.length;
        for (auto shift : shifts){
            if (s->overlap(*shift)) return false;
            amt += shift -> length;
        }
        if (fulltime && amt > 40) return false;
        if (!fulltime && amt > 25) return false;
        return true;
    }
};

class MinorEmployee : public Employee {
    MinorEmployee() : Employee(){}
    MinorEmployee(string n, vector<Shift*> shifts) : Employee(n, false, shifts) {}
    bool canTake(Shift* s){
        if ((s->start.hour < 6 || s->end.hour > 21) || (s->end.hour == 20 && s->end.minute > 0)) return false;
        return Employee::canTake(s);
    }
    return true;
};

vector<Shift*> makeSchedule(vector<Shift*>& shifts, vector<Employee*>& employee){
    vector<shift*> unassigned;
    for(auto shift: shifts){
        for(auto e: employees){
            if (e->canTake(shift)){
                e->assign(shift);
                shift->assigned == true;
            }
        }
    }
    for(auto s : shifts){
        if(!s->assigned){
            unassigned.push_back(s);
        }
    }
    return unassigned;
}


int main() {

    vector<Shift*> shifts1;
    shifts1.push_back(new Shift(Time("Sun", 8, 0), Time("Sun", 13, 0), true));//8到13->5
    shifts1.push_back(new Shift(Time("Tues", 11, 0), Time("Tues", 18, 0), true));//11到18->7

    Employee e1 = Employee("Anh", false, shifts1);
    Employee* e2 = new MinorEmployee("Beatrice", false, shifts1);
    Employee e3 = MinorEmployee("Carlotta", false, shifts1);

    MinorEmployee m1 = MinorEmployee("Dinesh", false, shifts1);

    Shift* s = new Shift(Time("Wed", 5, 0), Time("Wed", 11, 0), false));//5到11->6

    //最后加起来是5+7+6=18

    cout << e1.canTake(s) << endl;//1，因为e1是part-time，18小时不超过25小时
    cout << e2->canTake(s) << endl;//0，因为e2是minor，不能上5点到11点的班
    cout << e3.canTake(s) << endl;//1，没有用指针，导致object slicing，e3被当成了Employee，18小时不超过25小时

    cout << m1.canTake(s) << endl;//0，因为m1是minor，不能上5点到11点的班
}