#include<iostream>
#include<vector>
#include<set>
#include<string>
#include<queue>
#include<algorithm>
#include<cassert>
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
        for(auto list : adjLists) {
            count += list.size();
        }
        return count / 2;
    }
    void addVertex() {
        adjLists.push_back(set<int>());
    }
    void addEdge(int u, int v) {
        adjLists[u].insert(v);
        adjLists[v].insert(u);
    }
    int countComponents(int n) {//n是顶点数量，isConnected是邻接矩阵
        vector<bool> visited(n, false);
        int count = 0;
        //思路：用BFS遍历这个图，每次发现一个没访问过的点，count++，然后从这个点开始BFS,把这个点所在的连通分量所有点标记为访问过了。最后返回count。
        //说简单点，就是一个for循环里面套一个有条件的bfs
        for (int i = 0; i < n; i++) {
            if (!visited[i]) {
                count++;
                queue<int> q;
                q.push(i);
                visited[i] = true;

                while (!q.empty()) {
                    int current = q.front();
                    q.pop();
                    for (int neighbor : adjLists[current]) {
                        if (!visited[neighbor]) {
                            visited[neighbor] = true;//把这个邻居标记为访问过了
                            q.push(neighbor);
                        }
                    }
                }
            }
        }
        return count;
    }
};