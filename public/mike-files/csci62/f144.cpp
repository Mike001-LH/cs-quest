#include<iostream>
#include<string>
#include<vector>
#include<algorithm>
using namespace std;

/*
Create a structure Item that represents an item sold on a website that sells books and music albums. Included in your struct should be the item’s name, author/artist, price, a list of either the chapters or tracks, and its release date.
*/
struct 

struct Item {
    string name;
    string author;
    double price;
    vector<string> contents;
    string releaseDate;
};

void printItem(Item it){
    cout << "Name: " << it.name << ", by" << it.author << endl;
    cout << "Price: " << it.price << endl;
    cout << "contents: ";
    for (const string& c : it.contents){
        cout << c <<", ";
    }
    cout << endl;
    cout << "Released: " << it.releaseDate;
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

