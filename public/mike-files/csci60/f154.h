#ifndef NODE_H
#define NODE_H

template<typename T>
class Node {
public:
    Node(const T& d = T(), Node<T>* next = nullptr, Node<T>* link = nullptr)
        : data_(d), next_(next), link_(link) {
    }

    // Getters
    T data() const { return data_; }
    Node<T>* link() const { return link_; }

    // Setters
    void set_data(const T& d) { data_ = d; }
    void set_link(Node<T>* l) { link_ = l; }

private:
    T data_;
    Node<T>* link_;
};

#endif

