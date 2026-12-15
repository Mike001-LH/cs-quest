#include<iostream>
#include<string>
#include<vector>
#include<algorithm>
using namespace std;

struct Date {
    int month;
    int day;
    int year;
};

struct Item {
    string name;
    string author;
    double price;
    vector<string> contents;
    int numContents;      // 曲目/章节数量
    Date releaseDate;     // 日期是嵌套struct
};

void printItem(Item it) {
    cout << "Name: " << it.name << ", by: " << it.author << endl;
    cout << "Price: " << it.price << endl;
    cout << "Contents: ";
    for (const string& c : it.contents)
        cout << c << ", ";
    cout << endl;
    cout << "Released: " << it.releaseDate.month << "/"
         << it.releaseDate.day << "/"
         << it.releaseDate.year << endl;
}

void initializeItem(Item& it){
    cout << "Enter name: " << endl;
    getline(cin, it.name);
    cout << "Enter author: " << endl;
    getline(cin, it.author);
    cout << "Enter price: " << endl;
    cin << it.price;
    cin.ignore();
    cout << "Enter release date (e.g. 5/11/1970): ";
    getline(cin, it.releaseDate);
    string track;
    while(getline(cin, track) && track != ""){
        it.contents.push_back(track);
    }
}

double fillCart(Item a[], int size){
    double total = 0.0;
    for (int i = 0; i < size; i++){
        cout << "Item: " << a[i].name << ", by" << a[i].author << " for $" << a[i].price << endl;

        string choice;
        cout << "Would you like to \"purchase\", see more \"details\", or \"pass\"? ";
        cin >> choice;
        // details 之后还可以 purchase 或 pass
        if (choice == "details") {
            printItem(a[i]);
            cout << "Would you like to \"purchase\" or \"pass\"? ";
            cin >> choice;
        }
        if (choice == "purchase"){
            total += a[i].price;
        }
    }
    return total;
}

int main()
{
    Item amazon[3] = {{"Slaughterhouse 5", "Kurt Vonnegut", 7.99},
    {"Let it Be", "The Replacements", 11.49,{"I Will Dare", "Favorite Thing", "We're Comin' Out",
            "Tommy Gets His Tonsils Out","Androgynous","Black Diamond","Unsatisfied",
            "Seen Your Video","Gary's Got","Sixteen Blue","Answering Machine"}, 11, {10, 2, 1984}},
    {"Let it Be", "The Beatles", 16.29, {"Two Of Us", "Dig A Pony","Across The Universe",
            "I Me Mine","Dig It","Let It Be","Maggie Mae","I've Got A Feeling","One After 909",
            "The Long And Winding Road","For You Blue","Get Back"}, 12, {5, 11, 1970}}};

    cout<<"Total cost: "<<fillCart(amazon, 3);
    return 0;
}