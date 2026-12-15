/*
Question 1 – B-Trees
(a) (3 points)

Build a B-Tree by inserting the following in order:

C, S, M, A, T, H

Assume degree = 3.
Show the tree after every insertion.
*/
/*
Answer

Insert C

[C]

Insert S

[C, S]

Insert M

[C, M, S]

节点满 → split

     M
   /   \
  C     S

Insert A

A < M → left child

     M
   /   \
 [A,C]  S

Insert T

T > M → right child

     M
   /   \
 [A,C] [S,T]

Insert H

H < M → insert into left node

[A,C,H]

split → C goes up

        [C, M]
       /  |   \
     A    H   [S,T]

Final tree:

        C   M
       / |   \
      A  H   S,T
*/
/*
(b) (2 points)

For the tree below perform deletion operations.

MINIMUM = 1
Delete 30
Delete 45
Delete 15

Initial tree:

        [15, 35]
       /   |    \
     5    25    [30, 45, 50]

Delete 30

        [15, 35]
       /   |    \
     5    25    [45, 50]

Delete 45

        [15, 35]
       /   |    \
     5    25    50
     
Delete 15

        [35]
       /    \
   [5, 25]   50
*/