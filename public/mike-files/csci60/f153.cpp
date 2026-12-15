#ifndef BAG_H
#define BAG_H

#include "Node.h"
#include <iostream>
#include <cassert>
using namespace std;

template<typename T>
class Bag {
private:
    Node<T>* head;
    Node<T>* tail;

    void clear() {
        Node<T>* cur = head;
        while (cur != nullptr) {
            Node<T>* temp = cur;
            cur = cur->link();
            delete temp;
        }
        head = nullptr;
        tail = nullptr;
    }

    void copy_from(const Bag& other) {
        Node<T>* cur = other.head;
        while (cur != nullptr) {
            if (tail != nullptr) {
                tail->set_link(new Node<T>(cur->data(), nullptr));
                tail = tail->link();
            } else {
                head = tail = new Node<T>(cur->data(), nullptr);
            }
            cur = cur->link();
        }
    }

public:

    // ============== Iterator ==============
    class Iterator {
    private:
        Node<T>* current;

    public:
        Iterator(Node<T>* ptr = nullptr) : current(ptr) {}

        T& operator*() { return current->get_data(); }

        Iterator& operator++() {
            if (current != nullptr)
                current = current->link();
            return *this;
        }

        Iterator operator++(int) {
            Node<T>* temp = current;
			current = current->link();
            return temp;
        }

        bool operator==(const Iterator& other) const {
            return current == other.current;
        }
        bool operator!=(const Iterator& other) const {
            return current != other.current;
        }
    };

    typedef Iterator iterator;

    // ============== Big Three ==============
    Bag() : head(nullptr), tail(nullptr) {}

    Bag(const Bag& other) : head(nullptr), tail(nullptr) {
        copy_from(other);
    }

    ~Bag() {
        clear();
    }

    Bag& operator=(const Bag& other) {
        if (this != &other) {
            clear();
            copy_from(other);
        }
        return *this;
    }

    // ============== insert_front ==============
    void insert_front(const T& value) {
        Node<T>* new_node = new Node<T>(value, head);

        head = new_node;

        if (tail == nullptr)  // originally empty
            tail = new_node;
    }

    // ============== insert_back ==============
    void insert_back(const T& value) {
        Node<T>* new_node = new Node<T>(value, nullptr);

        if (tail != nullptr)
            tail->set_link(new_node);
        else
            head = new_node;

        tail = new_node;
    }

    // ============== erase_one ==============
    bool erase_one(const T& value) {
        if (head == nullptr) return false;

        // deleting head
        if (head->data() == value) {
            Node<T>* temp = head;
            head = head->link();
            if (head == nullptr) tail = nullptr;
            delete temp;
            return true;
        }

        Node<T>* prev = head;
        Node<T>* cur = head->link();

        while (cur != nullptr && cur->data() != value) {
            prev = cur;
            cur = cur->link();
        }

        if (cur == nullptr) return false;

        prev->set_link(cur->link());
        if (cur == tail) tail = prev;
        delete cur;
        return true;
    }

    // ============== erase_all ==============
    bool erase_all(const T& value) {
        bool removed = false;

        while (head != nullptr && head->data() == value) {
            Node<T>* temp = head;
            head = head->link();
            delete temp;
            removed = true;
        }

        if (head == nullptr) {
            tail = nullptr;
            return removed;
        }

        Node<T>* prev = head;
        Node<T>* cur = head->link();

        while (cur != nullptr) {
            if (cur->data() == value) {
                prev->set_link(cur->link());
                if (cur == tail) tail = prev;
                delete cur;
                cur = prev->link();
                removed = true;
            }
            else {
                prev = cur;
                cur = cur->link();
            }
        }

        return removed;
    }

    // ============== size / count ==============
    int size() const {
        int cnt = 0;
        Node<T>* cur = head;
        while (cur != nullptr) {
            ++cnt;
            cur = cur->link();
        }
        return cnt;
    }

    int count(const T& value) const {
        int cnt = 0;
        Node<T>* cur = head;
        while (cur != nullptr) {
            if (cur->data() == value) ++cnt;
            cur = cur->link();
        }
        return cnt;
    }

    // ============== iterator API ==============
    iterator begin() { return iterator(head); }
    iterator end() { return iterator(nullptr); }

    // ============== front/back ==============
    T& front() {
        assert(head != nullptr);
        return head->get_data();
    }

    T& back() {
        assert(tail != nullptr);
        return tail->get_data(); 
    }

    // ============== operator<< ==============
    template<typename U>
    friend ostream& operator<<(ostream& out, const Bag<U>& bag);
};

template<typename U>
ostream& operator<<(ostream& out, const Bag<U>& bag) {
    Node<U>* cur = bag.head;
    while (cur != nullptr) {
        out << cur->data();
        if (cur->link() != nullptr)
            out << " ";
        cur = cur->link();
    }
    return out;
}

#endif
