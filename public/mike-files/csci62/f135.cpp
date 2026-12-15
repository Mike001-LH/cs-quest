#include <iostream>
#include <vector>
#include <set>
#include <string>
using namespace std;

class MedicalProvider{
private:
    string title;
    string name;
    double visitFee;
    set<string> procedures;
public:
    MedicalProvider(){}
    MedicalProvider(string t, string n, double vf) {
        title = t;
        name = n;
        visitFee = vf;
    }
    double getFee() {
        return visitFee;
    }
    virtual bool doSurgery() {
        return false;
    }
    void addProcedure(string p) {//这个方法是用来给这个医疗提供者添加一个新的程序的，例如给一个医生添加一个新的手术，或者给一个护士添加一个新的护理程序
        procedures.insert(p);
    }
    bool doProcedure(string p) {
        return procedures.find(p) != procedures.end();//如果在procedures集合中找到了p，说明这个医疗提供者可以执行这个程序，返回true；否则返回false
    }
};

class Doctor : public MedicalProvider {
private:
    string specialty;

public:
    Doctor() : MedicalProvider() {
        specialty = "";
    }

    Doctor(string name, string sp)
        : MedicalProvider(
              "Doctor",
              name,
              sp == "General Practitioner" ? 100 : 150
          ) {
        specialty = sp;
    }

    bool doSurgery() {
        return true;
    }
};

class Nurse : public MedicalProvider {
private:
    string grade;
public:
    Nurse() : MedicalProvider() {
        grade = "";
    }
    Nurse(string name, string grade_): MedicalProvider("Nurse", name, 90) {
        grade = grade_;
    }
    bool doSurgery() {
        return grade == "Nurse Practitioner";//只有当grade是"Nurse Practitioner"的时候，才允许这个护士执行手术，返回true；否则返回false
    }
};

vector<MedicalProvider*> filterSurgery(vector<MedicalProvider*> providers) {
    vector<MedicalProvider*> result;//这个vector用来存储那些可以执行手术的医疗提供者
    for (MedicalProvider* provider : providers) {//遍历每个医疗提供者，检查他们是否可以执行手术
        if (provider->doSurgery()) {
            result.push_back(provider);//如果这个医疗提供者可以执行手术，就把它加入结果vector中
        }
    }
    return result;
}

double cheapestForProcedure(vector<MedicalProvider*> providers, string procedure) {
    double cheapest = -1;
    for (MedicalProvider* provider : providers) {
        if (provider->doProcedure(procedure)) {
            double fee = provider->getFee();
            if (cheapest == -1 || fee < cheapest) {
                cheapest = fee;//如果这个医疗提供者可以执行这个程序，并且它的费用比当前最便宜的还要便宜，那么就更新最便宜的费用
            }
        }
    }
    return cheapest;
}

int main() {
    vector<MedicalProvider*> providers;

    Doctor* d1 = new Doctor("Dr. Smith", "General Practitioner");
    Doctor* d2 = new Doctor("Dr. Jones", "Surgeon");
    Nurse* n1 = new Nurse("Nurse Amy", "Nurse Practitioner");
    Nurse* n2 = new Nurse("Nurse Bob", "Registered Nurse");

    d1->addProcedure("Checkup");
    d2->addProcedure("Appendectomy");
    n1->addProcedure("Appendectomy");
    n2->addProcedure("Checkup");

    providers.push_back(d1);
    providers.push_back(d2);
    providers.push_back(n1);
    providers.push_back(n2);

    vector<MedicalProvider*> surgeryProviders = filterSurgery(providers);//这个vector存储了那些可以执行手术的医疗提供者的指针

    cout << "Providers that can do surgery:" << endl;
    for (MedicalProvider* provider : surgeryProviders) {
        cout << "$" << provider->getFee() << endl;//输出这些可以执行手术的医疗提供者的费用
    }
    /*
    输出如下：
    Providers that can do surgery:
    $100
    $150
    $90
    因为Dr. Smith是一个General Practitioner，可以执行手术，费用是100；Dr. Jones是一个Surgeon，可以执行手术，费用是150；Nurse Amy是一个Nurse Practitioner，可以执行手术，费用是90；Nurse Bob不是一个Nurse Practitioner，所以不能执行手术，不会出现在输出中。
    */

    string procedure = "Appendectomy";
    double cheapestFee = cheapestForProcedure(providers, procedure);//找到执行这个程序的医疗提供者中费用最低的那个的费用

    if (cheapestFee != -1) {
        cout << "Cheapest fee for " << procedure << ": $" << cheapestFee << endl;
    } else {
        cout << "No provider can perform " << procedure << endl;
    }
    //输出如下：
    //Cheapest fee for Appendectomy: $90
    //因为Dr. Smith不能执行Appendectomy，Dr. Jones可以执行Appendectomy，费用是150；Nurse Amy可以执行Appendectomy，费用是90；Nurse Bob不能执行Appendectomy，所以最便宜的费用是90。

    for (MedicalProvider* provider : providers) {
        delete provider;
    }

    return 0;
}