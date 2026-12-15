#include <iostream>
#include <set>
#include <string>
#include <vector>
#include <fstream>
#include <sstream>
#include <cassert>
#include <queue>
#include <stack>
#include <algorithm>

class Graph {
public:
    Graph() {}

    // number of vertices
    int n() const {
        return adjLists.size();
    }

    // number of edges
    int m() const {
        int count = 0;
        for (auto list : adjLists) {
            count += list.size();
        }
        return count / 2;
    }

    // add vertex
    void addVertex() {
        adjLists.push_back(std::set<int>{});
    }

    // add edge
    void addEdge(int i, int j) {
        assert(i < n() && j < n());
        adjLists[i].insert(j);
        adjLists[j].insert(i);
    }

    // delete edge
    void deleteEdge(int i, int j) {
        assert(i < n() && j < n());
        adjLists[i].erase(j);
        adjLists[j].erase(i);
    }

    // BFS
    void BFS(int source);

    // DFS (recursive)
    std::vector<int> DFS(int source);
    void DFSHelper(int source, std::vector<bool>& visited, std::vector<int>& traversal);

    // DFS (stack)
    void DFSstack(int source);

    // shortest path (BFS)
    std::vector<int> shortestPath(int from, int to);

    // check cycle (BFS version,你原来的逻辑)
    bool isAcyclic(int source);

private:
    std::vector<std::set<int>> adjLists;
};

////////////////////////////////////////////////////////////
// BFS
////////////////////////////////////////////////////////////
void Graph::BFS(int source) {
    assert(source < n());

    std::queue<int> q;
    std::vector<bool> visited(n(), false);

    q.push(source);
    visited[source] = true;

    while (!q.empty()) {
        int current = q.front();
        q.pop();

        std::cout << current << " ";

        for (auto neighbor : adjLists[current]) {
            if (!visited[neighbor]) {
                visited[neighbor] = true;
                q.push(neighbor);
            }
        }
    }
    std::cout << std::endl;
}

////////////////////////////////////////////////////////////
// DFS (recursive)
////////////////////////////////////////////////////////////
std::vector<int> Graph::DFS(int source) {
    assert(source < n());

    std::vector<bool> visited(n(), false);
    std::vector<int> traversal;

    DFSHelper(source, visited, traversal);

    return traversal;
}

void Graph::DFSHelper(int source, std::vector<bool>& visited, std::vector<int>& traversal) {
    visited[source] = true;
    traversal.push_back(source);

    for (auto neighbor : adjLists[source]) {
        if (!visited[neighbor]) {
            DFSHelper(neighbor, visited, traversal);
        }
    }
}

////////////////////////////////////////////////////////////
// DFS (stack)
////////////////////////////////////////////////////////////
void Graph::DFSstack(int source) {
    assert(source < n());

    std::vector<bool> visited(n(), false);
    std::stack<int> s;

    s.push(source);

    while (!s.empty()) {
        int current = s.top();
        s.pop();

        if (!visited[current]) {
            visited[current] = true;
            std::cout << current << " ";

            for (auto neighbor : adjLists[current]) {
                if (!visited[neighbor]) {
                    s.push(neighbor);
                }
            }
        }
    }
    std::cout << std::endl;
}

////////////////////////////////////////////////////////////
// shortest path (BFS)
////////////////////////////////////////////////////////////
std::vector<int> Graph::shortestPath(int from, int to) {
    assert(from < n());

    std::queue<int> q;
    std::vector<bool> visited(n(), false);
    std::vector<int> previous(n(), -1);

    q.push(from);
    visited[from] = true;

    while (!q.empty()) {
        int current = q.front();
        q.pop();

        for (int neighbor : adjLists[current]) {
            if (!visited[neighbor]) {
                q.push(neighbor);
                visited[neighbor] = true;
                previous[neighbor] = current;
            }
        }
    }

    std::vector<int> path;
    int current = to;

    while (current != -1) {
        path.push_back(current);
        current = previous[current];
    }

    std::reverse(path.begin(), path.end());
    return path;
}

////////////////////////////////////////////////////////////
// isAcyclic (你原来的 BFS写法)
////////////////////////////////////////////////////////////
bool Graph::isAcyclic(int source) {
    assert(source < n());

    std::queue<int> q;
    std::vector<bool> visited(n(), false);

    q.push(source);
    visited[source] = true;

    while (!q.empty()) {
        int current = q.front();
        q.pop();

        int count = 0;

        for (int neighbor : adjLists[current]) {
            if (!visited[neighbor]) {
                q.push(neighbor);
                visited[neighbor] = true;
            } else {
                count++;
                if (count >= 2) {
                    return false;
                }
            }
        }
    }
    return true;
}

////////////////////////////////////////////////////////////
// main 测试
////////////////////////////////////////////////////////////
int main() {
    Graph g;

    // 创建图
    for (int i = 0; i < 6; i++) {
        g.addVertex();
    }

    g.addEdge(0,1);
    g.addEdge(1,2);
    g.addEdge(2,3);
    g.addEdge(2,5);
    g.addEdge(3,5);
    g.addEdge(4,3);
    g.addEdge(0,4);

    std::cout << "BFS: ";
    g.BFS(0);

    std::cout << "DFS (recursive): ";
    std::vector<int> dfs = g.DFS(0);
    for (int v : dfs) std::cout << v << " ";
    std::cout << std::endl;

    std::cout << "DFS (stack): ";
    g.DFSstack(0);

    std::cout << "Shortest Path 0 -> 2: ";
    std::vector<int> path = g.shortestPath(0, 2);
    for (int v : path) std::cout << v << " ";
    std::cout << std::endl;

    std::cout << "Is Acyclic: " << g.isAcyclic(0) << std::endl;

    return 0;
}