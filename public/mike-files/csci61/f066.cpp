/*
Question 2 (2 points)

If I insert all integers from a list of 3 distinct integers to build a B-tree of order 3,
how many B-trees can I have? Explain.
*/
/*
Answer

Only 1 B-tree.

Example: insert {1,2,3}

Order 3 B-tree:

Max keys per node = 2

When inserting the 3rd element, the node splits

Final tree is always:

   2
  / \
 1   3

No matter insertion order, structure becomes the same.

Therefore:

Number of possible B-trees = 1
*/