//graph lab: shortest path
//实现 shortest path in Network using breadth first search (BFS)
/*
输入：两个名字
输出：路径（name → name → name）

你要做：
getId()
BFS
previous
输出路径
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

    int n() const {
        return adjLists.size();
    }

    int m() const {
        int count = 0;
        for (auto list : adjLists) {//将adjLists中的每个set都遍历一遍，统计所有set中元素的数量，除以2就是边的数量，因为每条边会被两个点记录一次
            count += list.size();
        }
        return count / 2;
    }

    void addVertex() {
        adjLists.push_back(std::set<int>{});//在adjLists中添加一个新的set，表示一个新的点，这个点的邻居暂时是空的
    }

    void addEdge(int i, int j) {
        adjLists[i].insert(j);//在点i的邻居中添加点j
        adjLists[j].insert(i);//在点j的邻居中添加点i
    }

    void deleteEdge(int i, int j) {
        adjLists[i].erase(j); //在点i的邻居中删除点j
        adjLists[j].erase(i); //在点j的邻居中删除点i
    }

    std::vector<int> shortestPath(int from, int to) {
        assert(from < n());
        std::queue<int> q;//Items that have been visited but not expanded
        std::vector<bool> visited(n(), false);
        std::vector<int> previous(n(), -1);//-1 的意思是没有previous，例如from的previous就是-1，因为from是起点，没有previous，其他点的previous如果是-1，说明这个点没有被访问过
        //初始化，将from加入队列，标记为visited
        q.push(from);
        visited[from] = true;
        while (!q.empty()) {
            int current = q.front();
            q.pop();
            if (current == to) {
                break; // Found the target
            }
            for (int neighbor : adjLists[current]) {//遍历current的邻居，如果邻居没有被访问过，就把邻居加入队列，标记为visited，并且把current设为这个邻居的previous
                if (!visited[neighbor]) {
                    q.push(neighbor);
                    visited[neighbor] = true;
                    previous[neighbor] = current;//当前点的邻居没有被访问过，所以把当前点设为这个邻居的previous
                }
            }
        }
        std::vector<int> path;//这个是最后要返回的路径，用vector的形式来展现，例如这里是4, 3, 2
        int current = to;//从to开始往回trace，直到current等于-1，也就是from的previous
        while(current!=-1){//Get the path (it'll be backwards at first)
        path.push_back(current);//trace back 
        current = previous[current];
        //例如：cur:2 prev[2] = 3, cur:3 prev[3] = 4, cur:4 prev[4] = -1
        //所以path是2, 3, 4, current是-1，跳出循环。然而path是反过来的，所以要reverse一下，变成4, 3, 2，下面写了reverse的代码
        }
        std::reverse(path.rbegin(), path.rend());//ex: 2, 3, 4 -> 4, 3, 2
        return path;
    }
private:
    std::vector<std::set<int> > adjLists;
    /// adjLists是一个vector，每个元素是一个set，set里面存储的是这个点的邻居的编号，例如adjLists[0]是一个set，里面存储的是点0的邻居的编号，例如1, 4，那么adjLists[0]就是{1, 4}，表示点0和点1，点0和点4有边相连
};