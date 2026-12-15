#include <iostream>
#include <stack>
#include <string>
#include <cctype>
using namespace std;
/*
Algorithm InfixToPostfix(expr)
    Input : expr  // infix expression
    Output: postfix expression

    create empty stack S        // operator stack
    create empty list  P        // postfix output

    for each token t in expr from left to right do
        if t is space then
            continue

        else if t is an operand then
            append t to P

        else if t == '(' then
            push t onto S

        else if t == ')' then
            while S is not empty AND top(S) ≠ '(' do
                append pop(S) to P
            end while
            pop(S)    // discard '('

        else if t is an operator then
            while S is not empty AND top(S) is operator AND
                  ( precedence(top(S)) > precedence(t) OR
                   (precedence(top(S)) = precedence(t) AND t is left-associative) ) do
                append pop(S) to P
            end while
            push t onto S
        end if
    end for

    while S is not empty do
        append pop(S) to P
    end while

    return P as a string
End Algorithm


Scan left→right:
operand → output
'(' → push
')' → pop until '('
operator → pop higher / equal-left-assoc ops, then push
end → pop all

*/