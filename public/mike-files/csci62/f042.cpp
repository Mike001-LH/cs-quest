/*
There is an m x n rectangular island that borders both the Pacific Ocean and Atlantic Ocean. 
The Pacific Ocean touches the island's left and top edges, 
and the Atlantic Ocean touches the island's right and bottom edges.

The island is partitioned into a grid of square cells. 
You are given an m x n integer matrix heights where heights[r][c] represents the height above sea level of the cell at coordinate (r, c).

The island receives a lot of rain, and the rain water can flow to neighboring cells directly north, 
south, east, and west if the neighboring cell's height is less than or equal to the current cell's height. 
Water can flow from any cell adjacent to an ocean into the ocean.

Return a 2D list of grid coordinates result where result[i] = [ri, ci] denotes that rain water can flow from cell (ri, ci) to both the Pacific and Atlantic oceans.

            Pacific Ocean
        ┌───┬───┬───┬───┬───┐---------------
Pacific │ 1 │ 2 │ 2 │ 3 │*5*│ Atlantic
Ocean   ├───┼───┼───┼───┼───┤ Ocean
        │ 3 │ 2 │ 3 │*4*│*4*│
        ├───┼───┼───┼───┼───┤
        │ 2 │ 4 │*5*│ 3 │ 1 │
        ├───┼───┼───┼───┼───┤
        │*6*│*7*│ 1 │ 4 │ 5 │
        ├───┼───┼───┼───┼───┤
        │*5*│ 1 │ 1 │ 2 │ 4 │
--------└───┴───┴───┴───┴───┘
            Atlantic Ocean


Input: heights = [[1,2,2,3,5],[3,2,3,4,4],[2,4,5,3,1],[6,7,1,4,5],[5,1,1,2,4]]
Output: [[0,4],[1,3],[1,4],[2,2],[3,0],[3,1],[4,0]]
Explanation: The following cells can flow to the Pacific and Atlantic oceans, as shown below:
[0,4]: [0,4] -> Pacific Ocean 
       [0,4] -> Atlantic Ocean
[1,3]: [1,3] -> [0,3] -> Pacific Ocean 
       [1,3] -> [1,4] -> Atlantic Ocean
[1,4]: [1,4] -> [1,3] -> [0,3] -> Pacific Ocean 
       [1,4] -> Atlantic Ocean
[2,2]: [2,2] -> [1,2] -> [0,2] -> Pacific Ocean 
       [2,2] -> [2,3] -> [2,4] -> Atlantic Ocean
[3,0]: [3,0] -> Pacific Ocean 
       [3,0] -> [4,0] -> Atlantic Ocean
[3,1]: [3,1] -> [3,0] -> Pacific Ocean 
       [3,1] -> [4,1] -> Atlantic Ocean
[4,0]: [4,0] -> Pacific Ocean 
       [4,0] -> Atlantic Ocean
Note that there are other possible paths for these cells to flow to the Pacific and Atlantic oceans.
Example 2:

Input: heights = [[1]]
Output: [[0,0]]
Explanation: The water can flow from the only cell to the Pacific and Atlantic oceans.


Constraints:

m == heights.length
n == heights[r].length
1 <= m, n <= 200
0 <= heights[r][c] <= 105
*/

/*
思路如下：
heights:          pacific可达:      atlantic可达:     交集(答案):
1  2  2  3  5     T  T  T  T  T     .  .  .  .  T     .  .  .  .  ✓
3  2  3  4  4     T  T  T  T  T     .  .  .  T  T     .  .  .  ✓  ✓
2  4  5  3  1     T  T  T  .  .     .  .  T  T  T     .  .  ✓  .  .
6  7  1  4  5     T  T  .  T  T     T  T  .  T  T     ✓  ✓  .  .  .
5  1  1  2  4     T  .  .  T  T     T  T  T  T  T     ✓  .  .  .  .
也就是说，先分别从pacific和atlantic的边界出发，进行DFS或BFS，找到所有可达的点。最后取交集即可。
*/


#include <vector>
#include <queue>
#include <iostream>
using namespace std;

class Solution {
public:
    vector<vector<int>> pacificAtlantic(vector<vector<int>>& heights) {
        int m = heights.size();//长度
        int n = heights[0].size();//宽度
        vector<vector<bool>> pacific(m, vector<bool>(n, false));
        vector<vector<bool>> atlantic(m, vector<bool>(n, false));
        queue<pair<int, int>> q;
        vector<pair<int, int>> directions = {{-1, 0}, {1, 0}, {0, -1}, {0, 1}};
        
        //first, initalize the edge cells for both oceans, where
        //the left and top edges are for Pacific Ocean, and the right and bottom edges are for Atlantic Ocean

        //BFS for Pacific Ocean 

        // BFS for Pacific Ocean
        // pacific edge: left column + top row
        for (int r = 0; r < m; r++) {
            pacific[r][0] = true;
            q.push({r, 0});
        }
        for (int c = 0; c < n; c++) {
            pacific[0][c] = true;
            q.push({0, c});
        }
        //now BFS, starting from the Pacific edge, find all reachable points
        while (!q.empty()) {
            auto current = q.front();
            q.pop();
            int x = current.first;
            int y = current.second;
            for (auto dir : directions) {
                int newX = x + dir.first;
                int newY = y + dir.second;
                //in the edge, from low to high, not visited, then we can flow to this new coordinate
                if (newX >= 0 && newX < m && newY >= 0 && newY < n &&
                    heights[newX][newY] >= heights[x][y] && !pacific[newX][newY]) {
                        pacific[newX][newY] = true;
                        q.push({newX, newY});
                }
            }
        }

        // BFS for Atlantic Ocean
        // atlantic edge: right column + bottom row
        for (int r = 0; r < m; r++) {
            atlantic[r][n-1] = true;
            q.push({r, n-1});
        }
        for (int c = 0; c < n; c++) {
            atlantic[m-1][c] = true;
            q.push({m-1, c});
        }
        //now BFS, starting from the Atlantic edge, find all reachable points
        while (!q.empty()) {
            auto current = q.front();
            q.pop();
            int x = current.first;
            int y = current.second;
            for (auto dir : directions) {
                int newX = x + dir.first;
                int newY = y + dir.second;
                //in the edge, from low to high, not visited, then we can flow to this new coordinate
                if (newX >= 0 && newX < m && newY >= 0 && newY < n &&
                    heights[newX][newY] >= heights[x][y] && !atlantic[newX][newY]) {
                        atlantic[newX][newY] = true;
                        q.push({newX, newY});
                }
            }
        }
        //finally, find the intersection of the two boolean matrices
        vector<vector<int>> result;
        for (int r = 0; r < m; r++) {
            for (int c = 0; c < n; c++) {
                if (pacific[r][c] && atlantic[r][c]) {
                    result.push_back({r, c});
                }
            }
        }
        return result;
    }
};