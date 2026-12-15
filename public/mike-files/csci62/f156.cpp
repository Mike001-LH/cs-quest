#include<iostream>
#include<set>
#include<string>
#include<vector>
#include<fstream>
#include<sstream>
#include<cassert>

class Graph {
public:
    Graph() {}
    //vertices
    int n() const {
        return adjLists.size();
    }
    //edges
    int m() const {
        int count = 0;
        for(auto list : adjLists) {
            count += list.size();
        }
        return count / 2;
    }
    void addVertex() {
        adjLists.push_back(std::set<int>{});//adjLists是一个存储set的vector，每个set表示一个点的邻居，这里添加一个新的点，邻居暂时是空的
    }
    void addEdge(int i, int j) {
        adjLists[i].insert(j);
        adjLists[j].insert(i);
    }
    void deleteEdge(int i, int j) {
        adjLists[i].erase(j); 
        adjLists[j].erase(i); 
    }
    std::vector<int> shortestPath(int from, int to) {
        assert(from<n());//检查from是否小于 number of vertices的数量
        //BFS，这里需要写三个数据结构，一个queue存储被访问但是还没有展开的点，一个vector<bool>记录哪些点被访问过了，一个vector<int>记录每个点的preivous，也就是上一个点，previous[neighbor] = current;
        std::queue<int> q;
        std::vector<bool> visited(n(), false);//visited是vector的名字，n()是vector的大小，false是vector中每个元素的初始值，这里表示所有点都没有被访问过
        std::vector<int> previous(n(), -1);
        //初始化，将from加入队列，标记为visited
        q.push(from);
        visited[from] = true;
        while (!q.empty()) {
            int current = q.front();
            q.pop();
            //接下来要检查current的所有neighbor
            for (int neighbor : adjLists[current]) {
                //如果邻居没被访问过
                if (!visited[neighbor]) {
                    q.push(neighbor);//把邻居加入队列，作为后续要访问的点
                    visited[neighbor] = true;//标记邻居为visited
                    previous[neighbor] = current;//把current设为这个邻居的previous，用来之后trace back路径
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
    void BFS(int source);
    void DFS(int source);
    void DFSstack(int source);
    void DFSHelper(int source, std::vector<bool>& visited);//DFS的helper function，递归调用DFSHelper的作用是从source出发，访问source的所有邻居，如果邻居没有被访问过，就继续从邻居出发，访问邻居的所有邻居，以此类推，直到所有点都被访问过了
    bool isAcyclic(int source) {//isAcyclic的意思是图中有没有cycle，cycle的意思是从一个点出发，沿着边可以回到这个点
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
                }
                else {
                    count++;
                    if (count >= 2) {
                        return false;
                    }
                }
            }
        }
        return true;
    }
private:
    std::vector<std::set<int> > adjLists;
};

void Graph::BFS(int source) {
    std::queue<int> q;
    std::vector<bool> visited(n(), 0);//这里的0是false的意思，表示所有点都没有被访问过//O(n)点

    visited[source] = true;
    q.push(source);
    
    while (!q.empty()) {
        int current = q.front();//O(n)点
        q.pop();
        for (auto neighbor : adjLists[current]) {//O(m)边
            if (!visited[neighbor]) {
                visited[neighbor] = true;
                q.push(neighbor);
            }
        }
    }
}

/*
DFS的思路是从source出发，一条路往下走，直到不能再往下走了，然后回退到上一个点，再从上一个点出发，继续往下走，直到所有点都被访问过了。
实现DFS有两种方法，一种是递归，另一种是用stack。这里我们用递归的方法来实现DFS。
DFS的时间复杂度是O(n+m)，因为每个点和每条边都会被访问一次。DFS的空间复杂度是O(n)，因为递归调用的栈的深度最多是n。
*/
// pre: none
// post: performs a depth first search starting at vertex source
void Graph::DFS(int source) {
    assert(source < n());
    std::vector<bool> visited(n(), 0);
    DFSHelper(source, visited);
}

void Graph::DFSHelper(int source, std::vector<bool>& visited) {
    visited[source] = true;//标记当前节点被访问过了
    for (auto neighbor : adjLists[source]) {
        if (!visited[neighbor]) {//如果邻居没有被访问过，就继续从邻居出发，访问邻居的所有邻居，以此类推，直到所有点都被访问过了
            DFSHelper(neighbor, visited);
        }
    }
}

//这回是stack的方法：
void Graph::DFSstack(int source) {
    assert(source < n());

    std::vector<bool> visited(n(), 0);
    std::stack<int> s;//存储被访问但是还没有展开的点
    s.push(source);//初始化，把source加入stack，作为第一个要访问的点

    while (!s.empty()) {
        int current = s.top();//弹出stack的第一个元素，作为当前访问的点
        s.pop();
        if (!visited[current]) {//如果当前访问的点没有被访问过，就标记为visited，并且把当前访问的点的邻居加入stack，作为后续要访问的点
            visited[current] = true;//标记当前访问的点被访问过了
            for (auto neighbor : adjLists[current]) {//遍历当前访问的点的邻居，如果邻居没有被访问过，就把邻居加入stack，作为后续要访问的点
                if (!visited[neighbor]) {
                    s.push(neighbor);
                }
            }
        }
    }
}
//例：
/************
0--1--2
|    /|
4---3 5
stack变化与对应行为如下：
初始化：
stack: 0
访问0，stack: 1, 4
访问4，stack: 1, 3
访问3，stack: 1, 2
访问2，stack: 1, 5
访问5，stack: 1
访问1，stack:
DFS结束
************/