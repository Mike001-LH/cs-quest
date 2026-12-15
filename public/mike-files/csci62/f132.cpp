#include<iostream>
#include<vector>
#include<queue>
#include<set>
#include<algorithm>
#include<stack>
#include<cassert>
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
    vector<int> breadthFirstSearch(int source) {
        vector<bool> visited(n(), false);
        vector<int> traversal;
        queue<int> q;

        visited[source] = true;
        q.push(source);
        
        while (!q.empty()) {
            int current = q.front();
            q.pop();
            traversal.push_back(current);
            for (int neighbor : adjLists[current]) {
                if (!visited[neighbor]) {
                    visited[neighbor] = true;
                    q.push(neighbor);
                    traversal.push_back(neighbor);
                }
            }
        }
        return traversal;
    }

    vector<int> depthFirstSearch(int source) {
        vector<bool> visited(n(), false);
        vector<int> traversal;
        stack<int> s;

        visited[source] = true;
        s.push(source);

        while (!s.empty()) {
            int current = s.top();
            s.pop();
            traversal.push_back(current);
            for (int neighbor : adjLists[current]) {
                if (!visited[neighbor]) {
                    visited[neighbor] = true;
                    s.push(neighbor);
                    traversal.push_back(neighbor);
                }
            }
        }
        return traversal;
    }

    //接下来是递归版本的dfs
    vector<int> depthFirstSearchRecursive(int source) {
        vector<bool> visited(n(), false);
        vector<int> traversal;
        DFSHelper(source, visited, traversal);//从source开始递归访问图
        return traversal;
    }

    void DFSHelper(int current, vector<bool> &visited, vector<int> &traversal) {
        visited[current] = true;
        traversal.push_back(current);
        for (int neighbor : adjLists[current]) {//遍历current的邻居
            if (!visited[neighbor]) {
                DFSHelper(neighbor, visited, traversal);//如果这个邻居没有被访问过，那么递归访问这个邻居
            }
        }
    }

    vector<int> shortestPath(int from, int to) {
        assert(from<n() && to <n());
        vector<bool> visited(n(), false);
        vector<int> prev(n(), -1);
        queue<int> q;
        //initialize
        visited[from] = true;
        q.push(from);
        //BFS
        while (!q.empty()) {
            int current = q.front();
            q.pop();
            if (current == to) {
                break;
            }
            for (int neighbor : adjLists[current]) {
                if (!visited[neighbor]) {
                    visited[neighbor] = true;
                    prev[neighbor] = current;
                    q.push(neighbor);
                }
            }
        }
        vector<int> path;
        int current = to;//从to开始往回trace，直到current等于-1，也就是from的previous
        while (current != -1) {
            path.push_back(current);
            current = prev[current];
        }
        reverse(path.begin(), path.end());
        return path;
    }

    int shortestPathLength(int from, int to) {
        queue<int> q;
        vector<bool> visited(n(), false);
        vector<int> distance(n(), -1);

        visited[from] = true;
        q.push(from);
        distance[from] = 0;
        while (!q.empty()) {
            int current = q.front();
            q.pop();
            for (int neighbor : adjLists[current]) {
                if (!visited[neighbor]) {
                    visited[neighbor] = true;
                    q.push(neighbor);
                    distance[neighbor] = distance[current] + 1;
                }
            }
        }
        return distance[to];
    }

    bool isAcyclic(int source) {
        assert(source<n());
        queue<int> q;
        vector<bool> visited(n(), false);
        q.push(source);
        visited[source] = true;
        while (!q.empty()) {//用bfs
            int current = q.front();
            q.pop();
            int count = 0;
            for (int neighbor : adjLists[current]) {
                if (!visited[neighbor]) {
                    visited[neighbor] = true;
                    q.push(neighbor);
                }
                else{
                    count++;
                    if (count >= 2) {//如果current有两个已访问过的邻居，说明有cycle，返回false
                        return false;
                    }
                }
            }
        }
        return true;
    }

};

class DirectedGraph {
private:
    vector<set<int>> outAdjacencyLists;
    bool topoSortHelper(int current, vector<int> &visited, vector<int> &traversal){
        for (auto neighbor:outAdjacencyLists[current]) {
            if (visited[neighbor] == 1) {
                return false;
            }
            else if (visited[neighbor] == 0) {
                visited[neighbor] = 1;
                if (!topoSortHelper(neighbor, visited, traversal)) {//如果访问neighbor的过程中发现了cycle，说明整个图有cycle，所以返回false
                    return false;
                }
            }
        }
        traversal.push_back(current);//current的邻居都访问过了，所以把current加入traversal
        visited[current] = 2;//current完全访问过了，设为2
        return true;
    }
    int unexplored(vector<int> visited) {
        for (int i = 0; i < visited.size(); i++) {
            if (visited[i] == 0) {
                return i;//如果visited[i]是0，说明这个点没有被访问过，返回这个点的编号
            }
        }
        return -1;
    }
public:
    DirectedGraph() {}
    int n() {
        return outAdjacencyLists.size();
    }
    int m() {
        int count = 0;
        for (auto list : outAdjacencyLists) {
            count += list.size();
        }
        return count;
    }
    void addVertex() {
        outAdjacencyLists.push_back(set<int>());
    }
    void addEdge(int id1, int id2) {
        outAdjacencyLists[id1].insert(id2);
    }
    vector<int> topoSort(int source) {
        vector<int> visited(n(), 0);
        vector<int> traversal;
        visited[source] = 1;//从source开始访问，设为1，表示正在访问这个点了
        if (topoSortHelper(source, visited, traversal)) {
            return traversal;//如果从source开始没有发现cycle，返回traversal，也就是topological order了，topological中文意思是“拓扑的”，也就是按照依赖关系排序的顺序了，例如如果a依赖b，b依赖c，那么topological order就是c, b, a了
        }
        else {
            return vector<int>();//如果从source开始发现了cycle，返回空的vector
        }
    }
    
};