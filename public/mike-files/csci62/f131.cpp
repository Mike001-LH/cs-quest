/*
🧪 Part A（Linux）20 pts
1. 写命令（5分）

列出当前目录所有文件（包含详细信息）
ls -l

2. 写命令（5分）

复制 foo.txt 到 bar.txt
cp foo.txt bar.txt

3. 问答（5分）

rm 命令有什么风险？
rm 命令会永久删除文件，如果不小心使用了 rm -rf / 这样的命令，可能会删除整个系统的文件，导致系统崩溃。

4. 路径题（5分）

你在 /home/a/foo
要访问 /home/a/bar/file.txt

写路径：
cd ../bar

🧪 Part B（g++）20 pts
5. 写命令（10分）

编译 main.cpp：

输出为 program
使用 C++11

g++ main.cpp -o program -std=c++11

6. 判断题（10分）

参数顺序是否影响 g++？
no，参数的顺序不影响 g++ 的编译结果，只要所有必要的参数都包含在命令中即可。

🧪 Part C（Makefile 基础）30 pts
7. 填空（10分）
output: ________
    g++ ________ -o output
答案：
output: main.cpp
    g++ main.cpp -o output

8. 问答（10分）

dependencies 的作用是什么？
dependencies is used to specify which files need to be recompiled when a source file changes. It helps make sure that only the necessary files are recompiled, which can save time during the build process.

9. 判断（10分）

make 每次都会重新编译所有文件
（对 / 错 + 解释）
No，make 会检查每个目标文件的依赖关系，如果源文件没有改变，make 就不会重新编译这个目标文件，这样可以节省编译时间。
no, make will check the timestamps of the source files and the target files, and only recompile the target files if the source files have been modified since the last compilation. This way, make can avoid unnecessary recompilation and save time.

🧪 Part D（Makefile 进阶）30 pts
10. 写 Makefile（15分）

要求：

main.cpp class.cpp
partial compilation
clean

output: main.o class.o
    g++ $^ -o output

%.o: %.cpp
    g++ -c $< -o $@

clean:
    rm *.o output

11. 填空（10分）
变量	含义
$@	?   target
$^	?   all dependencies
$<	?   first dependency

12. 解释（5分）
%.o: %.cpp
all .o files depend on their corresponding .cpp files, and the command to compile them is g++ -c $< -o $@, where $< is the first dependency (the .cpp file) and $@ is the target file (the .o file). This rule allows for partial compilation, meaning that only the .cpp files that have changed will be recompiled into .o files, which can save time during the build process.
*/