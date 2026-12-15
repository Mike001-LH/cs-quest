/*
3. (10 points). Given the directed graph class below, add a method

vector<int> findCycle(int source)

that returns a vector containing the vertices in a cycle, 
if there is a cycle in the directed graph that is reachable from vertex source; 
and returns an empty vector if there isn’t. 
You are not required to detect cycles that are not reachable from source.

Hint: You should use recursive depth first search as a starting place; and I suggest using a helper function.
*/

#include <vector>
#include <set>
using namespace std;

class DirectedGraph {
public:
    DirectedGraph(){}

    void addVertex() {
        edges.push_back(set<int>());
    }

    void addEdge(int id1, int id2) {
        edges[id1].insert(id2);
    }

    //添加的方法：findCycle
    vector<int> findCycle(int source) {
        vector<bool> visited(edges.size(), false);
        vector<bool> onPath(edges.size(), false);// 用于标记当前路径上的节点正在当前 DFS 路径上。
        vector<int> path;// 用于记录当前 DFS 路径上的节点。
        vector<int> cycle;// 用于存储找到的循环路径。
        findCycleHelper(source, visited, onPath, path, cycle);//先假设有这个一个辅助函数，来进行递归的 DFS 搜索。
        return cycle;
    }

private:
    vector<set<int> > edges; // out-neighbors for each vertex

    //添加的辅助函数：findCycleHelper
    bool findCycleHelper(int current, vector<bool>& visited, vector<bool>& onPath, vector<int>& path, vector<int>& cycle) {
        // ── 进入节点：做三件事 ──────────────────────────────
        visited[current] = true;      // 标记为"曾经访问过"（之后不会再被重新访问）
        onPath[current] = true;       // 标记为"当前在 DFS 路径上"
        path.push_back(current);      // 把自己压入路径，例如 path 变成 [0,1,2,3]
        // ────────────────────────────────────────────────────

        // 遍历当前节点的所有邻居。
        for (int neighbor : edges[current]) {
            //邻居未访问过 → 继续递归 DFS
            if (!visited[neighbor]) {
                if (findCycleHelper(neighbor, visited, onPath, path, cycle)) {
                    return true; // 如果在递归调用中找到了循环，直接返回 true。
                }
            }
            // 邻居访问过，且还在当前路径上 → 找到环！
            else if (onPath[neighbor]){
                // ── 情况B：邻居访问过，且此刻还在路径上 → 发现环！──
                //
                // 例：path = [0, 1, 2, 3]，neighbor = 1
                //     说明存在 3→1 这条边，形成环 1→2→3→1
                //
                //     path:  [0,  1,  2,  3]
                //                  ↑
                //             从这里开始复制
                bool startCopy = false;// 用于标记是否已经开始复制循环路径。

                // neighbor 就是环的起点
                // path 里从 neighbor 开始到末尾就是完整的环
                for (int v : path) {
                    if (v == neighbor) {
                        startCopy = true; // 找到环的起点，打开开关
                    }
                    if (startCopy) {
                        cycle.push_back(v); // 把环起点到末尾的节点都复制进 cycle
                    }
                }
                // 现在 cycle 就是 [1, 2, 3]，表示找到的环。

                // ── 离开节点（回溯）：做两件事 ──────────────────────
                onPath[current] = false; // 在返回之前，标记当前节点不再路径上。
                return true; // 找到循环，返回 true。
            }
        }
        onPath[current] = false; // 在返回之前，标记当前节点不再路径上。
        path.pop_back(); // 从当前路径中移除当前节点。
        return false; // 没有找到循环，返回 false。
    }
};

/*
example:
0 ──→ 1 ──→ 2 ──→ 3
      ↑           │
      └───────────┘

初始状态
visited = [F, F, F, F]
onPath  = [F, F, F, F]
path    = []
cycle   = []

访问 0：
visited = [T, F, F, F]
onPath  = [T, F, F, F]
path    = [0]
cycle   = []
遍历 0 的邻居：{1}
->visited[1]=F, 继续访问 1：

访问 1：
visited = [T, T, F, F]
onPath  = [T, T, F, F]
path    = [0, 1]
cycle   = []
遍历 1 的邻居：{2}
->visited[2]=F, 继续访问 2：

访问 2：
visited = [T, T, T, F]
onPath  = [T, T, T, F]
path    = [0, 1, 2]
cycle   = []
遍历 2 的邻居：{3}
->visited[3]=F, 继续访问 3：

访问 3：
visited = [T, T, T, T]
onPath  = [T, T, T, T]
path    = [0, 1, 2, 3]
cycle   = []
遍历 3 的邻居：{1}
->visited[1]=T, onPath[1]=T, 发现环！neighbor=1

第五步：提取环
neighbor = 1，从 path 里找到 1，开始复制：

path = [0,  1,  2,  3]
        │   │
        │   └── startCopy = true，从这里开始复制
        │
        └── startCopy = false，跳过
v=0：startCopy=false → 跳过
v=1：v==neighbor=1 → startCopy=true → cycle.push_back(1)
v=2：startCopy=true → cycle.push_back(2)
v=3：startCopy=true → cycle.push_back(3)

cycle = [1, 2, 3]  ✓

onPath[3] = false
return true
*/