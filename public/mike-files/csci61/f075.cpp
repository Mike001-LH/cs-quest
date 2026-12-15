/*
## Question 3: 代码题 — Multimap + equal_range [10 pts]

A post office stores zip codes by city. Input format:
```
CityName ZipCode
```
Terminated by `"END 0"`. Multiple zip codes per city are allowed.

**(a)** Store data in `multimap<string, int>`. Print all entries sorted by city name. [3 pts]

**(b)** Ask user for a city name. Use `equal_range()` to print all zip codes for that city. If city not found, print `"City not found"`. [4 pts]

**(c)** Ask user for a city name. Use `erase()` with iterator to delete only the **first** zip code of that city. Print the updated multimap. [3 pts]

**Example:**

Input:
```
SantaClara 95050
Dallas 75252
SantaClara 95051
Dallas 75001
SantaClara 95052
END 0
SantaClara
Dallas
```

Output (a):
```
Dallas 75001
Dallas 75252
SantaClara 95050
SantaClara 95051
SantaClara 95052
```

Output (b):
```
SantaClara zip codes:
95050
95051
95052
```

Output (c) — delete first Dallas:
```
--- After erasing first zip of Dallas ---
Dallas 75252
SantaClara 95050
SantaClara 95051
SantaClara 95052
*/
#include <iostream>
#include <map>
#include <string>
using namespace std;

int main() {
    multimap<string, int> cities;
    string city;
    int zip;

    // Part (a): read input
    while (cin >> city >> zip) {
        if (city == "END" && zip == 0) break;
        cities.insert(make_pair(city, zip));
    }

    // Print all entries (multimap auto-sorts by key)
    for (multimap<string,int>::const_iterator i = cities.begin();
         i != cities.end(); ++i)
        cout << i->first << " " << i->second << endl;

    // Part (b): equal_range search
    string search;
    cin >> search;
    auto range = cities.equal_range(search);

    if (range.first == range.second)
        cout << "City not found" << endl;
    else {
        cout << search << " zip codes:" << endl;
        for (auto it = range.first; it != range.second; ++it)
            cout << it->second << endl;
    }

    // Part (c): erase only first zip of a city
    string eraseCity;
    cin >> eraseCity;

    auto it = cities.find(eraseCity);
    if (it != cities.end())
        cities.erase(it);  // erase(iterator) = only first occurrence

    cout << "--- After erasing first zip of "
         << eraseCity << " ---" << endl;
    for (auto& p : cities)
        cout << p.first << " " << p.second << endl;

    return 0;
}