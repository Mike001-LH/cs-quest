// Lesson 5: Dynamic Arrays — using new[] and delete[] for arrays on the heap
// Author: Mike (based on Course Instructor’s pointer demo style, CSCI 60)
// Date: 10/18/2025
//
// Overview:
// 1️ Create a dynamic array on the heap using new[]
// 2️ Fill it with values and print its contents
// 3️ Resize the array by allocating new memory and copying values
// 4️ Release heap memory using delete[]
// 5️ Show what happens if you forget delete[]
//
// This demo builds on Lesson 4 (usingTheHeap), but focuses specifically
// on dynamic arrays instead of single variables.
//
// Concept reminder:
// - new[] allocates memory on the HEAP, returns a pointer
// - delete[] frees that heap memory
// - Stack memory is freed automatically, but heap memory must be freed manually
// - Dynamic arrays allow runtime size control, but YOU must manage memory.

//回顾一下堆和栈的区别：
//栈（Stack）是由编译器自动管理的内存区域，用于存储局部变量和函数调用信息，栈内存的分配和释放速度很快，但大小有限，通常在几MB到几十MB之间
// 举个例子：当我们在函数内部定义一个变量时，这个变量会被分配在栈上，当函数结束时，这个变量会自动被释放
// 代码示例：
// void func() {
//    int x = 10; // x is allocated on the stack
//   // do something with x
// } // x is automatically deallocated when func() returns
// 
// 相比之下，
//堆（Heap）是由程序员手动管理的内存区域，用于存储动态分配的对象和数据，堆内存的大小仅受系统可用内存限制，但分配和释放速度较慢，容易产生内存泄漏和碎片化问题
// 举个例子：当我们使用new关键字动态分配一个对象时，这个对象会被分配在堆上，程序员需要手动使用delete关键字来释放这个对象，否则会导致内存泄漏
// 代码示例：
// void func() {
//    int* p = new int(20); // p points to an integer allocated on the heap
//   // do something with *p
//    delete p; // manually deallocate the memory when done
// } // if we forget delete p, we have a memory leak

// Dynamic Arrays vs. Static Arrays:
//静态数组的大小在编译时就确定了，而动态数组的大小可以在运行时由用户输入决定
//具体而言，动态数组是通过new关键字在堆上分配内存来实现的，使用delete关键字来释放内存
//静态数组的语法是：type arrayName[size]; 其中type是数据类型，arrayName是数组名，size是数组大小
//动态数组的语法是：type* arrayName = new type[size]; 其中type是数据类型，arrayName是数组名，size是数组大小
//我们分步解释一下动态数组语法每一部分的含义：
//1. type*：表示arrayName是一个指向type类型的指针，因为动态数组是在堆上分配的
//2. arrayName：表示数组的名字，可以通过这个名字来访问数组元素
//3. = new type[size]：表示在堆上分配一个type类型的数组，大小为size，并将其地址赋值给arrayName指针

#include <iostream>
using namespace std;

void waitForUser(); // same utility pause function from earlier lessons
void lessonDynamicArrays();

int main() {
    lessonDynamicArrays();
}

// --------------- LESSON 5: DYNAMIC ARRAYS --------------- //
void lessonDynamicArrays() {
	cout << "\nLESSON 5: Using dynamic arrays on the heap\n\n";//使用堆上的动态数组

	cout << "Step 1️: Allocate a dynamic array using new[]\n\n";//第一步：使用new[]分配动态数组

	int size;// array size
	cout << "Enter array size: ";//输入数组大小
	cin >> size;// get size from user
	//new的意思是“分配内存”，它会在堆上分配指定类型和数量的内存，并返回一个指向该内存块的指针
	//用法是：type* ptr = new type[size]; 其中type是数据类型，ptr是指向该类型的指针，size是数组大小
    int* arr = new int[size]; // allocate array of given size on heap //创建动态数组
	//这里指针arr指向堆上的动态数组，arr本身是在栈上分配的，
    {
        cout << "int *arr = new int[size];\n\n";
    }

    cout << "Enter " << size << " integers:\n";//输入数组大小
    for (int i = 0; i < size; i++) {
		cin >> arr[i];//挨个输入数组元素
    }

	cout << "\nArray contents (using pointer arithmetic):\n";//使用指针算术输出数组内容（pointer arithmetic）
    for (int i = 0; i < size; i++) {
		cout << "*(arr + " << i << ") = " << *(arr + i) << endl;//输出：*(arr + i) = arr[i]
		//*(arr + i)的意思是“访问指针arr偏移i个元素后的值”，相当于数组下标arr[i]
		//举个例子，比方说动态数组arr有5个元素，分别是10, 20, 30, 40, 50，那么这个for循环会输出：
		//*(arr + 0) = 10 // i=0时，访问arr的第0个元素
		//*(arr + 1) = 20 // i=1时，访问arr的第1个元素
		//*(arr + 2) = 30 // i=2时，访问arr的第2个元素
		//*(arr + 3) = 40 // i=3时，访问arr的第3个元素
		//*(arr + 4) = 50 // i=4时，访问arr的第4个元素
    }

    waitForUser();

	cout << "Step 2️: Resizing — create a new array with extra space\n\n";//第二步：调整大小——创建一个具有额外空间的新数组
    cout << "How many extra elements do you want to add? ";
	int extra;// number of extra elements
	cin >> extra;// get extra size from user

	int* bigger = new int[size + extra]; // new larger array //我们创建了一个新的动态数组bigger，它的大小是原来数组size加上extra，用来存储更多的元素
    {
        cout << "int *bigger = new int[size + extra];\n\n";
    }

	// Copy old contents//先把原数组arr的内容复制到新数组中
    for (int i = 0; i < size; i++) {
		bigger[i] = arr[i];//把对应位置的元素复制过去
    }

    // Fill new entries
	cout << "Enter " << extra << " extra integers:\n";//让用户输入额外的元素，extra个
    for (int i = size; i < size + extra; i++) {
		cin >> bigger[i];//把用户输入的额外元素存储到新数组bigger的后面位置
    }

	cout << "\nOld array (arr): ";//显示旧数组内容
	for (int i = 0; i < size; i++) cout << arr[i] << " ";//挨个输出旧数组元素
	cout << "\nNew array (bigger): ";//显示新数组内容
	for (int i = 0; i < size + extra; i++) cout << bigger[i] << " ";//挨个输出新数组元素
    cout << endl;

    waitForUser();

	cout << "Step 3️: Delete old heap memory before reassigning pointers\n\n";//第三步：在重新分配指针之前删除旧的堆内存
	delete[] arr;//在释放旧数组的堆内存之前，我们先用delete[]操作符释放掉arr指向的旧数组内存，避免内存泄漏//这里之所以用delete[]而不是delete，是因为arr指向的是一个动态数组，而不是单个变量
	arr = bigger;//然后我们把指针arr重新指向新数组bigger，这样arr就指向了新的、更大的数组
	bigger = nullptr;//最后，我们把bigger指针设置为nullptr，避免悬空指针（dangling pointer）的问题
	//我们之所以删掉旧数组arr之后将arr指向新数组bigger，是因为我们希望继续使用arr这个名字来访问新的、更大的数组
	//bigger指针之所以要设置为nullptr，是因为我们已经不再需要它指向新数组了，避免误用。而此时arr已经指向了新数组，因此内存和指针都得到了正确管理

    {
		cout << "delete[] arr; // free old heap array\n";//释放旧数组的堆内存
		cout << "arr = bigger;  // redirect to new array\n";//重新指向新数组
		cout << "bigger = nullptr; // avoid dangling pointer\n\n";//避免悬空指针
	}//这三步很重要，确保我们正确管理堆内存，避免内存泄漏和悬空指针问题

	cout << "Now arr points to new array contents:\n";//现在arr指向新数组的内容
    for (int i = 0; i < size + extra; i++) {
		cout << arr[i] << " ";//挨个输出新数组元素
    }
    cout << endl;

    waitForUser();

	cout << "Step 4️: Delete final array to avoid memory leaks\n\n";//第四步：删除最终数组以避免内存泄漏
	delete[] arr;//最后，我们用delete[]操作符释放掉arr指向的动态数组内存，避免内存泄漏
	arr = nullptr;//把arr指针设置为nullptr，避免悬空指针问题
    {
		cout << "delete[] arr;\narr = nullptr;\n\n";//释放最终数组并避免悬空指针
    }

	cout << "✅ All heap memory freed successfully.\n";//成功释放所有堆内存
    cout << "\nEND OF LESSON 5.\n";
}

// Utility pause function
void waitForUser() {
    cout << "\nContinue (y/n)? ";
    string input;
    cin >> input;
    if (toupper(input[0]) == 'N') exit(0);
    cout << endl;
}
