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
class Doctor: public MedicalProvider{
private:
	string specialty;
public:
	Doctor(){}
	Doctor(string n, string s): MedicalProvider("Doctor", n, (s=="General Practitioner")?100:150){
		specialty = s;
	}
	bool doSurgery(){return true;}
};
class Nurse: public MedicalProvider{
private:
	string grade;
public:
	Nurse(){}
	Nurse(string n, string g): MedicalProvider("Nurse", n, 90){
		grade = g;
	}

	bool doSurgery(){return grade == "Nurse Practitioner";}

};
vector<MedicalProvider*> filterSurgery(vector<MedicalProvider*> mps){//选出可以执行手术的医疗提供者
	vector<MedicalProvider*> output;
	for(auto mp:mps){
		if(mp->doSurgery())
			output.push_back(mp);
	}
	return output;
}
double cheapestForProcedure(vector<MedicalProvider*> mps){//找到执行这个程序的医疗提供者中费用最低的那个的费用
	double lowest = 200;
	for(auto mp: mps){
		if(mp->getFee()<lowest)//如果这个医疗提供者的费用比当前最低的还要低，并且这个医疗提供者可以执行这个程序，那么就更新最低费用
			lowest = mp->getFee();
	}
	if(lowest<200)//Error handling not required.//for循环结束了还是没有找到可以执行这个程序的医疗提供者，说明没有医疗提供者可以执行这个程序，所以返回-1；否则返回最低费用
		return lowest;
	else
		return -1;
}
int main(){}