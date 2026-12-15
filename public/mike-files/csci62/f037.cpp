#include <vector>
#include <queue>
#include <iostream>
using namespace std;

class Solution {
public:
    vector<vector<int>> pacificAtlantic(vector<vector<int>>& heights) {
        int m = heights.size();
        int n = heights[0].size();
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