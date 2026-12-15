#include<iostream>
#include<vector>
using namespace std;

class Graph {
public:
    Graph() {}
    void addVertex() {
        adjLists.push_back(vector<int>());
    }
    void addEdge(int u, int v) {
        adjLists[u].push_back(v);
        adjLists[v].push_back(u);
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

    int shortestPathLength(int from, int to) {
        vector<bool> visited(n(), false);
        vector<int> distance(n(), -1);
        queue<int> q;
        visited[from] = true;
        distance[from] = 0;
        q.push(from);
        //BFS
        while(!q.empty()) {
            int current = q.front();
            q.pop();
            if(current == to) {
                return distance[current];//如果当前访问的点是目标点，那么就返回这个点的距离
            }
            for (int neighbor : adjLists[current]) {
                if (!visited[neighbor]) {
                    visited[neighbor] = true;
                    distance[neighbor] = distance[current] + 1;//neighbor的距离是current的距离加1
                    q.push(neighbor);
                }
            }
        }
        return -1;//如果无法到达目标点，返回-1
    }

private:
    vector<vector<int>> adjLists;
};