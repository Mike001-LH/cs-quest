/*
A voting system tracks votes for candidates. Each line of input contains a voter's choice. Multiple voters can vote for the same candidate. Input is terminated by "STOP".
After all votes are counted, print candidates and their vote counts sorted alphabetically.
Example:
Input:
Alice
Bob
Alice
Carol
Bob
Alice
STOP
Output:
Alice 3
Bob 2
Carol 1
*/
#include <iostream>
#include <map>
#include <string>
using namespace std;
int main() {
    map<string, int> voteCount;
    string candidate;
    cout << "Enter votes (one per line), terminated by 'STOP':" << endl;
    while (true) {
        cin >> candidate;
        if (candidate == "STOP") {
            break; // Exit loop on "STOP"
        }
        voteCount[candidate]++; // Increment vote count for the candidate
    }
    // Print candidates and their vote counts sorted alphabetically
    for (const auto& pair : voteCount) {
        cout << pair.first << " " << pair.second << endl;
    }
    return 0;
}