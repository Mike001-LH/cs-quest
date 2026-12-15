#include<iostream>
#include<vector>
#include<string>
#include<set>
using namespace std;

//Given the class MedicalProvider below, create two new classes that inherit from it: Doctor and Nurse.

class MedicalProvider{ 
private:
    string title; 
    string name; 
    double visitFee; 
    set<string> procedures; //存储的是这个医疗提供者可以执行的手术或程序的名称
public:
    MedicalProvider(){} 
    MedicalProvider(string t, string n, double vf){ 
        title =t;
        name = n;
        visitFee=vf;
    } 
    double getFee(){return visitFee;} 
    virtual bool doSurgery(){return false;} 
    void addProcedure(string p){ procedures.insert(p);} 
    bool doProcedure(string p){ 
        return procedures.find(p) != procedures.end(); 
    }

};

//The Doctor class has one additional private field: specialty. You will create the following for the Doctor class:
//-A default constructor and a constructor that takes in a name and specialty.
/*
Define these according to the following: the title of a Doctor is “Doctor”. 
Doctors whose specialty is “General Practitioner” get a visit fee of $100, 
while other doctors (specialists) get a visit fee of $150. 
All doctors are allowed to perform surgery.
*/

class Doctor: public MedicalProvider{
private:
    string specialty;
public:
    Doctor(): MedicalProvider(){}
    Doctor(string name_, string speciality_) : MedicalProvider(
        "Doctor", name_, speciality_ == "General Practitioner" ? 100 : 150) {
        specialty = speciality_;
    }
    bool doSurgery() {
        return true;
    }
};


//The Nurse class has one additional private field: grade. You will create the following for the Nurse class:
//-A default constructor and a constructor that takes in a name and grade.
/*
Define these according to the following: the title of a Nurse is “Nurse”. 
Nurses whose grade is “Nurse Practitioner” are the only nurses allowed to perform surgery. 
Nurses get a visit fee of $90. Note you will need this info in part b.
*/

class Nurse: public MedicalProvider{
private:
    string grade;
public:
    Nurse(): MedicalProvider(){}
    Nurse(string name_, string grade_) : MedicalProvider("Nurse", name_, 90) {
        grade = grade_;
    }
    bool doSurgery() {
        return grade == "Nurse Practitioner";
    }
};

/*
b. You will write the two functions below. 
In order to make these functions work, you are allowed to make ONE method of MedicalProvider virtual, 
and create a new version of that method for both Doctor and Nurse. Which one will it be?
答案是doSurgery()。
*/
/*
Create a function filterSurgery that takes in a vector of objects that can refer to Nurses, 
Doctors, and MedicalProfessionals (what must the type of this vector be?). 
The function should return a new vector of the same type that includes only those who are qualified to perform surgery.
*/
/*
Create a function cheapestForProcedure that takes in a vector of the same type as the input to filterSurgery. 
The function should return the value associated with the person who can do that procedure for the lowest price.
*/

vector<MedicalProvider*> filterSurgery(const vector<MedicalProvider*>& providers) {//传入一个MedicalProvider指针的vector，这个vector可以包含Doctor、Nurse和MedicalProvider对象的指针
    vector<MedicalProvider*> result;
    for (MedicalProvider* provider : providers) {
        if (provider->doSurgery()) {
            result.push_back(provider);
        }
    }
    return result;
}

//providers是一个MedicalProvider指针的vector，这个vector可以包含Doctor、Nurse和MedicalProvider对象的指针，procedure是要执行的手术或程序的名称
double cheapestForProcedure(const vector<MedicalProvider*>& providers, const string& procedure) {
    double minFee = -1;
    for (MedicalProvider* provider : providers) {
        if (provider->doProcedure(procedure)) {//如果这个医疗提供者可以执行这个手术或程序
            double fee = provider->getFee();//获取这个医疗提供者的费用
            if (minFee == -1 || fee < minFee) {
                minFee = fee;//更新最便宜的费用
            }
        }
    }
    return minFee;
}