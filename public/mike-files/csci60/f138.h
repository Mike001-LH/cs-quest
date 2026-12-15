// Duration.h
#ifndef DURATION_H
#define DURATION_H

#include <string>
using namespace std;

class Duration {
public:
    // constructors
    Duration();
    Duration(int h, int m);

    // toString
    string toString() const;

    // member function + overload
    Duration operator+(const Duration& other) const;

private:
    int hours;
    int minutes;

    void normalize();
};

// --- Non-member operator+ (non-friend) ---
Duration operator+(const Duration& d1, const Duration& d2);

// --- Friend operator+ ---
class Duration;  // optional forward declaration
friend Duration operator+(const Duration& d1, const Duration& d2);

#endif
