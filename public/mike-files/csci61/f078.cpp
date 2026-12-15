/*
Now the library wants to view the same data sorted by total books borrowed (lowest to highest). If two members borrowed the same number of books, they can appear in any order.
(a) Modify your solution from Question 2 to also output results sorted by number of books (lowest to highest) using std::multimap.
Expected output from the same input:
4 CarolS
5 AliceM
6 BobK

(b) Short answer: Why do we use multimap instead of map for the score-sorted output? What would happen if two members had borrowed the same number of books and we used map<int, string> instead?
map<int, string> 的key必须唯一。如果两个成员借了相同数量的书，第二个insert会覆盖第一个，导致数据丢失。multimap 允许重复key，所以相同书数的成员都能被保留。
*/
#include <iostream>
#include <map>
#include <string>
using namespace std;

int main() {
    map<string, int> memberBooks;// Maps member name to total books borrowed
    string memberName;
    int numBooks;
    cout << "Enter records (MemberName NumBooks), terminated by 'END 0':" << endl;
    while (true) {
        cin >> memberName >> numBooks;
        if (memberName == "END" && numBooks == 0) {
            break; // Exit loop on "END 0"
        }
        memberBooks[memberName] += numBooks; // Add numBooks to the member's total
    }
    // Print all members sorted alphabetically
    for (const auto& pair : memberBooks) {
        cout << pair.first << " " << pair.second << endl;
    }
    // Print all members sorted by number of books borrowed (lowest to highest)
    multimap<int, string> booksToMembers; // Maps number of books to member names
    for (const auto& pair : memberBooks) {
        booksToMembers.insert({pair.second, pair.first});
    }
    for (const auto& pair : booksToMembers) {
        cout << pair.first << " " << pair.second << endl;
    }
}
/*
输入:
AliceM 3
BobK 5
AliceM 2
CarolS 4
BobK 1
END 0
输出:
AliceM 5
BobK 6
CarolS 4
4 CarolS
5 AliceM
6 BobK
*/