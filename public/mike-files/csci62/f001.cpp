/*
2. Big Unsigned Integer class: biguint

Sometimes you need to store reaaaaaally big integers.

Unsigned long ints only store numbers up to 10 decimal digits.

So we're going to create a class biguint (for Big Unsigned Integer) to (eventually) allow us to store arbitrarily large unsigned integers.

For now, they will store numbers with up to 20 decimal digits.

The class will have a private member integer array, where each spot in the array stores one digit of the number.

You will store the 1s digit in spot 0, the 10s digit in spot 1, the 100s digit in spot 2, etc, with zeros filling in any unused leading spots.

Do you notice a relationship between the spot index and the digit stored there?

That is, between 1 and 0, 10 and 1, 100 and 2, ...

So the number 1,472 would be stored in the array like this:

2 7 4 1 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0

We've used an array of unsigned shorts, because they are the smallest int type, and we will never need to store a value larger than 9.

Start with the class skeleton below.
*/
// WANT: integers with CAPACITY digits, only non-negative
//
// support:
//
//   2 constructors: int, string
//
//   member functions:
//       [] returns individual digits given position
//
//       +=, -=
//
//       compare: return +1, 0, -1, depending on
//                whether this biguint >, ==, < than given biguint
//
//       +, - (binary), - (unary),
//       <, <=, ==, !=, >=, >
//
//       <<, >>
//
#include<iostream>
#include<string>
using namespace std;


class biguint
{
public:

    static const int CAPACITY = 20;

    // CONSTRUCTORS

    // pre: none
    // post: creates a biguint with value 0
    biguint();

    // pre: s contains only decimal digits
    // post: creates a biguint whose value corresponds to given string of digits
    biguint(string s);

    // CONSTANT MEMBER FUNCTIONS

    // pre: none
    // post: returns the digit at position pos
    //       0 is the least significant (units) position
    unsigned short operator[](int pos);

    // pre: none
    // post:
    //      returns 1 if this biguint > b
    //      returns 0 if this biguint == b
    //      returns -1 if this biguint < b
    int compare(biguint b);

    // MODIFICATION MEMBER FUNCTIONS

    // pre: none
    // post: b is added to this biguint; ignore last carry if any
    void operator+=(biguint b);

    // pre: this is > b, since unsigned
    // post: b is subtracted to this biguint; ignore last borrow if any
    void operator-=(biguint b);

    string toString();
private:

    unsigned short data_[CAPACITY];

    // INVARIANTS:
    //
    // data_[i] holds the i^th digit of this biguint or 0 if not used
    // data_[0] holds the least significant (units) digit
};

biguint::biguint() {
    for (int i = 0; i < CAPACITY; i++){
        data_[i] = 0;
    }
}

biguint::biguint(string s){
    int digitPos = 0;
    for (int i = s.length()-1; i >= 0; i--){
        data_[digitPos] = s[i] - '0';
        digitPos++;
    }
    //fill the rest of the data_ with 0s
    while (digitPos < CAPACITY){
        data_[digitPos] = 0;
        digitPos++;
    }
}

unsigned short biguint::operator[](int pos){
    return data_[pos];
}

void biguint::operator+=(biguint b){
    for (int i = 0; i < CAPACITY; i++){
        data_[i] += b[i];
    }
    for (int i = 0; i < CAPACITY-1; i++){
        if (data_[i] >= 10){
            data_[i] -= 10;
            data_[i+1] += 1;
        }
    }
}

ostream& operator<<(ostream &out, biguint b){
    for (int i = biguint::CAPACITY-1; i >= 0; i--){
        out << b[i];
    }
    return out;
}

biguint operator+(biguint a, biguint b){
    biguint sum = a;
    sum += b;
    return sum;
}

int biguint::compare(biguint b){
    for (int i = CAPACITY-1; i >= 0; i--){
        if (data_[i] > b[i]){
            return 1;
        } else if (data_[i] < b[i]){
            return -1;
        }
    }
    return 0;
}

bool operator<(biguint a, biguint b){
    return a.compare(b) == -1;
}

bool operator<=(biguint a, biguint b)
{
    return a.compare(b) <= 0;
}

bool operator>(biguint a, biguint b)
{
    return a.compare(b) == 1;
}

bool operator>=(biguint a, biguint b)
{
    return a.compare(b) >= 0;
}

bool operator==(biguint a, biguint b)
{
    return a.compare(b) == 0;
}

bool operator!=(biguint a, biguint b)
{
    return a.compare(b) != 0;
}

void biguint::operator-=(biguint b){
    for (int i = 0; i < CAPACITY; i++){
        data_[i] -= b[i];
    }
    for (int i = 0; i < CAPACITY-1; i++){
        if (data_[i] < 0){
            data_[i] += 10;
            data_[i+1] -= 1;
        }
    }
}
biguint operator-(biguint a, biguint b){
    biguint difference = a;
    difference -= b;
    return difference;
}
string biguint::toString(){
    string s = "";
    for (int i = CAPACITY-1; i >= 0; i--){
        s += to_string(data_[i]);
    }
    return s;
}

int main() {
    biguint a = biguint("1472");
    biguint b = biguint("99999999999999999999");
    cout << a << endl;
    cout << b << endl;
    cout << a[0] << endl;
    cout << a[1] << endl;
    cout << a[2] << endl;
    cout << a[3] << endl;
    cout << a[4] << endl;
    cout << (a < b) << endl;
    cout << (a <= b) << endl;
    cout << (a > b) << endl;
    cout << (a >= b) << endl;
    cout << (a == b) << endl;
    cout << (a != b) << endl;

    biguint c = a + b;
    cout << c.toString() << endl;

    biguint d = c - a;
    cout << d.toString() << endl;
}
/*
Tasks
a)

Write the default constructor.

It should simply fill the array with 0s.

Call it from main (though you won't be able to see whether it was created correctly).

b)

Explain how you plan to write the constructor that takes in a string.

How can you convert the character '5' to the number 5?

Recall your character arithmetic.

c)

Write the constructor that takes in a string.

Be sure to fill all the extra spots with 0.

Call it from main (though you won't be able to see whether it was created correctly).

d)

Overload the [] operator to return the ith digit in the biguint (use the array indexing; so if they do [0] you will give the digit in the ones place).

What should your function return if the value in a is 1472 and a[900] is called?

There is a sensible value to return!

Call [] from main; use it to see whether the constructors worked.

It is OK to define this inside the class body, since it's basically a getter.

e)

Overload += as a member function.

Think about how you learned to add in elementary school.

Call it from main.

f)

Overload << as a non-member function.

It's fine to print out the leading 0s.

Call it from main.

g)

Overload + as a non-member function.

Call it from main.

h)

Overload the member function compare, and use it to implement the non-member overloads for:

< <= > >= == !=

Call them from main.

i)

Overload -= as a member function and - as a non-member function.

Think about how you learned to subtract in elementary school.

Call them from main.

j)

Write a member function toString that returns the biguint as a string.

Call it from main.
*/