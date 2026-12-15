/*
CSCI 60 Homework 10: Fraction Class (25 points)
Overview
On the next page, define a class that represents a simplified fraction. Your class should keep track of the numerator and denominator, and always maintain the fraction in simplified (reduced) form. For example, 6/9 should automatically be simplified to 2/3.
Requirements
Milestone 1: Constructor and Display (8 points)

Write a 2-argument constructor that takes a numerator and denominator (both integers). The constructor should:

Initialize the fraction
Simplify the fraction using the GCD (greatest common divisor)
Handle negative numbers correctly (negative sign should be on numerator only)


Write a friend function to overload the << operator that displays the fraction in the form "numerator/denominator"

Example:
cppFraction f(6, 9);  // Constructor creates 2/3
cout << f;         // Outputs: 2/3

Fraction f2(-4, 8); // Constructor creates -1/2
cout << f2;        // Outputs: -1/2
Milestone 2: Arithmetic Operations (10 points)
Implement the following member functions for arithmetic:

Fraction operator +(const Fraction& rhs) const - Add two fractions
Fraction operator -(const Fraction& rhs) const - Subtract two fractions
Fraction operator *(const Fraction& rhs) const - Multiply two fractions
Fraction operator /(const Fraction& rhs) const - Divide two fractions

Example:
cppFraction f1(1, 2);  // 1/2
Fraction f2(1, 3);  // 1/3
Fraction f3 = f1 + f2;  // 1/2 + 1/3 = 5/6
cout << f3;         // Outputs: 5/6
All results should be in simplified form.
Milestone 3: Comparison Operators (7 points)
Overload the following comparison operators as member functions:

bool operator ==(const Fraction& rhs) const - Two fractions are equal
bool operator <(const Fraction& rhs) const - Less than comparison
bool operator >(const Fraction& rhs) const - Greater than comparison
*/

// fraction.cpp
#include "fraction.h"

// TODO: Implement all functions
// Hint: You will need a helper function to compute GCD
int gcd(int a, int b) {//gcd就是辗转相除法，比方说gcd(48,18)-》gcd(18,12)->gcd(12,6)->gcd(6,0)=6
    if (b == 0) return a;
    return gcd(b, a % b);
}
Fraction(int numerator = 0, int denominator = 1) : numerator_(numerator), denominator_(denominator) {
	// Simplify the fraction using GCD
	int gcd_value = gcd(abs(numerator_), abs(denominator_));//求出最大公约数
	numerator_ /= gcd_value;//分子除以最大公约数
	denominator_ /= gcd_value;//分母除以最大公约数
	// Ensure the denominator is positive
	if (denominator_ < 0) {//如果分母是负数
		numerator_ = -numerator_;//分子取反
		denominator_ = -denominator_;//分母取反
	}
}

ostream& operator <<(ostream& out, const Fraction& f) {
	out << f.numerator_ << "/" << f.denominator_;
	return out;
}

Fraction Fraction::operator +(const Fraction& rhs) const {//加法公式：a/b + c/d = (a*d + b*c) / (b*d)
	int new_numerator = numerator_ * rhs.denominator_ + rhs.numerator_ * denominator_;
	int new_denominator = denominator_ * rhs.denominator_;
	return Fraction(new_numerator, new_denominator);
}

Fraction Fraction::operator -(const Fraction& rhs) const {//减法公式：a/b - c/d = (a*d - b*c) / (b*d)
	int new_numerator = numerator_ * rhs.denominator_ - rhs.numerator_ * denominator_;
	int new_denominator = denominator_ * rhs.denominator_;
	return Fraction(new_numerator, new_denominator);
}

Fraction Fraction::operator *(const Fraction& rhs) const {//乘法公式：a/b * c/d = (a*c) / (b*d)
	int new_numerator = numerator_ * rhs.numerator_;
	int new_denominator = denominator_ * rhs.denominator_;
	return Fraction(new_numerator, new_denominator);
}

Fraction Fraction::operator /(const Fraction& rhs) const {//除法公式：a/b / c/d = (a*d) / (b*c)
	int new_numerator = numerator_ * rhs.denominator_;
	int new_denominator = denominator_ * rhs.numerator_;
	return Fraction(new_numerator, new_denominator);
}

bool Fraction::operator ==(const Fraction& rhs) const {//比较公式：a/b == c/d  等价于 a == c && b == d （因为分数已经被化简过了）
	return numerator_ == rhs.numerator_ && denominator_ == rhs.denominator_;
}

bool Fraction::operator <(const Fraction& rhs) const {//比较公式：a/b < c/d  等价于 a*d < b*c
	return numerator_ * rhs.denominator_ < rhs.numerator_ * denominator_;
}

bool Fraction::operator >(const Fraction& rhs) const {//比较公式：a/b > c/d  等价于 a*d > b*c
	return numerator_ * rhs.denominator_ > rhs.numerator_ * denominator_;
}

