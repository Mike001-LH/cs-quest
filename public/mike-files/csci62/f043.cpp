/*
1091. Shortest Path in Binary Matrix

Given an n x n binary matrix grid, return the length of the shortest clear path in the matrix. If there is no clear path, return -1.

A clear path in a binary matrix is a path from the top-left cell (i.e., (0, 0)) to the bottom-right cell (i.e., (n - 1, n - 1)) such that:

All the visited cells of the path are 0.
All the adjacent cells of the path are 8-directionally connected (i.e., they are different and they share an edge or a corner).
The length of a clear path is the number of visited cells of this path.

Example 1:
｜0｜1｜     走法：左上，右下
｜1｜0｜     
Input: grid = [[0,1],[1,0]]
Output: 2

Example 2:
|0｜0｜0｜     走法：左上，右，右下，下
|1｜1｜0｜     
|1｜1｜0｜     
Input: grid = [[0,0,0],[1,1,0],[1,1,0]]
Output: 4

Constraints:
n == grid.length
n == grid[i].length
1 <= n <= 100
grid[i][j] is 0 or 1


提示：Do a breadth first search to find the shortest path.
*/
#include <vector>
#include <queue>
using namespace std;

class Solution {
public:
    int shortestPathBinaryMatrix(vector<vector<int>>& grid) {
        int n = grid.size();
        //first check if the start and end points are blocked
        if (grid[0][0] == 1 || grid[n-1][n-1] == 1) {
            return -1;
        }
        if (n == 1) {
            return 1;
        }
        vector<vector<bool>> visited(n, vector<bool>(n, false));
        queue<pair<int, int>> q;
        q.push({0, 0});
        visited[0][0] = true;
        int pathLength = 1; 

        //directions for 8-directional movement
        vector<pair<int, int>> directions = {{-1, -1}, {-1, 0}, {-1, 1},
                                             {0, -1},          {0, 1}, 
                                             {1, -1}, {1, 0}, {1, 1}};

        //BFS
        while (!q.empty()) {
            int size = q.size();//当前层的节点数量，也就是当前路径长度的节点数量
            for (int i = 0; i < size; i++) {//逐个处理当前层
                auto current = q.front();
                q.pop();
                //x is the row index, y is the column index
                int x = current.first;
                int y = current.second;
                //check if we have reached the end point
                if (x == n - 1 && y == n - 1) {
                    return pathLength;
                }
                //explore all 8 directions
                for (auto dir : directions) {//检查哪个方向可以走，满足条件的方向就加入队列
                    int newX = x + dir.first;
                    int newY = y + dir.second;
                    //check if the new position is within bounds, whether they are 0(not blocked) and whether they have been visited
                    if (newX >= 0 && newX < n && newY >= 0 && newY < n &&
                        grid[newX][newY] == 0 && !visited[newX][newY]) {
                            visited[newX][newY] = true;
                            q.push({newX, newY});
                    }
                }
            }
            pathLength++;
        }
        return -1;
    }
};

/*
例子：

0 0 0
1 1 0
1 1 0

grid = [[0,0,0],[1,1,0],[1,1,0]]

初始状态：
q = [(0,0)]，visited[0][0]=true，pathLength=1

─────────────────────────────────────────
第1层（size=1）：

  取出 (0,0)，不是终点
  检查8个方向：
    (-1,-1) 越界 ✗
    (-1, 0) 越界 ✗
    (-1, 1) 越界 ✗
    ( 0,-1) 越界 ✗
    ( 0, 1) → (0,1)，grid=0，未访问 ✓ 入队
    ( 1,-1) 越界 ✗
    ( 1, 0) → (1,0)，grid=1 ✗
    ( 1, 1) → (1,1)，grid=1 ✗

  层结束，pathLength++ → pathLength=2
  q = [(0,1)]

─────────────────────────────────────────
第2层（size=1）：

  取出 (0,1)，不是终点
  检查8个方向：
    (-1, 0)(-1,1)(-1,2) 越界 ✗
    ( 0, 0) → visited ✗
    ( 0, 2) → (0,2)，grid=0，未访问 ✓ 入队
    ( 1, 0) → grid=1 ✗
    ( 1, 1) → grid=1 ✗
    ( 1, 2) → (1,2)，grid=0，未访问 ✓ 入队

  层结束，pathLength++ → pathLength=3
  q = [(0,2), (1,2)]

─────────────────────────────────────────
第3层（size=2）：

  取出 (0,2)，不是终点
  检查8个方向：
    ( 0, 1) → visited ✗
    ( 1, 1) → grid=1 ✗
    ( 1, 2) → visited ✗
    其余越界 ✗
    → 无新节点入队

  取出 (1,2)，不是终点
  检查8个方向：
    ( 0, 1) → visited ✗
    ( 0, 2) → visited ✗
    ( 1, 1) → grid=1 ✗
    ( 2, 1) → grid=1 ✗
    ( 2, 2) → (2,2)，grid=0，未访问 ✓ 入队
    其余越界或visited ✗

  层结束，pathLength++ → pathLength=4
  q = [(2,2)]

─────────────────────────────────────────
第4层（size=1）：

  取出 (2,2)
  x==n-1 && y==n-1 → 到达终点！
  return pathLength → return 4 ✓
*/