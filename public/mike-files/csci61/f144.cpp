#include <iostream>
#include <map>
using namespace std;

int main() {
    multimap<int, int> demo;
    //Insert elements
    demo.insert(make_pair(1, 10));
    demo.insert(pair<int, int>(2, 20));
    demo.insert(pair<int, int>(2, 10));

    auto iter = demo.equal_range(2);//涵盖了所有key为2的元素

    for (auto it = iter.first; it != iter.second; ++it) {//iter.first是key为2的第一个元素，iter.second是key为2的最后一个元素的下一个位置
        cout << it->first << ": " << it->second << endl;
    }
}