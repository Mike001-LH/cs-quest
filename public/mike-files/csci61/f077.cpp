/*
Question 2: Map [10 pts]
A library is tracking how many books each member has borrowed this year. A member can make multiple borrowings. You are given records as input in the format:
MemberName  NumBooks
Multiple lines, terminated by "END 0".
After all records are entered, print all members sorted alphabetically (lowest to highest by name) along with their total books borrowed.

Example:

Input:
AliceM 3
BobK 5
AliceM 2
CarolS 4
BobK 1
END 0

Output:
AliceM 5
BobK 6
CarolS 4
*/
#include <iostream>
#include <map>
#include <string>
using namespace std;

int main() {
    map<string, int> memberBooks; // Maps member name to total books borrowed
    string memberName;
    int numBooks;
    cout << "Enter records (MemberName NumBooks), terminated by 'END 0':" << endl;
    while (true) {
        cin >> memberName >> numBooks;
        if (memberName == "END" && numBooks == 0) {//如果输入的memberName是"END"并且numBooks是0，说明输入结束了，我们应该退出循环。
            break; // Exit loop on "END 0"
        }
        memberBooks[memberName] += numBooks; // Add numBooks to the member's total
    }
    // Print all members sorted alphabetically
    for (const auto& pair : memberBooks) {
        cout << pair.first << " " << pair.second << endl;
    }
}