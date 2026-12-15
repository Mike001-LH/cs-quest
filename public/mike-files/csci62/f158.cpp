#include <vector>
#include <set>
#include <cassert>
#include <queue>

using namespace std;

class Graph {
public:
    Graph() {}
    void addVertex() {
        adjLists.push_back(std::set<int>());
    }
    void addEdge(int i, int j) {
        assert(i<n() &&j<n());//precondition: i和j必须是图中存在的顶点
        adjLists[i].insert(j);
        adjLists[j].insert(i);
    }
    bool areAdjacent(int i, int j) {
        assert(i<n() &&j<n());//precondition
        return adjLists[i].find(j) != adjLists[i].end();//由于是iterator，所以需要和end()比较
    }
    int n() {//返回图中顶点的数量
        return adjLists.size();
    }
    int m() {//返回图中边的数量
        int edges = 0;
        for (auto v : adjLists) {
            edges += v.size();
        }
        return edges / 2;
    }
    std::vector<int> breathFirstSearch(int source) {
        assert(source < n());//precondition: source必须是图中存在的顶点
        std::queue<int> q;//Items that have been visited but not yet expanded
        std::vector<bool> visited(n(), false);//从0到n-1的顶点是否被访问过，初始全都是false
        std::vector<int> traversal;//目前为止已经访问过的顶点，包括目前访问的顶点和之前访问过的顶点
        q.push(source);//把起始顶点source加入队列，从起始顶点开始访问
        traversal.push_back(source);//把起始顶点source加入访问记录
        visited[source] = true;//标记起始顶点source已经被访问过了
        while (!q.empty()) {
            int current = q.front();
            q.pop();
            for (int neighbor : adjLists[current]) {
                if (!visited[neighbor]) {
                    q.push(neighbor);
                    traversal.push_back(neighbor);
                    visited[neighbor] = true;//标记邻居顶点已经被访问过了
                }
            }
        }
        return traversal;
    }

    /*
    q存放已经发现，但是还没有展开邻居的点
    visited用来标记所有点是否被访问过了，初始全是false
    traversal用来记录访问过的点的顺序
            0
          /   \
         1     4
         |     |
         2-----3
          \   /
            5
    初始化：
    q: 0
    traversal: 0
    visited: tfffff

    处理0，遍历0的邻居1和4：
    current: 0              这个时候q里面的0被pop掉了，所以current是0
    q: 1,4                  这个时候while循环中1和4被加入了q，所以q里面是[1, 4]
    traversal: 0,1,4        这个时候1和4被加入了traversal，所以traversal里面是0,1,4
    visited: ttfftf

    处理1，遍历1的邻居0和2：
    current: 1.             这个时候q里面的1被pop掉了，所以current是1，此时q里面是[4]
    q: 4,2                  2和0是1的邻居，但是0已经被访问过了，所以只有2被加入了q，所以q里面是[4, 2]
    traversal: 0,1,4,2
    visited: ttfttf
    */
private:
    std::vector<std::set<int>> adjLists;//vector和set的结合，vector存储每个顶点的邻接表，set存储每个顶点的邻接点
};

