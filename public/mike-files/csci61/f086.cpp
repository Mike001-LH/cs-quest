#include <iostream>
#include <map>
using namespace std;
int main() {
    //a)
    map<string, int> m1;
    m1["cat"] = 3;
    m1["apple"] = 1;
    m1["banana"] = 2;
    m1["apple"] += 10;
    m1["dog"];  // ← 注意！

    cout << m1.size() << endl;
    for (auto& p : m1)
        cout << p.first << " " << p.second << endl;
    /*输出：
    4
    apple 11
    banana 2
    cat 3
    dog 0
    */

    //b)
    map<string, map<string, int>> m2;
    m2["X"]["a"] = 5;
    m2["Y"]["b"] = 3;
    m2["X"]["b"] = 7;
    m2["Y"]["a"] += 0;
    m2["Z"];  // ← 注意！
    // 现在m2的结构如下：
    // m2 = {
    //     "X": {
    //         "a": 5,
    //         "b": 7
    //     },
    //     "Y": {
    //         "a": 0,
    //         "b": 3
    //     },
    //     "Z": {
    //     }
    // }

    cout << m2.size() << endl;// 输出: 3，因为m2中有三个键值对，分别是"X"、"Y"和"Z"。
    cout << m2["X"].size() << endl;// 输出: 2，因为m2["X"]是一个map<string, int>类型的对象，它包含两个键值对，分别是"a"和"b"。
    cout << m2["Y"].size() << endl;// 输出: 2，因为m2["Y"]也是一个map<string, int>类型的对象，它也包含两个键值对，分别是"a"和"b"。
    cout << m2["Z"].size() << endl;// 输出: 0，因为m2["Z"]是一个空的map<string, int>类型的对象，它不包含任何键值对。

    for (auto& outer : m2)
        for (auto& inner : outer.second)
            cout << outer.first << " "
                << inner.first << " "
                << inner.second << endl;
    /*输出：
    X a 5
    X b 7
    Y a 0
    Y b 3
    */

    //c)
    multimap<int, string> mm;
    mm.insert({5, "echo"});
    mm.insert({2, "bravo"});
    mm.insert({5, "foxtrot"});
    mm.insert({1, "alpha"});
    mm.insert({2, "charlie"});
    // 现在mm的结构如下：
    // mm = {
    //     1: ["alpha"],
    //     2: ["bravo", "charlie"],
    //     5: ["echo", "foxtrot"]
    // }

    cout << mm.size() << endl;// 输出: 5，因为mm中有五个键值对，分别是(1, "alpha")、(2, "bravo")、(2, "charlie")、(5, "echo")和(5, "foxtrot")。
    cout << mm.count(5) << endl;

    for (auto& p : mm)
        cout << p.first << " " << p.second << endl;
}