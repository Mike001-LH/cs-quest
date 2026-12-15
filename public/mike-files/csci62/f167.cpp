#include <iostream>
#include <set>
#include <vector>
#include <algorithm>

using namespace std;

class DirectedGraph {
public:
    DirectedGraph() {}

    void addVertex() {
        edges.push_back(set<int>());
    }

    void addEdge(int id1, int id2) {
        edges[id1].insert(id2);
    }

    vector<int> findCycle(int source) {
        vector<int> visited(edges.size(), 0);
        vector<int> previous(edges.size(), -1);

        visited[source] = 1;

        int loopVertex = cycleHelper(source, visited, previous);

        if (loopVertex == -1) {
            return vector<int>();
        }

        vector<int> path;

        path.push_back(loopVertex);

        int current = previous[loopVertex];

        while (current != loopVertex) {
            path.push_back(current);
            current = previous[current];
        }

        path.push_back(loopVertex);

        reverse(path.begin(), path.end());

        return path;
    }

private:
    vector<set<int>> edges;

    // visited = 0 → 没访问过
    // visited = 1 → 正在递归栈中
    // visited = 2 → 已经彻底访问完成
    int cycleHelper(int current,
                    vector<int>& visited,
                    vector<int>& previous) {

        for (auto neighbor : edges[current]) {

            // 如果 neighbor 正在递归栈里，说明找到环
            if (visited[neighbor] == 1) {
                previous[neighbor] = current;
                return neighbor;
            }

            // 如果 neighbor 没访问过，就继续 DFS
            if (visited[neighbor] == 0) {
                visited[neighbor] = 1;
                previous[neighbor] = current;

                int result = cycleHelper(neighbor, visited, previous);

                // result != -1 说明下面已经找到环
                if (result != -1) {
                    return result;
                }
            }
        }

        // current 的所有邻居都检查完了
        // 它不再属于“正在访问”
        visited[current] = 2;

        // 从 current 出发没找到环
        return -1;
    }
};