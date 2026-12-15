/*
笹上为定一个无向图，判断该图是否为二分图(BipartiteGraph)。
如果是二分图，返回 true:否则返回 false
请使用 DFS (深度优先搜索) 实现。
提示:二分图可以将顶点分成两个集合，使得每条边都连接两个不同集合的顶点。这等同于能否用两种颜箸保时给图着色，使得相邻节点颜色不同。
*/

#include <vector>
#include <set>
using namespace std;

class Graph {
private:
    vector<set<int>> adjLists;
public:
    int n() {
        return adjLists.size();
    }
    int m() {
        int count = 0;
        for(auto v:adjLists){
            count+=v.size();
        }
        return count/2;
    }   
    void addVertex() {
        adjLists.push_back(set<int>());
    }
    void addEdge(int u, int v) {
        adjLists[u].insert(v);
        adjLists[v].insert(u);
    }
    bool dfs(int node, vector<int> &colors, int color) {
        colors[node] = color;
        for (int neighbor : adjLists[node]) {
            if (colors[neighbor] == -1) {
                if (!dfs(neighbor, colors, 1 - color)) {//没染色的邻居染成和当前节点不同的颜色，如果染色过程中发现冲突了，说明这个图不是二分图，返回false
                    return false;
                }
            }
            else if (colors[neighbor] == color) {//如果这个邻居已经染色了，并且颜色和当前节点一样，说明这个图不是二分图，返回false
                return false;
            }
        }
        return true;
    }
    bool isBipartite() {
        vector<int> colors(n(), -1);//-1 means uncolored, 0 and 1 are the two colors
        for (int i = 0; i < n(); i++) {
            if (colors[i] == -1) {
                if (!dfs(i, colors, 0)) {
                    return false;
                }
            }
        }
        return true;
    }
    
    vector<vector<int>> getBipartition() {
        vector<int> colors(n(), -1);
        for (int i = 0; i < n(); i++) {
            if (colors[i] == -1) {
                if (!dfs(i, colors, 0)) {
                    return vector<vector<int>>(); // not bipartite, return empty
                }
            }
        }
        // If we reach here, the graph is bipartite.
        vector<vector<int>> bipartition(2);//2个集合
        for (int i = 0; i < n(); i++) {
            if (colors[i] != -1) {
                bipartition[colors[i]].push_back(i);//根据颜色把节点分到两个集合里,0在bipartition[0]里，1在bipartition[1]里
            }
        }
        return bipartition;
    }
};