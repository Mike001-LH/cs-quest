/*
Question 3 (3 points)

You are given a list of names that you need to store in an array of size 10.

The list is:

{Joey, Ross, Rachel, Phoebe, Monica}

You are performing Open Address Hashing using Double Hashing.

The primary hash function is:
h1​(key) = length(key) mod capacity

where length(key) gives the number of characters in the key.

The secondary hash function is:
h2​(key) = 7 − (length(key) mod 7)
*/

//(a)
/*
since size is 10

so
h₁(Joey) = h(4) = 4 % 10 = 4, so we insert at index 4

h₁(Ross) = h(4) = 4 % 10 = 4
h₂(4) = 7 − (4 % 7) = 3
so 4 + 1×3 = 7

so insert Ross at index 7 (because of collision)

h₁(Rachel) = h(6) = 6 % 10 = 6
insert Rachel at index 6

h₁(Phoebe) = h(6) = 6 % 10 = 6
h₂(6) = 7 − (6 % 7) = 1

so
6 + 1×1 = 7
6 + 1×2 = 8

so insert Phoebe at index 8 (because of collision)

h₁(Monica) = h(6) = 6 % 10 = 6
h₂(6) = 7 − (6 % 7) = 1

so
6 + 1×1 = 7
6 + 1×2 = 8
6 + 1×3 = 9

so insert Monica at index 9
*/

//(b)
/*
Finally

index: 0   1   2   3   4    5     6     7     8      9
value: -   -   -   -  Joey  -  Rachel Ross Phoebe Monica
*/