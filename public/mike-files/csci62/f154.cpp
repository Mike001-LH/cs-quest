/*
4. (5 points) In this problem, we will work with a simplified version of the undirected Graph class from lecture (see header below). 
You will modify the breadthFirstSearch method given so that instead of returning the list of vertices in the breadth first search traversal in the order they are visited, 
it returns a new graph containing only the edges used by the traversal. For example, when called on the graph below left, the function will return the graph on the below right.

• You can use the standard namespace, no #includes needed.
*/
/*
      0
     / \
    1---3
     \ / \
      2---4

      0
     / \
    1   3
     \   \
      2   4
*/
/*
这题要你修改 breadthFirstSearch 函数，改变它的行为：
原来：返回 BFS 遍历顺序的顶点列表（vector<int>）
改成：返回一个新的 Graph，只包含 BFS 遍历时走过的边
*/
#include <iostream>
#include <vector>
#include <set>
#include <queue>
#include <algorithm>
#include <cassert>

class Graph {
public:
    Graph() {}
    void add_Vertex() {
        adjLists.push_back(std::set<int>{});
    }
    void add_Edge(int i, int j) {
        adjLists[i].insert(j);
        adjLists[j].insert(i);
    }
    //n
    int n() const {
        return adjLists.size();
    }
    Graph breadthFirstSearch(int source) {  // 修改返回类型: vector<int> → Graph
        assert(source < n());
        std::queue<int> q;
        std::vector<bool> visited(n(), false);
        // std::vector<int> traversal;          // 删掉：不再需要traversal列表

        Graph bfsTree;                          // 新增：创建新图
        for (int i = 0; i < n(); i++)          // 新增：把所有顶点加入新图
            bfsTree.add_Vertex();              // 新增

        q.push(source);
        // traversal.push_back(source);         // 删掉：不记录source到traversal
        visited[source] = true;

        while (!q.empty()) {
            int current = q.front();
            q.pop();
            for (auto neighbor : adjLists[current]) {
                if (!visited[neighbor]) {
                    q.push(neighbor);
                    // traversal.push_back(neighbor);   // 删掉：不记录到traversal
                    visited[neighbor] = true;
                    bfsTree.add_Edge(current, neighbor); // 新增：记录这条BFS树边
                }
            }
        }
        // return traversal;                    // 删掉
        return bfsTree;                        // 新增：返回BFS树图
    }
private:
    std::vector<std::set<int> > adjLists;
};