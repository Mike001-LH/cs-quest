// clock.h
#ifndef CLOCK_H
#define CLOCK_H

class Clock {
public:
    // TODO: Write 1-argument constructor
    Clock(int total_seconds) {
		hour_ = total_seconds / 3600;
		minute_ = (total_seconds % 3600) / 60;
		second_ = total_seconds % 60;
    }
    // TODO: Write three accessor functions
    int getHour() const { return hour_; }
    int getMinute() const { return minute_; }
    int getSecond() const { return second_; }

    // TODO: Write tick function
    void tick() {
		second_++;
        if (second_ == 60) {
            second_ = 0;
			minute_++;
            if (minute == 60) {
				minute_ = 0;
                hour_++;
                if (hour_ == 24) {
                    hour_ = 0;
				}
            }
        }
    }
    // Extra credit: Overload < operator
    bool operator<(const Clock& other) const {
        if (hour_ != other.hour_) {
			return hour_ < other.hour_;
        } else {
            if (minute_ != other.minute_) {
                return minute_ < other.minute_;
            } else {
                return second_ < other.second_;
            }
        }
    }

private:
    int hour_;
    int minute_;
    int second_;
    // INVARIANTS: hour_ is in range [0,23], minute_ and second_ in range [0,59]
};

#endif