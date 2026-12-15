#include<iostream>
#include<map>
#include<string>
using namespace std;

int main() {
    map<string, string> myMap;

    myMap["us"] = "United States";
    myMap["ca"] = "Canada";
    myMap["mx"] = "Mexico";

    cout << myMap["us"] << endl; // Output: United States

    map<string, string>::iterator it;

    for (it = myMap.begin(); it != myMap.end(); ++it) {
        cout << it->first << ": " << it->second << endl;
    }

    //------分割线------

    map<string, int> myMap2;

    myMap2.insert(make_pair("Mercury", 1));
    myMap2.insert(make_pair("Venus", 2));
    myMap2.insert(make_pair("Earth", 3));

    myMap2["Mars"] = 4;

    cout << myMap2["Earth"] << endl; // Output: 3
    cout << myMap2["Jupiter"] << endl; // Output: 0 (default value for int)
    cout << myMap2.size() << endl; // Output: 4

    //------分割线------

    map<char, int> first;

    first['a'] = 10;
    first['b'] = 20;
    first['c'] = 30;
    first['d'] = 40;

    map<char, int>::iterator it2;

    for (it2 = first.begin(); it2 != first.end(); ++it2) {
        cout << it2->first << ": " << it2->second << endl;
    }

    //------分割线------接下来是searching

    int index;

    cout << "Enter key to search: ";
    cin >> index;

    map<int,int> demo;

    //Insert elements
    demo.insert(make_pair(1,20));
    demo.insert(pair<int,int>(2,10));

    // Search for key
    auto iter = demo.find(index);

    if(iter == demo.end())
        cout <<"Key not present";
    else
        cout <<"Key-value pair present:"
        <<iter->first << " " << iter->second;
    return 0;
}