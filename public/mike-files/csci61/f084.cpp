#include <iostream>
#include <map>
using namespace std;

int main() {
    map<int, int> m;
    m[1] = 10;
    m[2] = 20;
    m[3] = 30;
    m[4] = 40;
    m[5] = 50;

    // erase from key=2 up to (not including) key=4
    m.erase(m.find(2), m.find(4));//我们调用m.erase(m.find(2), m.find(4))来删除map中键值在2和4之间的元素（不包括键值为4的元素）。find()函数返回一个指向指定键值的迭代器，如果找不到该键值，则返回map.end()。因此，m.find(2)返回一个指向键值为2的元素的迭代器，m.find(4)返回一个指向键值为4的元素的迭代器。erase()函数会删除从m.find(2)到m.find(4)之间的所有元素（不包括m.find(4)指向的元素）。也就是说，键值为2和3的元素会被删除，而键值为1、4和5的元素会保留。

    cout << m[1] << endl;             // 输出: 10
    cout << m[2] << endl;  // ← 注意！ // 输出: 0，因为键值为2的元素已经被删除了，访问m[2]会返回默认值0。
    cout << m[4] << endl;             // 输出: 40
    cout << m.size() << endl;         // 输出: 4, m[2] 被erase后再访问,会返回默认值0，但并没有被删除，所以size()仍然是4

    for (auto it = m.begin(); it != m.end(); ++it)
        cout << it->first << " " << it->second << endl;
    /*输出：
    1 10
    4 40
    5 50
    */

    return 0;
}