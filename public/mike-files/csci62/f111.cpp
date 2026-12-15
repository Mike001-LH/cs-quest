#include<iostream>
#include<queue>
#include<algorithm>
#include<set>
#include<cassert>

class Graph {
public:
    // pre: none
    // post: an empty Graph has been created
    Graph() {}

    // pre: none
    // post: returns the number of vertices in this Graph
    int n() const {
        return adjLists.size();
    }

    // pre: none
    // post: returns the number of edges in this Graph
    int m() const {
        int totalEdges = 0;
        for(auto aList : adjLists) {
            totalEdges += aList.size();
        }
        return totalEdges / 2;
    }

    // pre: none
    // post: a new vertex with label n() has been added to this Graph
    void addVertex() {
        adjLists.push_back(std::set<int>());
    }

    // pre: i < n() && j < n()
    // post: edge {i, j} has been added to this Graph
    //       if it is not an edge already
    void addEdge(int i, int j) {
        assert(i < n() && j < n());
        adjLists[i].insert(j);
        adjLists[j].insert(i);
    }

    // pre: i < n() && j < n()
    // post: edge {i, j} is not in this Graph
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

private:
    // assumption: vertices are numbered 0, 1, ..., n-1
    std::vector<std::set<int>> adjLists;

    std::vector<int> dfsHelper(int source, std::vector<bool>& visited, std::vector<int>& traversal);

};

/*
          0
        /   \
       1     2
      / \   / \
     3   4 5   6
        / \     \
       7   8     9
*/
//pre: source < n() 
//post: returns a breadth first search traversal starting at vertex source
std::vector<int> Graph::breadthFirstSearch(int source){
    std::vector<bool> visited(n(), false);
    std::vector<int> traversal;
    std::queue<int> q;

    q.push(source);
    traversal.push_back(source);
    visited[source] = true;

    while(!q.empty()) {
        int current = q.front();
        q.pop();
        for(auto neighbor : adjLists[current]){
            if (!visited[neighbor]){
                q.push(neighbor);
                visited[neighbor] = true;
                traversal.push_back(neighbor);                
            }
        }
    }
    return traversal;
}
//traversal should be like this:
/*
source = 0
initialize:
traversal = [0]
queue = [0]
           0, 1, 2, 3, 4, 5, 6, 7, 8, 9
visited = [T, F, F, F, F, F, F, F, F, F]

enter the while loop:
current = 0
queue = []
neighbors of 0 are 1 and 2
queue = [1, 2]
traversal = [0, 1, 2]
           0, 1, 2, 3, 4, 5, 6, 7, 8, 9
visited = [T, T, T, F, F, F, F, F, F, F]
*/


//pre: source < n() 
//post: returns a depth first search traversal starting at vertex source
std::vector<int> Graph::depthFirstSearch(int source){
    std::vector<bool> visited(n(), false);
    std::vector<int> traversal;
    std::stack<int> s;

    s.push(source);
    visited[source] = true;
    traversal.push_back(source);

    while(!s.empty()){
        int current = s.top();
        s.pop();
        if (!visited[current]){
            visited[current] = true;
            traversal.push_back(current);
            for (auto neighbor : adjLists[current]){
                s.push(neighbor);
            }
        }
    }
    return traversal;
}

std::vector<int> Graph::depthFirstSearchRecursive(int source){
    std::vector<bool> visited(n(), false);
    std::vector<int> traversal;
    dfsHelper(source, visited, traversal);
    return traversal;
}

std::vector<int> Graph::dfsHelper(int source, std::vector<bool>& visited, std::vector<int>& traversal){
    visited[source] = true;
    traversal.push_back(source);
    for (auto neighbor : adjLists[source]){
        dfsHelper(neighbor, visited, traversal);
    }
}

//pre: to < n(), from < n() 
//post: returns the vertices on the shortest path from the vertex from to the vertex to
std::vector<int> Graph::shortestPath(int from, int to) {
    std::vector<bool> visited(n(), false);
    std::queue<int> q;
    std::vector<int> previous(n(), -1);

    q.push(from);
    visited[from] = true;

    while(!q.empty()){
        int current = q.front();
        q.pop();
        for (auto neighbor : adjLists[current]){
            if (!visited[neighbor]){
                q.push(neighbor);
                previous[neighbor] = current;
                visited[neighbor] = true;
            }
        }
    }
    std::vector<int> path;
    int current = to;
    while(current != -1){
        path.push_back(current);
        current = previous[current];
    }
    std::reverse(path.rbegin(), path.rend());
    return path;
}

//pre: from < n(), to < n 
//post: returns the length of the shortest path from the vertex from to the vertex to
int Graph::shortestPathLength(int from, int to) {
    std::vector<bool> visited(n(), false);
    std::queue<int> q;
    std::vector<int> distance(n(), -1);

    q.push(from);
    visited[from] = true;
    distance[from] = 0;

    while(!q.empty()){
        int current = q.front();
        q.pop();
        for (auto neighbor : adjLists[current]){
            if (!visited[neighbor]){
                visited[neighbor]=true;
                distance[neighbor] = distance[current]+1;
                q.push(neighbor);
            }
        }
    }
    return distance[to];
}

//pre: source < n() 
//post: returns true if the graph has no cycles and false if it does have one or more cycles
bool Graph::isAcyclic(int source) {
    std::queue<int> q;
    std::vector<bool> visited(n(), false);
    q.push(source);
    visited[source] = true;
    while(!q.empty()){
        int current = q.front();
        q.pop();
        int count = 0;
        for (auto neighbor : adjLists[current]){
            if (!visited[neighbor]){
                visited[neighbor] = true;
                q.push(neighbor);
            }
            else{
                count++;
                if (count >= 2){
                    return false;
                }
            }
        }
    }
    return true;
}

/*
example of a graph with cycles:
    1
   / \
  2---3
      |
      4
      |
      5

source = 1
initialize:
queue = [1]
           1, 2, 3, 4, 5
visited = [T, F, F, F, F]

enter the while loop:
current = 1
queue = []
neighbors of 1 are 2 and 3
queue = [2, 3]
visited = [T, T, T, F, F]

current = 2
queue = [3]
这个时候，1和3都是2的邻居，并且都已经被访问过了，所以count = 2，返回false
*/
