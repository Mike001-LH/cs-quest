// fraction.h
#ifndef FRACTION_H
#define FRACTION_H

#include <iostream>
using std::ostream;

class Fraction {
public:
    // Milestone 1: Constructor
    Fraction(int numerator = 0, int denominator = 1);

    // Milestone 1: Display
    friend ostream& operator <<(ostream& out, const Fraction& f);

    // Milestone 2: Arithmetic operations
    Fraction operator +(const Fraction& rhs) const;
    Fraction operator -(const Fraction& rhs) const;
    Fraction operator *(const Fraction& rhs) const;
    Fraction operator /(const Fraction& rhs) const;

    // Milestone 3: Comparison operators
    bool operator ==(const Fraction& rhs) const;
    bool operator <(const Fraction& rhs) const;
    bool operator >(const Fraction& rhs) const;

    // Helper function to simplify fractions
    // TODO: Decide if this should be private or public

private:
    int numerator_;
    int denominator_;

    // INVARIANTS: denominator_ is always positive and non-zero
    //             the fraction is always in simplified (reduced) form
    //             negative sign is always on the numerator, not denominator
};

#endif