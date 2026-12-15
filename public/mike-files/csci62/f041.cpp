/*
200. Number of Islands

Given an m x n 2D binary grid grid which represents a map of '1's (land) and '0's (water), return the number of islands.

An island is surrounded by water and is formed by connecting adjacent lands horizontally or vertically. You may assume all four edges of the grid are all surrounded by water.

Example 1:

Input: grid = [
  ["1","1","1","1","0"],
  ["1","1","0","1","0"],
  ["1","1","0","0","0"],
  ["0","0","0","0","0"]
]
Output: 1
Example 2:

Input: grid = [
  ["1","1","0","0","0"],
  ["1","1","0","0","0"],
  ["0","0","1","0","0"],
  ["0","0","0","1","1"]
]
Output: 3
 

Constraints:

m == grid.length
n == grid[i].length
1 <= m, n <= 300
grid[i][j] is '0' or '1'.

Constraints:

m == grid.length
n == grid[i].length
1 <= m, n <= 300
grid[i][j] is '0' or '1'.
*/

// DFS solution
#include <vector>
#include <queue>
using namespace std;

class Solution {
public:
    int numIslands(vector<vector<char>>& grid) {
        int m = grid.size();//lines
        int n = grid[0].size();//columns
        if (!(1 <= m && n <= 300)) return 0;
        if (grid.empty()|| n == 0 || m == 0) return 0;
        int count = 0;
        vector<vector<bool>> visited(m, vector<bool>(n, false));
        queue<pair<int, int>> q;
        vector<pair<int, int>> directions = {{-1, 0}, {1, 0}, {0, -1}, {0, 1}};
        for (int i = 0; i < m; i++) {
            for (int j = 0; j < n; j++) {
                //if this cell is land and not visited, we found an island
                if (grid[i][j] == '1' && !visited[i][j]) {
                    count++;
                    q.push({i, j});
                    visited[i][j] = true;
                    //use BFS to mark all connected land cells as visited
                    while (!q.empty()) {
                        auto current = q.front();
                        q.pop();
                        //x is the row index, y is the column index
                        int x = current.first;
                        int y = current.second;
                        for (auto dir : directions) {
                            int newX = x + dir.first;
                            int newY = y + dir.second;
                            //check if the new position is within bounds, is land, and not visited
                            if (newX >= 0 && newX < m && newY >= 0 && newY < n &&
                                grid[newX][newY] == '1' && !visited[newX][newY]) {
                                    visited[newX][newY] = true;
                                    q.push({newX, newY});
                            }
                        }
                    }
                }
            }
        }
        return count;
    }
};