#include<iostream>
#include<vector>
using namespace std;

class Shape{
public:
    virtual double area() = 0;
    ~Shape() {}
protected:
    string color;
};

class Circle: public Shape{
private:
    double radius;
public:
    Circle(double r) {
        radius = r;
    }
    double area() {
        return 3.1415926 * radius * radius;
    }
};

class Rectangle: public Shape{
private:
    double width, height;
public:
    Rectangle(double w, double h) {
        width = w;
        height = h;
    }
    double area() {
        return width * height;
    }
};

void printTotalArea(vector<Shape*> shapes) {
    double totalArea = 0;
    for (Shape* s : shapes) {
        totalArea += s->area();
    }
    cout << "Total Area: " << totalArea << endl;
}

int main() {
    vector<Shape*> shapes;
    shapes.push_back(new Circle(5));
    shapes.push_back(new Rectangle(4, 6));
    printTotalArea(shapes);
    for (Shape* s : shapes) {
        delete s;
    }
    return 0;
}