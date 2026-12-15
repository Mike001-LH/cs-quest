/*
1. (5 points) Answer the following questions about Searching / Sorting:
(a) (3 points) Insertion Sort (show every insertion step)

Given the array below, perform insertion sort in ascending order.
Show the array after each outer-loop iteration (i = 1 to end).

data = [8, 3, 6, 1, 7, 2]

Your work must show each step clearly, similar to how you showed B-tree steps on Quiz 2.

Answer:
Initial array:
8 3 6 1 7 2

i = 1, key = 3
Shifting 8 (index 0) to index 1
8 8 6 1 7 2
Placed 3 at index 0
3 8 6 1 7 2

i = 2, key = 6
Shifting 8 (index 1) to index 2
3 8 8 1 7 2
Placed 6 at index 1
3 6 8 1 7 2

i = 3, key = 1
Shifting 8 (index 2) to index 3
3 6 8 8 7 2
Shifting 6 (index 1) to index 2
3 6 6 8 7 2
Shifting 3 (index 0) to index 1
3 3 6 8 7 2
Placed 1 at index 0
1 3 6 8 7 2

i = 4, key = 7
Shifting 8 (index 3) to index 4
1 3 6 8 8 2
Placed 7 at index 3
1 3 6 7 8 2

i = 5, key = 2
Shifting 8 (index 4) to index 5
1 3 6 7 8 8
Shifting 7 (index 3) to index 4
1 3 6 7 7 8
Shifting 6 (index 2) to index 3
1 3 6 6 7 8
Shifting 3 (index 1) to index 2
1 3 3 6 7 8
Placed 2 at index 1
1 2 3 6 7 8
*/

/*
(b) (2 points) Binary Search (trace the mid indexes)

Assume the array is sorted ascending:

A = [2, 5, 9, 12, 16, 20, 25, 31]

Trace binary search for target = 16.
Write down the sequence of (low, mid, high) triples at each step until found.

Answer:
Initial array:
2 5 9 12 16 20 25 31
low = 0, high = 7
mid = (0 + 7) / 2 = 3, A[mid] = 12 < 16, so low = mid + 1 = 4
16 > A[mid] = 12, so check right half

low = 4, high = 7
mid = (4 + 7) / 2 = 5, A[mid] = 20 > 16, so high = mid - 1 = 4
16 < A[mid] = 20, so check left half

low = 4, high = 4
mid = (4 + 4) / 2 = 4, A[mid] = 16 == 16, found target
*/

/*
2. (2 points) Short Answer (Hashing Concept)

Assume we use a hash table with open addressing (linear probing).

(a) (2 points)

Explain what clustering is in linear probing and why it hurts performance.

(2–4 sentences is enough.)

Answer:
Clustering in linear probing occurs when a group of occupied slots forms a contiguous block in the hash table. This happens because when a collision occurs, linear probing places the new element in the next available slot, which can lead to long runs of occupied slots. Clustering hurts performance because it increases the number of probes required to find an empty slot or to search for an element, leading to longer search times and increased likelihood of further collisions, which can degrade the efficiency of the hash table operations.

*/

/*
hash练习
Table size = 10
Hash function: h(key) = key % 10
Collision resolution: Linear Probing
依次插入：
72, 18, 43, 36, 6, 11
题目
画出 最终 hash table。
index: 0 1 2 3 4 5 6 7 8 9
value: _ _ _ _ _ _ _ _ _ _

Answer:
插入72: h(72) = 72 % 10 = 2, place 72 at index 2
index: 0 1  2 3 4 5 6 7 8 9
value: _ _ 72 _ _ _ _ _ _ _

插入18: h(18) = 18 % 10 = 8, place 18 at index 8
index: 0 1  2 3 4 5 6 7 8  9
value: _ _ 72 _ _ _ _ _ 18 _

插入43: h(43) = 43 % 10 = 3, place 43 at index 3
index: 0 1  2 3  4 5 6 7 8  9
value: _ _ 72 43 _ _ _ _ 18 _

插入36: h(36) = 36 % 10 = 6, place 36 at index 6
index: 0 1  2 3  4 5 6  7 8  9
value: _ _ 72 43 _ _ 36 _ 18 _

插入6: h(6) = 6 % 10 = 6, collision at index 6, linear probe to index 7, place 6 at index 7
*/

/*
double hashing概念：
double hashing使用两个不同的hash函数来计算索引。第一个hash函数h1(key)用于计算初始索引，第二个hash函数h2(key)用于计算步长。当发生碰撞时，新的索引将通过以下公式计算：
h1(key) = key % table_size
h2(key) = prime - (key % prime)

具体例子：
表大小 = 7，prime = 5：
h1(key) = key % 7
h2(key) = 5 - (key % 5)

插入 key = 14, 21, 28：

key     h1 (初始位置)       冲突？      h2 (步长)       最终位置 
14      14 % 7 = 0          否          —               0
21      21 % 7 = 0          是    5 - (21 % 5) = 4   (0 + 4) % 7 = 4
28      28 % 7 = 0          是    5 - (28 % 5) = 2   (0 + 2) % 7 = 2

例题：
表大小 = 11，h1(k) = k % 11，h2(k) = 7 - (k % 7)
依次插入：27, 38, 49, 60, 71
插入 27：
h1(27) = 27 % 11 = 5 → 位置5空闲 ✓
插入 38:
h1(38) = 38 % 11 = 5 → 冲突！
h2(38) = 7 - (38 % 7) = 7 - 3 = 4
探测：(5 + 1×4) % 11 = 9 → 空闲 ✓
插入 60：
h1(60) = 60 % 11 = 5 → 冲突！
h2(60) = 7 - (60 % 7) = 7 - 4 = 3
探测：(5 + 1×3) % 11 = 8 → 空闲 ✓
插入 71：
h1(71) = 71 % 11 = 5 → 冲突！
h2(71) = 7 - (71 % 7) = 7 - (71 % 7) = 7 - 1 = 6
探测：(5 + 1×6) % 11 = 0 → 空闲 ✓
最终哈希表：
index: 0  1 2 3 4 5  6 7 8  9  10
value: 71 _ _ _ _ 27 _ _ 60 38 _

*/