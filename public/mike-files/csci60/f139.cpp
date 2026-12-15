#include "bag.h"

Bag::Bag() : used(0) {}

int Bag::size() const {
	return used;
}
int Bag::count(int value) const {
	int count = 0;
	for (int i = 0; i < used; ++i) {
		if (data[i] == value) {
			++count;
		}
	}
	return count;
}
bool Bag::insert(int value) {
	if (used < CAPACITY) {
		data[used] = value;
		++used;
		return true;
	}
	return false;
}
bool Bag::erase_one(int value) {
	for (int i = 0; i < used; ++i) {
		if (data[i] == value) {
			data[i] = data[used - 1];
			used--;
			return true;
		}
	}
	return false;
}
int Bag::erase(int value) {
	int count = 0;
	while (erase_one(value)) {
		++count;
	}
	return count;
}
Bag Bag::operator+(const Bag& other) const {
	Bag result = *this;
	for (int i = 0; i < other.used; ++i) {
		result.insert(other.data[i]);
	}
	return result;
}
void Bag::operator+=(const Bag& other) {
	for (int i = 0; i < other.used; i++) {
		insert(other.data[i]);
	}
}
ostream& operator<<(ostream& out, const Bag& b) {
	for (int i = 0; i < b.used; ++i) {
		out << b.data[i] << " ";
	}
	return out;
}
