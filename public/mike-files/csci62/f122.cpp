#include <iostream>
#include <vector>
#include <string>
using namespace std;

class Appointment {
public:
    string day;
    int startHour;
    int endHour;

    Appointment() {
        day = "Mon";
        startHour = 0;
        endHour = 1;
    }

    Appointment(string d, int s, int e) {
        day = d;
        startHour = s;
        endHour = e;
    }

    bool overlap(Appointment other) {
        return day == other.day &&
               startHour < other.endHour &&
               other.startHour < endHour;
    }
};

class ServiceProvider {
private:
    string name;
    vector<Appointment*> appointments;

public:
    ServiceProvider() {
        name = "";
    }

    ServiceProvider(string n) {
        name = n;
    }

    string getName() {
        return name;
    }

    vector<Appointment*> getAppointments() {
        return appointments;
    }

    void assign(Appointment* a) {
        appointments.push_back(a);
    }

    bool canTake(Appointment* a) {
        for (int i = 0; i < appointments.size(); i++) {
            if (appointments[i]->overlap(*a)) {
                return false;
            }
        }
        return true;
    }

    double fee() {
        return 50;
    }
};
/*
Part A 7 pts

Create a class Tutor that inherits from ServiceProvider.

Rules:

A tutor has one additional field: subject.
A tutor charges $30.
A tutor can only take appointments from 8:00 to 20:00.
Include a default constructor and a constructor taking name and subject.
*/

class Tutor : public ServiceProvider {
private:
    string subject;
public:
    Tutor() : ServiceProvider() {
        subject = "";
    }
    Tutor(string n, string s)
};