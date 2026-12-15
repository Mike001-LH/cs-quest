#include <iostream>
#include <map>
#include <string>
using namespace std;

int main() {
    //首先我们复习map和multimap的使用。map是一种关联容器，它存储键值对，并且键是唯一的；multimap也是一种关联容器，但它允许键重复。我们可以使用map来存储学生的成绩，其中键是学生的名字，值是学生的总分数。当我们需要按照成绩排序输出时，我们可以使用multimap来存储成绩和学生名字的关系，因为可能会有多个学生成绩相同。
    //首先创建一个map来存储学生的成绩，然后使用multimap来按照成绩排序输出学生的名字和成绩。
    map<string, int> studentScores;  // Maps student name to total score
    int numEntries;
    cout << "Enter the number of entries: ";
    cin >> numEntries;
    cout << "Input Record list:" << endl;
    for (int i = 0; i < numEntries; i++) {
        string name;
        int score;
        cin >> name >> score;  // Read student name and score
        studentScores[name] += score;  // Add score to the student's total
    }
    cout << "Output:" << endl;
    // Create a multimap to sort by score
    multimap<int, string> sortedScores;  // Maps score to student name
    //multimap和map的区别在于，multimap允许键重复，而map不允许键重复。在这个例子中，我们使用multimap来存储成绩和学生名字的关系，因为可能会有多个学生成绩相同。如果我们使用map<int, string>来存储成绩和学生名字的关系，那么当两个学生成绩相同时，后一个学生的名字会覆盖前一个学生的名字，导致我们无法正确输出所有学生的成绩和名字。
    for (const auto& pair : studentScores) {//将普通map中的学生成绩和名字插入到multimap中，键是成绩，值是学生名字。这样multimap会按照成绩自动排序，并且允许多个学生成绩相同。
        sortedScores.insert({pair.second, pair.first});
    }
    for (const auto& pair : sortedScores) {
        cout << pair.first << " " << pair.second << endl;//输出成绩和学生名字，成绩在前，名字在后。因为multimap会按照成绩自动排序，所以输出的结果是按照成绩从低到高排序的。
    }
}