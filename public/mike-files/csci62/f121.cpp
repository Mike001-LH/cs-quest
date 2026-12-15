#include<iostream>
#include<queue>
#include<algorithm>
#include<set>
#include<cassert>
using namespace std;

class Graph {
public:
    Graph() {};
    Graph(int numVertices) {
        for (int i = 0; i < numVertices; i++){
            addVertex();
        }
    }
    int n() const {
        return adjLists.size();
    }
    int m() const {
        int totalEdges = 0;
        for(auto aList : adjLists) {
            totalEdges += aList.size();
        }
        return totalEdges / 2;
    }
    void addVertex() {
        adjLists.push_back(set<int>());
    }
    void addEdge(int i, int j) {
        assert(i < n() && j < n());
        adjLists[i].insert(j);
        adjLists[j].insert(i);
    }
    void deleteEdge(int i, int j) {
        assert(i < n() && j < n());
        adjLists[i].erase(j);
        adjLists[j].erase(i);
    }
    std::vector<int> breadthFirstSearch(int source);
    std::vector<int> depthFirstSearch(int source);
    std::vector<int> depthFirstSearchRecursive(int source);
    std::vector<int> shortestPath(int from, int to);
    int shortestPathLength(int from, int to);
    bool isAcyclic(int source);
    //
    std::vector<int> topoSort(int source);

    bool isBipartite(int source);
private:
    vector<set<int>> adjLists;
    void dfsHelper(int source, vector<bool>& visited, vector<int>& traversal);
};

//普通bfs和dfs快速实现：
std::vector<int> Graph::depthFirstSearchRecursive(int source){
    std::vector<bool> visited(n(), false);
    std::vector<int> traversal(n(), -1);
    dfsHelper(source, visited, traversal);
    return traversal;
}

void Graph::dfsHelper(int source, vector<bool>& visited, vector<int>& traversal){
    visited[source] = true;
    traversal.push_back(source);
    for (auto neighbor : adjLists[source]){
        dfsHelper(neighbor, visited, traversal);
    }
}

std::vector<int> Graph::breadthFirstSearch(int source){
    std::vector<bool> visited(n(), false);
    std::vector<int> traversal;
    std::queue<int> q;
    q.push(source);
    visited[source] = true;
    while(!q.empty()){
        int current = q.front();
        q.pop();
        for (auto neighbor : adjLists[current]){
            if (!visited[neighbor]){
                visited[neighbor] = true;
                q.push(neighbor);
                traversal.push_back(neighbor);
            }
        }
    }
    return traversal;
}

//提示：这东西可以用两种颜色来染色，如果在染色过程中发现有一个邻居和当前节点颜色相同，那么就不是二分图了
bool Graph::isBipartite(int source) {
    vector<int> color(n(), -1);
    vector<bool> visited(n(), false);
    queue<int> q;
    q.push(source);
    color[source] = 0;
    visited[source] = true;
    while(!q.empty()){
        int current = q.front();
        q.pop();
        for (auto neighbor : adjLists[current]){
            if (visited[neighbor] == false){
                visited[neighbor] = true;
                color[neighbor] = 1 - color[current];
                q.push(neighbor);
            }
        }
    }
    // check if there are any adjacent vertices with the same color
    for (int i = 0; i < n(); i++){
        for (auto neighbor : adjLists[i]){
            if (color[i] == color[neighbor]){
                return false;
            }
        }
    }
    return true;
}

class DirectedGraph { 
public:
    DirectedGraph(){} 
    void addVertex() { 
        edges.push_back(set<int>()); 
    } 
    void addEdge(int id1, int id2) { 
        edges[id1].insert(id2); 
    } 
    vector<int> findCycle(int source);

private:
    vector<set<int> > edges; //out-neighbors for each vertex 
    int cycleHelper(int current, vector<int>& visited, vector<int>& previous);

};

vector<int> DirectedGraph::findCycle(int source) {
    vector<int> visited(edges.size(), 0);//0 means unvisited, 1 means visiting, 2 means visited
    vector<int> previous(edges.size(), -1);
    visited[source] = 1;
    int loopVertex = cycleHelper(source, visited, previous);
    if (loopVertex == -1){
        return vector<int>();
    }
    vector<int> path;
    path.push_back(loopVertex);
    int current = previous[loopVertex];
    while(current != loopVertex){
        path.push_back(current);
        current = previous[current];
    }
    return path;
}

int DirectedGraph::cycleHelper(int current, vector<int>& visited, vector<int>& previous){
    for (auto neighbor : edges[current]){
        if(visited[neighbor] == 1){//the neighbor is on the path to current, so there's a cycle
            previous[neighbor] = current;
            return neighbor;
        }
        else if(visited[neighbor] == 0){
            visited[neighbor] = 1;
            previous[neighbor] = current;
            int result = cycleHelper(neighbor, visited, previous);
            if (result != -1){
                return result;
            }
        }
        ////if visited[neighbor]==2 do nothing, because that means the neighbor has already been fully explored and is not on the path to current
    }
    visited[current] = 2;
    return -1;
}