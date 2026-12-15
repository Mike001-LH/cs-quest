/*
1. (5 points) Given the makefile below:

a. What is the purpose of the $@ in the first target? That is, what does it mean and what does it do?
$@ is the name of the target being generated. Over here, it is output, which is the executable file. So, when the first target is executed, $@ will be replaced with output, and the command will be g++ main.o class1.o class2.o class3.o -o output, which compiles the object files into an executable named output.

b. What is the purpose of the -c in the second target? That is, what does it mean and what does it do?
-c means "compile only". It tells the compiler to compile the source file into an object file without linking. In this case, it compiles the .cpp files into .o files, which are object files that can later be linked together to create the final executable.

output: main.o class1.o class2.o class3.o 
    g++ $ˆ -o $@

%.o: %.cpp 
    g++ -c $< -o $@
*/

/*
2. (5 points) BFS: Given the graph represented by the adjacency lists below, carry out breadth first search starting at vertex 0. You must show the contents of the queue at each step.

0: 1, 2, 4 
1: 0, 2, 3 
2: 0, 1, 3, 7 
3: 1, 2 
4: 0, 5, 6 
5: 4, 7 
6: 4, 7 
7: 2, 5, 6

Step 1: Start at vertex 0. Queue: [0]
Step 2: traversal: [0], Queue: [1, 2, 4]
Step 3: traversal: [0, 1], Queue: [2, 4, 3]
Step 4: traversal: [0, 1, 2], Queue: [4, 3, 7]
Step 5: traversal: [0, 1, 2, 4], Queue: [3, 7, 5, 6]
Step 6: traversal: [0, 1, 2, 4, 3], Queue: [7, 5, 6]
Step 7: traversal: [0, 1, 2, 4, 3, 7], Queue: [5, 6]
Step 8: traversal: [0, 1, 2, 4, 3, 7, 5], Queue: [6]
Step 9: traversal: [0, 1, 2, 4, 3, 7, 5, 6], Queue: []
*/