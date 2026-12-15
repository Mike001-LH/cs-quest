/*
题目二：面向对象设计 - 图形类
题目描述：设计一个图形类体系，包括基类Shape和派生类Circle、Rectangle，要求使用多态性实现面积计算。
具体要求：1.创建抽象基类Shape
2.创建派生类Circle和Rectangle
3.在main函数中演示多态性
*/

#include <iostream>
#include <vector>
using namespace std;

class Shape {
public:
    virtual double area() = 0;
    Shape(string c) : color(c) {}
    virtual ~Shape() {}
    void printColor() {
        cout << "Color: " << color << endl;
    }
protected:
    string color;
};

class Circle : public Shape {
private:
    double radius;
public:
    Circle(double r, string c) : Shape(c), radius(r) {}
    double area() {
        return 3.1415926 * radius * radius;
    }
};

class Rectangle : public Shape {
private:
    double width, height;
public:
    Rectangle(double w, double h, string c) : Shape(c), width(w), height(h) {}
    double area() {
        return width * height;
    }
};

int main() {
    vector<Shape*> shapes;
    shapes.push_back(new Circle(5, "Red"));
    shapes.push_back(new Rectangle(4, 6, "Blue"));
    double totalArea = 0;
    for (Shape* s : shapes) {
        s->printColor();
        cout << "Area: " << s->area() << endl;
        totalArea += s->area();
    }
    for (Shape* s : shapes) {
        delete s;
    }
    cout << "Total Area: " << totalArea << endl;
    return 0;
}
/*
最终输出如下：
Color: Red
Area: 78.5398
Color: Blue
Area: 24
Total Area: 102.54
*/
