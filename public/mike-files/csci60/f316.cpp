#include <iostream>
using namespace std;

int main() {
	void max_avg(int a[], int size, int* max, int* avg);//返回最大值和平均值
	void shuffle(int* a, int* b, int* c);//重新排列三个值，使得a指向最小值，b指向中间值，c指向最大
	int* max_addr(int a[], int size);//返回数组中最大值的地址
	//测试max_avg
	int arr1[] = { 1,2,3,4,5 };
	int max1, avg1;
	max_avg(arr1, 5, &max1, &avg1);
	cout << "max: " << max1 << ", avg: " << avg1 << endl;
	//测试shuffle
	int x = 10, y = 5, z = 7;
	shuffle(&x, &y, &z);
	cout << "after shuffle: a=" << x << ", b=" << y << ", c=" << z << endl;
	//测试max_addr
	int arr2[] = { 3, 1, 4, 1, 5, 9, 2, 6, 5 };
	int* maxAddress = max_addr(arr2, 9);
	cout << "address of arr2 is: " << &arr2 << " max value in arr2 is: " << *maxAddress << " at address: " << maxAddress << endl;
	return 0;
}

//write a function void max_avg(int a[], int size, int *max, int *avg) that stores the maximum of the values in a into the memory max points to,
// and stores the average of the values into the memory avg points to.
void max_avg(int a[], int size, int* max, int* avg) {//传入数组，数组大小，最大值指针，平均值指针
	int average = 0;
	int total = 0;
	int maximum = 0;
	for (int i = 0; i < size; i++) {
		total += a[i];
		if (a[i] > maximum) {
			maximum = a[i];
		}
	}
	average = total / size;
	//max=&maximum  //error, max 是按值传递的指针副本，改它的地址不会影响原指针，应改为 *max = maximum;而且出了这个循环 maximum 就没用了，所以直接赋值给 *max 就行，我们要的是值，不是地址
	*max = maximum;
	*avg = average;
}

//write a function void shuffle (int* a, int* b, int* c) that will ensure that of the three original values stored at addresses a, b, and c,
// the smallest value is stored at address a, the largest is stored at address c, and the middle value is stored at address b. 
//a指向最小值，b指向中间值，c指向最大值
void shuffle(int* a, int* b, int* c) {
	int max, mid, min;
	//method 1: bubble sort
	/*for (int i = 0; i < (*a + *b + *c); i++) {
		int end = 0;//0:min,1:mid,2:max
		if (i == *a && end ==0) {//find min
			min = *a;
			end++;
		}
		if (i == *b && end == 0) {//find min
			min = *b;
			end++;
		}
		if (i == *c && end == 0) {//find min
			min = *c;
			end++;
		}
		if (i == *a && end == 1) {//find mid
			mid = *a;
			end++;
		}
		if (i == *b && end == 1) {//find mid
			mid = *b;
			end++;
		}
		if (i == *c && end == 1) {//find mid
			mid = *c;
			end++;
		}
		if (i == *a && end == 2) {//find max
			max = *a;
			end++;
		}
		if (i == *b && end == 2) {//find max
			max = *b;
			end++;
		}
		if (i == *c && end == 2) {//find max
			max = *c;
			end++;
		}
	}
	*a = min;
	*b = mid;
	*c = max;
	*/

	//method 2: compare
	/*if (*a > *b) {
		if (*a > *c) {
			{
				max = *a;
				if (*b > *c) {
					mid = *b;
					min = *c;
				}
				else {
					mid = *c;
					min = *b;
				}
			}
		}
		else {
			max = *c;
			mid = *a;
			min = *b;
		}
	}
	else {
		if(*b>*c){
			max = *b;
			if (*a > *c) {
				mid = *a;
				min = *c;
			}
			else {
				mid = *c;
				min = *a;
			}
		}
		else {
			max = *c;
			mid = *b;
			min = *a;
		}
	}
	*a = min;
	*b = mid;
	*c = max;

	//this is the tree structure of the above code, this shows how the comparisons are made
 //                     (*a > *b) ?
 //                    /           \
 //                 √ /             \ ×
 //                  /               \
 //           (*a > *c) ?           (*b > *c) ?
 //              /   \                /      \
 //           √ /     \ ×           √/        \×
 //            /       \            /          \
 //  [max=*a, mid=*b,  [max=*c,    [max=*b,    [max=*c,
 //   min=*c]           mid=*a,     mid=*a,     min=*b,
 //                     min=*b]     min=*c]    min=*a]

	*/
	//method 3: simple swap(most convenient)
	//a指向最小值，b指向中间值，c指向最大值
	//is b biggest?
	if (*b > *c && *b > *a) {
		//swap a and b
		int temp = *c;
		*c = *b;
		*b = temp;//让a和b互换
	}
	//is a biggest?
	if (*a > *c && *a > *b) {
		//swap a and c
		int temp = *c;
		*c = *a;
		*a = temp;//让a和c互换
	}
	//is a > b?
	if (*a > *b) {
		//swap b and c
		int temp = *b;
		*b = *a;
		*a = temp;//让b和c互换
	}//now a is max, b is mid, c is min
}    //a指向最小值，b指向中间值，c指向最大值


//method1: pointer arithmetic
//write a function int* max_addr(int a[], int size) that returns the address where the maximum value in the array occurs. //中文：返回数组中最大值的地址
//知识点详解：指针函数，返回值是指针类型，返回的是数组中最大值的地址
int* max_addr(int a[], int size) {
	int* maxAddress = &a[0];//we need to get the address of the max value, so we use a pointer to store it
	for (int i = 0; i < size; i++) {//loop through the address in the array one by one
		if (a[i] > *maxAddress) {
			maxAddress = &a[i];//if we find a bigger value, update the maxAddress
		}
	}
	return maxAddress;//return the address of the max value
}

//method2:
//int* max_addr(int a[], int size) {
//	int* biggest = &a[0];
//	for (int i = 0; i < size; i++) {
//		if (*biggest < a[i]) {
//			biggest = &a[i];
//		}
//	}
//	return biggest;
//}
/*
output:
max: 7, avg: 4
after shuffle: a=10, b=7, c=5
max value in arr2 is: 9 at address: 0x7ffffcbf4
*/