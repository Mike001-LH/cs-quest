/*
Monica's ice cream shop charges $5 per scoop. Given this customer queue:
Queue: 5, 5, 10, 10, 5
Can Monica give correct change to all customers? Show your work step by step.
Customer	Pays	Change Needed	$5 Notes Available	Success?
1	$5			
2	$5			
3	$10			
4	$10			
5	$5			
Final Answer: YES / NO

*/
#include <iostream>
#include <queue>
using namespace std;

void IceCreamCharge(queue<int>& customers) {
    int fiveCount = 0;
    bool availability = true;
    while(!customers.empty()) {
        int bill = customers.front();
        customers.pop();
        if(bill == 5){
            fiveCount++;
            continue;
        }
        else{
            if(fiveCount > 0){
                fiveCount--;
            }
            else{
                availability = false;
                break;
            }
        }
    }
    if(availability){
        cout << "YES" << endl;
    }
    else{
        cout << "NO" << endl;
    }
}