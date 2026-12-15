#include <iostream>
using namespace std;

int main(){

  int n1=53, n2=72;
  int *p1=&n1, *p2=&n2;
  double n4=6.3, *p4=&n4;
  //which of the following do or don't compile?  Why or why not?
  n4 = n1;//Step 1
  n1 = n4;//Step 2
  p1 = p4;//Step 3
  p2 = &p1;//Step 4
  p4 = &n1;//Step 5
  &n1 = &n2;//Step 6
  *p1 = *p2;//Step 7
  
  return 0;
}
