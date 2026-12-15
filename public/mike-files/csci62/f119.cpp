/*
Structs
Part A: Online shopping
1.

Create a structure Item that represents an item sold on a website that sells books and music albums.

Included in your struct should be:

the item’s name
author/artist
price
a list of either the chapters or tracks
its release date
2.

Write code for two functions:

void printItem(Item it)

that prints out all of its information in a nice format, and

void initializeItem(Item& it)

that prompts the user to fill in all of an item’s information.

Include a main function which calls these.

3.

Write code for a function

double fillCart(Item a[], int size)

that shows the user each item in the array a, asks if they’d like to buy it, and returns the total price of all the items they chose.

A sample execution with this main (lab8amain.txt) is below (>> placed in front of input for clarity only).

Sample Execution
Item: Slaughterhouse 5, by Kurt Vonnegut for $7.99
Would you like to "purchase", see more "details", or "pass"?
pass

Item: Let it Be, by The Replacements for $11.49
Would you like to "purchase", see more "details", or "pass"?
>>details

Name: Let it Be, by: The Replacements
Price: 11.49
Contents: I Will Dare, Favorite Thing, We're Comin' Out,
Tommy Gets His Tonsils Out, Androgynous, Black Diamond,
Unsatisfied, Seen Your Video, Gary's Got, Sixteen Blue,
Answering Machine,
Released: 10/2/1984

Would you like to "purchase" or "pass"?
>>purchase

Item: Let It Be, by The Beatles for $16.29
Would you like to "purchase", see more "details", or "pass"?
>>details

Name: Let It Be, by: The Beatles
Price: 16.29
Contents: Two Of Us, Dig A Pony, Across The Universe,
I Me Mine, Dig It, Let It Be, Maggie Mae,
I've Got A Feeling, One After 909,
The Long And Winding Road, For You Blue, Get Back,
Released: 5/11/1970

Would you like to "purchase" or "pass"?
>>pass

Total cost: 11.49

Process returned 0 (0x0)
execution time : 12.529 s
Press any key to continue.
*/
#include <iostream>
#include <vector>
using namespace std;

struct Item
{
    string name;
    string authorArtist;
    double price;
    vector<string> contents; // chapters or tracks
    string releaseDate;
};

void printItem(Item it) {
    cout << "Name: " << it.name << ", by: " << it.authorArtist << endl;
    cout << "Price: " << it.price << endl;
    cout << "Contents: ";
    for (int i = 0; i < it.contents.size(); i++) {
        cout << it.contents[i];
        if (i != it.contents.size() - 1) {
            cout << ", ";
        }
    }
    cout << endl;
    cout << "Released: " << it.releaseDate << endl;
}

void initializeItem(Item& it){
    cout << "Enter item name: ";
    getline(cin, it.name);
    cout << "Enter author/artist: ";
    getline(cin, it.authorArtist);
    cout << "Enter price: ";
    cin >> it.price;
    cin.ignore();
    cout << "Enter number of chapters/tracks: ";
    int numContents;
    cin >> numContents;
    cin.ignore();
    for (int i = 0; i < numContents; i++) {
        cout << "Chapter/Track " << i+1 << ": ";
        string content;
        getline(cin, content);
        it.contents.push_back(content);
    }
    cout << "Enter release date (month/day/year): ";
    getline(cin, it.releaseDate);
}

/*
Part B: An application from Math: Matrices

Matrices are used in mathematics, often to represent vectors or systems of equations. A matrix is a set of numbers arranged in a particular pattern. For example, the following is a 3x3 matrix:

1 5 3
6 3 2
8 6 0

In this problem you will work exclusively with 3x3 matrices.

1.

Create a structure that represents a 3x3 matrix.

Use 3 arrays; one to represent each row in the matrix.

2.

Write code for the function

void printMatrix(Matrix m)

that prints out all of m's information in a nice format.

Include pseudocode for a main function which calls these.

Initialize your matrix using {} notation.

3.

Write code for a function

Matrix add(Matrix m1, Matrix m2)

which returns a new matrix which is the sum of m1 and m2.

Adding matrices works as you might expect, where the sum at each location is the sum of the individual values in those locations; e.g.

1 2 3      9 8 7      10 10 10
4 5 6   +  6 5 4   =  10 10 10
7 8 9      3 2 1      10 10 10
4.

Write code for a function

Matrix sum(Matrix mats[], int size)

that adds up all the matrices in mats and returns the result.
*/

struct Matrix {
    int row1[3];
    int row2[3];
    int row3[3];
};

void printMatrix(Matrix m) {
    cout << m.row1[0] << " " << m.row1[1] << " " << m.row1[2] << endl;
    cout << m.row2[0] << " " << m.row2[1] << " " << m.row2[2] << endl;
    cout << m.row3[0] << " " << m.row3[1] << " " << m.row3[2] << endl;
}

Matrix add(Matrix m1, Matrix m2) {
    Matrix result;
    for (int i = 0; i < 3; i++) {
        result.row1[i] = m1.row1[i] + m2.row1[i];
        result.row2[i] = m1.row2[i] + m2.row2[i];
        result.row3[i] = m1.row3[i] + m2.row3[i];
    }
    return result;
}

Matrix sum(Matrix mats[], int size) {
    Matrix result = {{0, 0, 0}, {0, 0, 0}, {0, 0, 0}};
    for (int i = 0; i < size; i++) {
        result = add(result, mats[i]);
    }
    return result;
}