/*
A bipartite graph is a graph where the vertices can be divided into two sets, 
where all edges connect a vertex in one set to a vertex in the other set. 
That is to say, there is no edge between two vertices in the same set. 
Using depth first search as a starting point, 
write a program that will return true if a graph is bipartite and false if it is not. 
You may write this as a method of the undirected Graph class we discussed in class. 
As a next step, 
change your program to instead return a vector that is empty if the graph is not bipartite, 
and if the graph is bipartite, a vector holding two other vectors, 
each containing all of the vertices of one of the two sets of vertices.
*/

#include <vector>
#include <set>
#include <queue>
#include <algorithm>
#include <cassert>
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
        return adjLists.size();//返回图中顶点的数量
    }
    int m() {
        int count = 0;
        for(auto list : adjLists) {
            count += list.size();
        }
        return count / 2;//返回图中边的数量，因为每条边在两个顶点的邻居列表中都出现了，所以要除以2
    }

    //bipartite graph的定义：图中的顶点可以被分成两个集合，使得图中的每条边都连接一个集合中的顶点和另一个集合中的顶点。也就是说，图中没有连接同一集合中两个顶点的边。
    //可以理解为左边的点只能和右边的点相连，右边的点只能和左边的点相连，不能有左边的点和左边的点相连，也不能有右边的点和右边的点相连。
    //因此，可以用染色法，一个集合一种颜色，另一个集合另一种颜色，如果在染色过程中发现有两个相邻的顶点被染成了同一种颜色，那么这个图就不是二分图。
    bool dfs_color(int vertex, vector<int>& colors, int color) {
        colors[vertex] = color;
        for (int neighbor : adjLists[vertex]) {//遍历当前顶点的所有邻居
            if (colors[neighbor] == -1) {
                //如果邻居没有被染色，那么递归染色邻居，颜色取反（0变1，1变0）
                if (!dfs_color(neighbor, colors, 1 - color)) {//1-color是为了让邻居染成与当前顶点不同的颜色，如果递归染色邻居失败了，说明图不是二分图，返回false
                    return false;
                }
            }
            else if (colors[neighbor] == color) {
                //邻居与自己同色，图不是二分图
                return false;
            }
        }
        return true;
    }

    bool IsBipartite() {
        vector<int> colors(n(), -1);
        for (int i = 0; i < n(); i++) {
            if (colors[i] == -1) {//如果这个顶点没有被染色，那么从这个顶点开始染色
                if (!dfs_color(i, colors, 0)) {//如果染色失败了，说明图不是二分图，返回false
                    return false;
                }
            }
        }
        return true;
    }
    vector<vector<int>> BipartiteSets() {
        vector<int> colors(n(), -1);//初始化所有顶点的颜色为-1，表示未染色
        for (int i = 0; i < n(); i++) {
            if (colors[i] == -1) {
                if (!dfs_color(i, colors, 0)) {
                    return vector<vector<int>>();//如果染色失败了，说明图不是二分图，返回一个空的vector
                }
            }
        }
        //是二分图，按照颜色分成两组
        vector<vector<int>> sets(2);//sets[0]存放颜色为0的顶点，sets[1]存放颜色为1的顶点
        for (int i = 0; i < n(); i++) {
            sets[colors[i]].push_back(i);
        }
        return sets;
    }
};

/*
比方说：图是这样的
    0
   / \
  1   2
   \ /
    3
那么代码会这么执行：
BipartiteSets() 开始
colors = [-1, -1, -1, -1]

i=0，colors[0]==-1，调用 dfs_color(0, colors, 0)
colors[0] = 0
colors = [0, -1, -1, -1]
遍历 0 的邻居：1, 2

邻居1没涂色，调用 dfs_color(1, colors, 1)
colors[1] = 1
colors = [0, 1, -1, -1]
遍历 1 的邻居：0, 3
邻居0已经涂色了，颜色是0，不同于当前颜色1，继续
邻居3没涂色，调用 dfs_color(3, colors, 0)
colors[3] = 0
colors = [0, 1, -1, 0]
遍历 3 的邻居：1, 2
邻居1已经涂色了，颜色是1，不同于当前颜色0，继续
邻居2没涂色，调用 dfs_color(2, colors, 1)
colors[2] = 1
colors = [0, 1, 1, 0]
遍历 2 的邻居：0, 3
邻居0已经涂色了，颜色是0，不同于当前颜色1，继续
邻居3已经涂色了，颜色是0，不同于当前颜色1，继续
dfs_color(2, colors, 1) 返回 true
dfs_color(3, colors, 0) 返回 true
dfs_color(1, colors, 1) 返回 true
i=1，colors[1]!=-1，跳过
i=2，colors[2]!=-1，跳过
i=3，colors[3]!=-1，跳过
BipartiteSets() 继续执行，构建 sets
sets[0] = [0, 3]
sets[1] = [1, 2]
返回 sets = [[0, 3], [1, 2]]
*/