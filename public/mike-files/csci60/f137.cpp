// Duration.cpp
#include "Duration.h"
#include <string>

Duration::Duration() : hours(0), minutes(0) {}

Duration::Duration(int h, int m) : hours(h), minutes(m) {
    normalize();
}

void Duration::normalize() {
    if (minutes >= 60) {
        hours += minutes / 60;
        minutes = minutes % 60;
    }
    if (minutes < 0) {
        int hour_decrement = (-minutes + 59) / 60;
        hours -= hour_decrement;
        minutes += hour_decrement * 60;
    }
}

string Duration::toString() const {
    return to_string(hours) + "h " + to_string(minutes) + "m";
}

// ===========================
// 1. Member version +
// =============================
Duration Duration::operator+(const Duration& other) const {
    Duration result(hours + other.hours, minutes + other.minutes);
    result.normalize();
    return result;
}

// ===========================
// 2. Non-member non-friend +
// ===========================
Duration operator+(const Duration& d1, const Duration& d2) {
    Duration result(d1.getHours() + d2.getHours(),
        d1.getMinutes() + d2.getMinutes());
    result.normalize();
    return result;
}

// ===========================
// 3. Friend non-member +
// ===========================
Duration operator+(const Duration& d1, const Duration& d2) {
    Duration result(d1.hours + d2.hours, d1.minutes + d2.minutes);
    result.normalize();
    return result;
}
