#include <iostream>
#include <deque>//deque是双端队列的标准库实现

using namespace std;

int main() {
    deque<int> myDeque;

    // Push elements to the back
    myDeque.push_back(1);// deque now contains: 1
    myDeque.push_back(2);// deque now contains: 1, 2
    myDeque.push_back(3);// deque now contains: 1, 2, 3

    // Push elements to the front
    myDeque.push_front(0);// deque now contains: 0, 1, 2, 3
    myDeque.push_front(-1);// deque now contains: -1, 0, 1, 2, 3

    // Access elements by index
    cout << "Elements in the deque: ";
    for (int i = 0; i < myDeque.size(); ++i) {
        cout << myDeque[i] << " ";
    }// Outputs: -1 0 1 2 3
    cout << endl;

    // Remove elements from the back and front
    myDeque.pop_back();// removes 3
    myDeque.pop_front();// removes -1

    // Access elements by index after removal
    cout << "Elements in the deque after removal: ";
    for (int i = 0; i < myDeque.size(); ++i) {
        cout << myDeque[i] << " ";
    }// Outputs: 0 1 2
    cout << endl;

    return 0;
}

/*
The STL <deque> class

• max_size() : Returns the maximum number of elements that a deque container can hold.

• push_front() : This function is used to push elements into a deque from the front.

• push_back() : This function is used to push elements into a deque from the back.

• pop_front(): This function is used to pop or remove elements from a deque from the front.

• pop_back(): This function is used to pop or remove elements from a deque from the back.

•begin(): is used to return an iterator pointing to the first element of the deque.

•end(): is used to return an iterator pointing to the last element of the deque

•empty() : empty() function is used to check if the deque is empty or not.

•size() :size() function is used to return the number of elements in the deque.

•front() : front() function is used to reference the first element of the deque.

•back(): back() function is used to reference the last element of the deque.
*/