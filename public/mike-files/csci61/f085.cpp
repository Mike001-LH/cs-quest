#include <iostream>
#include <map>
#include <string>
using namespace std;

int main() {
    map<string, map<string, int>> m;

    m["Alice"]["Math"] += 10;
    m["Alice"]["Math"] += 5;
    m["Bob"]["Math"] = 20;
    m["Alice"]["Science"] = 30;
    m["Bob"]["Science"] += 0;  // ← 注意这行！
    /*
    现在m的结构如下：
    m = {
        "Alice": {
            "Math": 15,
            "Science": 30
        },
        "Bob": {
            "Math": 20,
            "Science": 0
        }
    }
    其中，m["Alice"]["Math"]的值是15，因为我们先将其增加了10，然后又增加了5。m["Bob"]["Science"]的值是0，因为我们将其增加了0，虽然没有改变它的值，但它仍然存在于map中。访问m["Bob"]["Science"]会返回0，但它并没有被删除，所以size()仍然会计算它。
    */

    cout << m.size() << endl;// 输出: 2，因为m中有两个键值对，分别是"Alice"和"Bob"。
    cout << m["Alice"].size() << endl;// 输出: 2，因为m["Alice"]是一个map<string, int>类型的对象，它包含两个键值对，分别是"Math"和"Science"。
    cout << m["Bob"].size() << endl;// 输出: 2，因为m["Bob"]也是一个map<string, int>类型的对象，它也包含两个键值对，分别是"Math"和"Science"。

    // for (auto& outer : m) {
    //     for (auto& inner : outer.second) {
    //         cout << outer.first << " "
    //              << inner.first << " "
    //              << inner.second << endl;
    //     }
    // }
    for (auto outer = m.begin(); outer != m.end(); ++outer) {
        for (auto inner = outer->second.begin(); inner != outer->second.end(); ++inner) {
            cout << outer->first << " "
                 << inner->first << " "
                 << inner->second << endl;
        }
    }
    /*输出：
    Alice Math 15
    Alice Science 30
    Bob Math 20
    Bob Science 0
    */
    return 0;
}