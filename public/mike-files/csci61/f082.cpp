/*
A teacher stores student test scores. Each student has exactly one score. Input format:
StudentName Score
Terminated by "END 0".
(a) Read all records into a map<string, int>. Print all students sorted alphabetically with their scores. [3 pts]
(b) Using iterator-based erase, remove all students whose score is below 60 (failing). Print the updated map. [4 pts]
(c) The teacher wants to find a specific student using find(). Read one more name from input, and print either:

"StudentName: Score" if found
"Not found" if not found
[2 pts]

(d) Short answer: What is the difference between these two ways of accessing a map? When would one be preferred over the other? [2 pts]
*/
#include <iostream>
#include <map>
#include <string>
using namespace std;
int main() {
    map<string, int> studentScores;
    string name;
    int score;
    // (a) Read records into the map
    while (true) {
        cin >> name >> score;
        if (name == "END" && score == 0) {
            break;
        }
        studentScores[name] = score;
    }
    // Print all students sorted alphabetically with their scores
    cout << "Student Scores:" << endl;
    map<string, int>::iterator it;
    for (it = studentScores.begin(); it != studentScores.end(); ++it) {
        cout << it->first << ": " << it->second << endl;
    }
    // (b) Remove all students whose score is below 60
    for (it = studentScores.begin(); it != studentScores.end();) {
        if (it->second < 60) {
            it = studentScores.erase(it); // erase returns the next iterator
        } else {
            ++it; // only increment if not erasing
        }
    }
    // Print the updated map
    cout << "Updated Student Scores (60 and above):" << endl;
    for (it = studentScores.begin(); it != studentScores.end(); ++it) {
        cout << it->first << ": " << it->second << endl;
    }
    // (c) Find a specific student
    string searchName;
    cout << "Enter a student name to search: ";
    cin >> searchName;
    it = studentScores.find(searchName);// find() returns an iterator to the element if found, or studentScores.end() if not found
    if (it != studentScores.end()) {//如果find()返回的迭代器不等于studentScores.end()，说明找到了该学生，因为end()表示map末尾之后的位置，不指向任何元素。
        cout << it->first << ": " << it->second << endl;//输出学生的名字和分数，it->first是迭代器指向的元素的键（学生名字），it->second是迭代器指向的元素的值（学生分数）。
    } else {
        cout << "Not found" << endl;
    }
    // (d) Short answer: The difference between accessing a map using operator[] and using find() is that operator[] will insert a new element with a default value if the key does not exist, while find() will return an iterator to the end of the map if the key does not exist. Operator[] is preferred when you want to insert or update values in the map, while find() is preferred when you only want to check for the existence of a key without modifying the map.
}