#include <iostream>
#include <queue>

using namespace std;

int main() {
    queue<int> intQueue;

    intQueue.push(1);
    intQueue.push(2);
    intQueue.push(3);

    cout << "Front element: " << intQueue.front() << endl; // Should print 1
    intQueue.pop();
    cout << "Front element after pop: " << intQueue.front() << endl; // Should print 2

    cout << "Queue size: " << intQueue.size() << endl; // Should print 2
    cout << "Is queue empty? " << (intQueue.empty() ? "Yes" : "No") << endl; // Should print No

    return 0;
}