/*
A Class for Quadratic Polynomials
1.

Write a class Quadratic to represent polynomials of degree 2.

Your class should have variables for the coefficients of the x², x, and constant terms.

For instance, if you wanted to represent:

x² + 5x

you would store:

1 as the coefficient of the x² term
5 as the coefficient of the x term
0 as the coefficient of the constant term

You should also provide the following functions:

Two constructors; one that takes no arguments, and one that takes two arguments.
Getters, but NO setters. If you want to change the value of a Quadratic, instead make a new one or use =.

Define all functions besides getters outside the class definition.

Test all functions in your main().

2.

Add the non-member function:

bool operator==(Quadratic lhs, Quadratic rhs);

Returns true if all coefficients match for the two parameters, false otherwise.

Test the new function in your main().

3.

Implement the following member function:

void operator+=(Quadratic rhs);

Modifies the Quadratic it is called on to hold the sum of that Quadratic and rhs.

You'll compute the sum as you would expect from working with quadratic polynomials.

Why must this be a member function?

Define the method outside the {} for the Quadratic class definition.

Test the new function in your main().

4.

Implement:

Quadratic operator+(Quadratic lhs, Quadratic rhs)

as a non-member function.

Test the new function in your main().

Hint: the easiest way to do this is to call a method you've already written. Which one?

5.

Implement the non-member function:

Quadratic mult(int constant, Quadratic rhs);

Returns a new Quadratic that is obtained by multiplying constant by the coefficients of rhs.

Example:

4 * (2x² + x + 3)
=
8x² + 4x + 12

Test the new functions in your main().

6.

Implement non-member functions lessThan and greaterThan:

bool lessThan(Quadratic lhs, Quadratic rhs, int value);

Returns true if lhs evaluated at value is less than rhs evaluated at value and false if not.

bool greaterThan(Quadratic lhs, Quadratic rhs, int value);

Returns true if lhs evaluated at value is greater than rhs evaluated at value and false if not.

Test the new functions in your main().
*/
class Quadratic {
private:
    int a; // coefficient of x²
    int b; // coefficient of x
    int c; // constant term
public:
    Quadratic() : a(0), b(0), c(0) {} // default constructor
    Quadratic(int a, int b, int c) : a(a), b(b), c(c) {} // constructor with parameters
    int getA() { return a; }
    int getB() { return b; }
    int getC() { return c; }
    bool operator==(Quadratic lhs, Quadratic rhs);
    void operator+=(Quadratic rhs);
};