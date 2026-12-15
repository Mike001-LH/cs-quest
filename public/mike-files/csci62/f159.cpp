#include <iostream>
#include <sstream>
#include "network.h"

using namespace std;

int main(int argc, char* argv[]) {

    // 必须用命令行参数
    if (argc < 2) {
        cout << "Usage: ./program filename" << endl;
        return 0;
    }

    Network net;

    // 读文件
    if (net.readUsers(argv[1]) == -1) {
        cout << "Error reading file" << endl;
        return 0;
    }

    int option;

    while (true) {
        cout << "\nOptions:\n";
        cout << "1. Add user\n";
        cout << "2. Add connection\n";
        cout << "3. Delete connection\n";
        cout << "4. Print users (optional)\n";
        cout << "5. Print friends (optional)\n";
        cout << "6. Write to file\n";
        cout << "Other. Exit\n";

        cout << "Enter option: ";
        cin >> option;

        // 🔴 退出条件
        if (option < 1 || option > 6) {
            break;
        }

        cin.ignore(); // 清换行

        // =========================
        // 1. Add user
        // =========================
        if (option == 1) {
            string line;
            getline(cin, line);

            stringstream ss(line);
            string first, last;
            int year, zip;

            ss >> first >> last >> year >> zip;

            string name = first + " " + last;

            int id = net.numUsers();
            set<int> emptyFriends;

            User* user = new User(id, name, year, zip, emptyFriends);
            net.addUser(user);

            cout << "User added." << endl;
        }

        // =========================
        // 2. Add connection
        // =========================
        else if (option == 2) {
            string first1, last1, first2, last2;

            cin >> first1 >> last1 >> first2 >> last2;

            string name1 = first1 + " " + last1;
            string name2 = first2 + " " + last2;

            if (net.addConnection(name1, name2) == -1) {
                cout << "Error adding connection." << endl;
            } else {
                cout << "Connection added." << endl;
            }
        }

        // =========================
        // 3. Delete connection
        // =========================
        else if (option == 3) {
            string first1, last1, first2, last2;

            cin >> first1 >> last1 >> first2 >> last2;

            string name1 = first1 + " " + last1;
            string name2 = first2 + " " + last2;

            if (net.deleteConnection(name1, name2) == -1) {
                cout << "Error deleting connection." << endl;
            } else {
                cout << "Connection deleted." << endl;
            }
        }

        // =========================
        // 6. Write to file
        // =========================
        else if (option == 6) {
            string filename;
            cin >> filename;

            if (net.writeUsers(&filename[0]) == -1) {
                cout << "Error writing file." << endl;
            } else {
                cout << "File written." << endl;
            }
        }
    }

    cout << "Program exiting..." << endl;
    return 0;
}