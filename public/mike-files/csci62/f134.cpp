/*
给定一个无向图的邻接矩阵表示，编写函数计算图中连通分量的数量。
连通分量是指图中任意两个顶点都相互可达的最大子图。
函数原型：int countComponents(int n, vector<vector<int>>& isConnected)
输入：•`n`：图中顶点的数量•`isConnected`：`n×n`的邻接矩阵，
`isConnected[i][j] = 1`表示顶点i和顶点j之间有边，
`isConnected[i][j] = 0`表示没有边输出：
•返回连通分量的数量示例：输入: n = 5, isConnected = [[1,1,0,0,0],[1,1,0,0,0],[0,0,1,1,0],[0,0,1,1,0],[0,0,0,0,1]]输出: 3解释: 有3个连通分量：{0,1}, {2,3}, {4}
*/
#include <iostream>
#include <vector>
#include <queue>
#include <set>
#include <cassert>
using namespace std;

class Graph {
private:
    vector<set<int>> adjLists;
public:
    Graph() {}
    void addVertex() {
        adjLists.push_back(set<int>());
    }
    void addEdge(int u, int v) {
        adjLists[u].insert(v);
        adjLists[v].insert(u);
    }
    int n() {
        return adjLists.size();
    }
    int m() {
        int count = 0;
        for(auto list : adjLists) {
            count += list.size();
        }
        return count / 2;
    }
    int countComponents(int n, vector<vector<int>>& isConnected) {//n是顶点数量，isConnected是邻接矩阵
        vector<bool> visited(n, false);
        int count = 0;

        for (int i = 0; i < n; i++) {
            if (!visited[i]) {
                count++;
                queue<int> q;
                q.push(i);
                visited[i] = true;

                while (!q.empty()) {
                    int current = q.front();
                    q.pop();
                    for (int neighbor = 0; neighbor < n; neighbor++) {
                        if (isConnected[current][neighbor] == 1 && !visited[neighbor]) {//如果current和neighbor之间有边，并且neighbor没有被访问过，那么把neighbor加入队列，并且标记neighbor已经被访问过了
                            visited[neighbor] = true;
                            q.push(neighbor);
                        }
                    }
                }
            }
        }
        return count;
    }
};
