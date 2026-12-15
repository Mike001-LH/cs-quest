/*
A company tracks employee expenses by department and category. Input format:
Department Category Amount
Terminated by "END END 0".
*/
#include <iostream>
#include <map>
using namespace std;
int main() {
    map<string, map<string, double>> expenses;
    string department, category;
    double amount;
    // Read records into the nested map
    while (true) {
        cin >> department >> category >> amount;
        if (department == "END" && category == "END" && amount == 0) {
            break;
        }
        expenses[department][category] += amount;
        //expenses[department].insert(make_pair(category, amount));//这里如果这么写的话，同一个部门的东西不会更新，而是会覆盖之前的值，所以我们需要使用+=来累加金额。
    }
    // Print total expenses by department and category
    cout << "Expenses by Department and Category:" << endl;
    map<string, map<string, double>>::iterator deptIt;
    for (deptIt = expenses.begin(); deptIt != expenses.end(); ++deptIt) {
        cout << deptIt->first << ":" << endl; // 输出部门名称
        map<string, double>::iterator catIt;
        for (catIt = deptIt->second.begin(); catIt != deptIt->second.end(); ++catIt) {
            cout << "  " << catIt->first << ": " << catIt->second << endl; // 输出类别和金额
        }
    }
}
/*
示例输入:
HR Travel 500
HR Supplies 200
IT Travel 300
IT Software 400
END END 0   

示例输出:
Expenses by Department and Category:
HR:
  Travel: 500
  Supplies: 200
IT:
  Travel: 300
  Software: 400
*/