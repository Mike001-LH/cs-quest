/*
Question 3 (4 points)

Assume a multimap contains the following pairs:

(3,60)
(6,50)
(6,10)

Write a complete C++ program that:

Inserts the pairs

Deletes only the first occurrence of key 6

Prints the contents of the multimap after deletion
*/

#include <iostream>
#include <map>
using namespace std;

int main() {
    multimap<int, int> mp;
    mp.insert(make_pair(3, 60));//Inserts the pairs
    mp.insert(make_pair(6, 50));
    mp.insert(make_pair(6, 10));
    auto pos = mp.find(6);
    if (pos != mp.end()) {//pos是一个迭代器，指向第一个键为6的元素，如果找到了，就删除这个元素，mp.end()是一个特殊的迭代器，表示容器的末尾，如果pos等于mp.end()，说明没有找到键为6的元素。
        mp.erase(pos);//Deletes only the first occurrence of key 6
    }
    multimap<int, int>::iterator itr;
    for (itr = mp.begin(); itr != mp.end(); ++itr) {//Prints the contents of the multimap after deletion
        cout << itr->first << " " << itr->second << endl;
    }
    return 0;
}