/*
Question 1 — B-Tree Insertion (6 points)
Assume a B-Tree with MINIMUM = 1.
Insert the following keys in order:
15, 5, 25, 10, 20, 30

Tasks:
Show the tree after each insertion
Show any split operations
Draw the final tree
*/
/*
process:
1. Insert 15: Tree is empty, so 15 becomes the root.
Tree:
[15]

[5, 15]

[5, 15, 25] => [15]
               /  \
             [5]  [25]

                [15]
                /  \
             [5, 10] [25]

           [15]
          /    \
     [5, 10] [20, 25]

            [15]
            /  \
       [5, 10] [20, 25, 30] =>    [15, 25]
                                 /   |    \
                            [5, 10] [20] [30]

Final B-Tree:
            [15, 25]
           /    |    \
      [5, 10] [20] [30]

*/


/*
Question 2 — B-Tree Deletion (6 points)

Given the following B-Tree:

        [20]
       /    \
    [10]    [30]
   /   \    /   \
 [5] [15] [25] [35]

Perform the following deletions in order:

Delete 35
Delete 30
Delete 20

After each deletion, draw the tree.
*/
/*
delete 35: 
Tree after deleting 35:
        [20]
       /    \
    [10]    [25, 30]
   /   \    
 [5] [15] 

delete 30:
Tree after deleting 30:
        [20]
       /    \
    [10]    [25]
   /   \    
 [5] [15]

delete 20:
Tree after deleting 20:把15提升到根节点，25成为右子树的根节点
         [15]
        /    \
    [5, 10]  [25]

*/

/*
Question 3 — B-Tree Theory (4 points)

Answer briefly:

What is the minimum number of keys in a B-Tree node (except root)?
答：MINIMUM = 1, so the minimum number of keys in a B-Tree node (except root) is 1.

Why are B-Trees good for disk storage systems?
答：B-Trees are good for disk storage systems because they minimize the number of disk accesses required to find a particular key. This is achieved by keeping the tree balanced and ensuring that each node contains a large number of keys, which reduces the height of the tree.

Why are all leaves at the same depth?
答：All leaves are at the same depth in a B-Tree because the tree is kept balanced. This ensures that the search time is consistent across all leaves, providing efficient access to data regardless of where it is stored within the tree.

What is the maximum number of children if MINIMUM = 1?

*/