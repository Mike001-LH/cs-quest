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
            int size = q.size();
            for (int i = 0; i < size; i++) {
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
                for (auto dir : directions) {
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

