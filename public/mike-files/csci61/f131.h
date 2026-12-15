// FILE: stack1.h (part of the namespace main_savitch_7A)
//
// TEMPLATE CLASS PROVIDED: stack<Item>
//
// TEMPLATE PARAMETER, TYPEDEFS, and MEMBER CONSTANTS for the stack<Item> class:
// The template parameter, Item, is the data type of the items in the stack, also defined
// as stack<Item>::value_type. It may be any of the C++ built-in types (int, char, etc.), or a
// class with a default constructor, a copy constructor, and an assignment operator.
// The definition stack<Item>::size_type is the data type of any variable that keeps track of
// how many items are in a stack. For this implementation, stack<Item>::CAPACITY
// is the maximum capacity of any stack (once CAPACITY is reached, further pushes
// are forbidden).
//
// CONSTRUCTOR for the stack<Item> template class:
//
// stack( )
// Postcondition: The stack has been initialized as an empty stack.
//
// MODIFICATION MEMBER FUNCTIONS for the stack<Item> template class:
//
// void push(const Item& entry)
// Precondition: size( ) < CAPACITY.
// Postcondition: A new copy of entry has been pushed onto the stack.
//
// void pop( )
// Precondition: size( ) > 0.
// Postcondition: The top item of the stack has been removed.
//
// CONSTANT MEMBER FUNCTIONS for the stack<Item> template class:
//
// Item top( ) const
// Precondition: size( ) > 0.
// Postcondition: The return value is the top item of the stack, but the stack is
// unchanged. This differs slightly from the STL stack (where the top function returns a
// reference to the item on top of the stack).
//
// size_type size( ) const
// Postcondition: The return value is the total number of items in the stack.
//
// bool empty( ) const
// Postcondition: The return value is true if the stack is empty, and false otherwise.
//
// VALUE SEMANTICS for the stack<Item> template class:
// Assignments and the copy constructor may be used with stack<Item> objects.

#ifndef MAIN_SAVITCH_STACK1_H
#define MAIN_SAVITCH_STACK1_H

#include <cstdlib> // Provides size_t

namespace main_savitch_7A
{
    template <class Item>//意思是这个stack是一个模板类，Item是模板参数，可以是任何类型
    class stack
    {
    public:
        // TYPEDEFS AND MEMBER CONSTANT -- See Appendix E if this fails to compile.
        typedef std::size_t size_type;//这是用来表示栈中元素数量的类型
        typedef Item value_type;//这是栈中元素的类型
        static const size_type CAPACITY = 30;//栈的最大容量

        // CONSTRUCTOR
        stack( ) { used = 0; }// Initialize an empty stack

        // MODIFICATION MEMBER FUNCTIONS
        void push(const Item& entry);// Add a new item to the stack
        void pop( );// Remove the top item from the stack

        // CONSTANT MEMBER FUNCTIONS
        bool empty( ) const { return (used == 0); }
        size_type size( ) const { return used; }
        Item top( ) const;

    private:
        Item data[CAPACITY];   // Partially filled array
        size_type used;        // How much of array is being used
    };
}

#include "stack1.template" // Include the implementation.
#endif
