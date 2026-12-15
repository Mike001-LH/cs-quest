#include <iostream>
#include <deque>

using namespace std;

int main() {
    deque<int> myDeque;

    myDeque.push_back(1);
    myDeque.push_back(2);
    myDeque.push_back(3);
  
    myDeque.push_front(0);
    myDeque.push_front(-1);

    // while(!myDeque.empty())
    // {
    //     cout << myDeque.front() << " ";
    //     myDeque.pop_front();
    // }
    
    // while(!myDeque.empty())
    // {
    //     cout << myDeque.back() << " ";
    //     myDeque.pop_back();
    // }
    
    cout << "Elements in the deque: ";
    for (int i = 0; i < myDeque.size(); ++i) {
        cout << myDeque[i] << " ";
    }
    cout << endl;

    
    myDeque.pop_back();
    myDeque.pop_front();


    cout << "Elements in the deque after removal: ";
    for (int i = 0; i < myDeque.size(); ++i) {
        cout << myDeque[i] << " ";
    }
    cout << endl;

    return 0;
}
