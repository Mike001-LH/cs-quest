#include<iostream>
#include<set>
#include<string>
#include<vector>
#include"network.h"

using namespace std;

//argc is the number of "letters" in the command line, including the program name itself
//argv is what the letters are, like argv[0] is program name, argv[1] is the first parameter
//EX: ./a.out users.txt, then argc is 2, argv[0] is "./a.out", argv[1] is "users.txt"

//helper function: print one path or vector
void printVector(const vector<int>& v) {
    if (v.empty()) {
        cout << "Empty path." << endl;
        return;
    }
    for (size_t i = 0; i < v.size(); i++) {
        cout << v[i];
        if (i != v.size() - 1) {
            cout << " -> ";
        }
    }
    cout << endl;
}

//helper function: print groups
void printGroups(const vector<vector<int>>& groups) {
    if (groups.empty()) {
        cout << "No groups found." << endl;
        return;
    }
    for (int i = 0; i < groups.size(); i++) {
        cout << "Group " << i + 1 << ": ";
        printVector(groups[i]);
    }
}


int main(int argc, char *argv[]) {
    //first check whether the file names are provided on the command line
    // if (argc < 2) {//if argc<2, it means ./a.out is run without input file name.
    //     cout << "Please provide the input file." << endl;
    //     return 0;
    // }
    if (argc < 3) {//you should run your code now with ./myExecutable users.txt posts.txt
        cout << "Please provide both users and posts files." << endl;
        return 0;
    }

    //create a Network object and read users from the input file
    Network net;

    //ps: readUsers()作用是从文件读取用户信息并添加到network中，返回成功读取的用户数量
    int result = net.readUsers(argv[1]);//result是成功读取的用户数量，如果result是-1，说明文件无法打开。
    if (result == -1) {//if result is -1, it means the file cannot be opened.
        cout << "File can't be opened." << endl;
        return 0;
    }
    //read posts from the input file
    int postResult = net.readPosts(argv[2]);//the number of posts successfully read from the file.
    if (postResult == -1) {
        cout << "Posts file can't be opened." << endl;
        return 0;
    }

    int option;//used to store different options for the user

    cout << endl;
    cout << "1. Add a user" << endl;
    cout << "Format: 1 FirstName LastName Year Zip     Example: 1 Jason Chen 2001 95053" << endl;
    cout << "2. Add friend connection" << endl;
    cout << "Format: 2 FirstName1 LastName1 FirstName2 LastName2     Example: 2 Aled Montes Sandhya Krish" << endl;
    cout << "3. Delete friend connection" << endl;
    cout << "Format: 3 FirstName1 LastName1 FirstName2 LastName2     Example: 3 Aled Montes Leo Griffin" << endl;
    cout << "4. Write to file" << endl;
    cout << "Format: 4 OutputFileName     Example: 4 users_new.txt" << endl;
    //HW2 options
    cout << "0. Test shortest path" << endl;
    cout << "Format: 0 fromID toID     Example: 0 0 3" << endl;
    cout << "6. Test distance user" << endl;
    cout << "Format: 6 fromID distance     Example: 6 0 2" << endl;
    cout << "7. Test suggest friends" << endl;
    cout << "Format: 7 whoID     Example: 7 0" << endl;
    cout << "8. Test groups" << endl;
    cout << "Format: 8" << endl;
    cout << "Any other number to exit" << endl;
    cout << endl;

    while(true){
        cout << endl;
        
        //HW3 options, the original option 5 is now option 0
        cout << "5: view the most recent posts for a particular person." << endl;
        cout << "Format 5 FirstName LastName NumberOfPosts " << " example: 5 Aled Montes 4 " << endl;
        cout << endl;

        cin >> option;
        if (option == 1) {//add a new user to the network
            //1 Jason Chen 2001 95053
            string firstName, lastName;
            int year, zip;

            cin >> firstName >> lastName >> year >> zip;
            string fullName = firstName + " " + lastName;

            set<int> emptyFriends;//new users have no friends, so we create an empty set for friends
            User* newUser = new User(net.numUsers(), fullName, year, zip, emptyFriends);//create a new user
            net.addUser(newUser);//add the new user to the network
        }
        else if (option == 2) {//add a connection between two users
            //2 Aled Montes Sandhya Krish
            string firstName1, lastName1, firstName2, lastName2;
            cin >> firstName1 >> lastName1 >> firstName2 >> lastName2;
            string fullName1 = firstName1 + " " + lastName1;
            string fullName2 = firstName2 + " " + lastName2;
            int result = net.addConnection(fullName1, fullName2);//result is 0 if the connection is successfully added, -1 if either user is not found
            if (result == -1) {
                cout << "Failed to add connection." << endl;
            }
        }
        else if (option == 3) {//delete a connection between two users
            //3 Aled Montes Sandhya Krish
            string firstName1, lastName1, firstName2, lastName2;
            cin >> firstName1 >> lastName1 >> firstName2 >> lastName2;
            string fullName1 = firstName1 + " " + lastName1;
            string fullName2 = firstName2 + " " + lastName2;
            int result = net.deleteConnection(fullName1, fullName2);//result is 0 if the connection is successfully deleted, -1 if either user is not found or there is no connection between them
            if (result == -1) {
                cout << "Failed to delete connection." << endl;
            }
        }
        else if (option == 4) {//write information of all users into the output file
            //4 users_new.txt
            string outFile;
            cin >> outFile;
            
            int result = net.writeUsers(&outFile[0]);//outFile[0] is the first character, the number of users written to the file
            if (result == -1) {
                cout << "Failed to write users to file." << endl;
            }
            else {
                cout << result << " users written to file." << endl;
            }
        }
        else if (option == 0) {//test shortest path
            int from, to;
            cin >> from >> to;
            vector<int> path = net.shortestPath(from, to);
            cout << "Shortest path: ";
            printVector(path);
        }
        else if (option == 6) {
            int from, distance, to;
            cin >> from >> distance;
            vector<int> path = net.distanceUser(from, to, distance);
            cout << "Path to user at distance " << distance << ": ";
            printVector(path);
        }
        else if (option == 7) {
            int who, score;
            cin >> who;
            vector<int> suggestions = net.suggestFriends(who, score);
            cout << "Suggested friends with score " << score << ": ";
            printVector(suggestions);
        }
        else if (option == 8) {
            vector<vector<int>> groups = net.groups();
            printGroups(groups);
        }
        
        //hw3 option: view the most recent posts for a particular person, including both public and private posts, sorted from the newest to the oldest.
        else if (option == 5) {
            string firstName, lastName;
            int howMany;
            cin >> firstName >> lastName >> howMany;
            string fullName = firstName + " " + lastName;

            int id = net.getId(fullName);//change name to id in order to use getPostsString to use id to get the posts string
            if (id == -1) {
                cout << "User not found." << fullName << endl;
            }
            else {
                //showOnlyPublic is false, so both public and private posts will be shown on the user's page.
                cout << net.getPostsString(id, howMany, false) << endl;
            }
        }

        else{//other options exit the program
            cout << endl;
            break;
        }
    }

    return 0;
}



   