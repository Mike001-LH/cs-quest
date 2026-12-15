/*
5. (5 points) Consider the code below. 
Assume that breadthFirstSearchVariant is a public method of the Graph class from problem 4, 
and findPath (on the next page) is a private method of Graph. 
breadthFirstSearchVariant uses a modified version of the Breadth First Search algorithm to do something.

a. What is the meaning of the vector returned by breadthFirstSearchVariant? 
Explain this in terms of the graph, not in terms of the variables in the code. 
That is, your answer shouldn’t refer to visited, previous, etc.

b. Consider the graph from problem 3. What would this method return for that graph?

c. Under what circumstances will this method return an empty vector? (skip if you explained this in part a)
*/
#include <vector>
#include <set>
#include <queue>
#include <algorithm>
#include <cassert>

class Graph {
public:
    // pre: none
    // post: an empty Graph has been created
    Graph() {}
    
    // pre: none
    // post: returns the number of vertices in this Graph，vertices意思是图中的点
    int n() const {
        return adjLists.size();
    }
    
    // pre: none
    // post: returns the number of edges in this Graph，edges意思是图中的线
    int m() const {
        int count = 0;
        for(auto list : adjLists) {
            count += list.size();
        }
        return count / 2;
    }
    
    // pre: none
    // post: a new vertex with label n() has been added to this Graph
    void addVertex() {
        adjLists.push_back(std::set<int>{});
    }
    
    // pre: i < n() && j < n()
    // post: edge {i, j} has been added to this Graph
    //       if it is not an edge already
    void addEdge(int i, int j) {
        adjLists[i].insert(j);
        adjLists[j].insert(i);
    }





    std::vector<int> breadthFirstSearchVariant(int source) {
        assert(source<n());
        std::queue<int> q;
        std::vector<int> previous(n(), -1);// 所有节点的"前驱"初始化为-1（未访问）
        q.push(source);
        previous[source] = -2;// source特殊标记：-2 = "起点，没有前驱"
        bool found = false;
        int v1, v2, current;

        while(!q.empty() && !found){//当队列不空，并且还没有找到这样的点的时候，继续BFS
            current = q.front();
            q.pop();
            int count = 0;// 记录current有几个"已访问过的邻居"

            for(auto neighbor:adjLists[current]){
                if(previous[neighbor]==-1){
                    // 邻居没被访问过 → 正常BFS，加入队列
                    q.push(neighbor);
                    previous[neighbor] = current;
                }
                //当一个已访问的邻居被再次遇到，说明存在环。count 计数是因为需要找到同一个节点 current 有2个已访问邻居，这才能构成一个完整的环路径。
                else{
                    // 邻居已被访问过 → 说明存在环！
                    count++;
                    if(count>=2){
                        found = true;
                        v2 = neighbor;//环的第二个“交汇点”
                    }
                    else{
                        v1 = neighbor;//环的第一个“交汇点”
                    }
                }
            }
        }

        // 如果跑完整个BFS都没找到环 → 图是无环的（树），返回空vector
        if(!found)
            return std::vector<int>();

        //如果找到了环，current是环的一个交汇点，v1和v2是current的两个已访问邻居，这三个点构成了一个环。
        if(v1==previous[current]){
            v1 = v2;
        }

        // 调用findPath重建这个环的路径
        std::vector<int> path = findPath(current, v1, previous);
        return path;
    }

    //findPath 做了什么
    //source → ... → current   （正向路径，反转后得到）
    //v1 → ... → source        （v1回溯到source的路径）
    std::vector<int> findPath(int current, int v1, std::vector<int> previous) {
        std::vector<int> path;//这个是最后要返回的路径，用vector的形式来展现，例如这里是4, 3, 2
        int temp = current;

        while(temp!=-2){//从current开始往回trace，直到temp等于-2，也就是source的previous
            path.push_back(temp);
            temp = previous[temp];
        }
        //作用：从 current 沿 previous[] 一路追溯回 source

        std::reverse(path.rbegin(), path.rend());//反转一下，变成source到current的路径，例如这里是2, 3, 4

        int prev = v1;//从v1开始往回trace，直到prev等于-2，也就是source的previous
        while(prev!=-2){
            path.push_back(prev);
            prev = previous[prev];
        }
        // 作用：从 v1 沿 previous[] 一路追溯回 source
        // 直接拼在 path 后面，得到：[source, ..., current, v1, ..., source]

        return path;
    }






private:
    std::vector<std::set<int> > adjLists;
};


/*
a:
The method returns a cycle in the graph that is reachable from the source vertex.
The cycle is represented as a sequence of vertices that starts and ends at the same vertex.
*/
/*
b:
      0
     / \
    1---3
     \ / \
      2---4

    传入source = 0，BFS过程：
    start: q: [0]        i   | 0 | 1 | 2 | 3 | 4 |
                 previous[i] | -2| -1| -1| -1| -1|
      
    处理0: q: [1, 3]        i   | 0 | 1 | 2 | 3 | 4 |
                   previous[i] | -2| 0 | -1| 0 | -1|
      
    处理1: q: [3, 2]        i   | 0 | 1 | 2 | 3 | 4 |
                   previous[i] | -2| 0 | 1 | 0 | -1|
    此时遍历neighbor
    neighbor = 0    已访问过了，count=1，v1=0
    neighbor = 2    没有访问过，加入队列，previous[2] = 1
    neighbor = 3    已访问过了，count=2，v2=3，found=true，停止BFS

    此时current=1，v1=0，v2=3，previous=[-2, 0, 1, 0, -1]，previous[1]=0
    在进入 findPath 之前，代码会执行：
    if(v1==previous[current]){ // v1=0, previous[1]=0，条件成立
        v1 = v2; // v1被替换成v2，也就是3
    }
    然后调用：
    findPath(1, 3, previous) //previous=[-2, 0, 1, 0, -1]
        在 findPath 里，重建路径的过程如下：
        从 current=1 往回追溯到 source=0，得到路径 1, 0，反转后是 0, 1
        从 v1=3 往回追溯到 source=0，得到路径 3, 0，直接拼在后面，得到最终路径：0, 1, 3, 0
        这个就是图中的一个cycle。


so this method will return the cycle formed by current=1, v1=0, v2=3, which is 0, 1, 3, 0
*/

/*
c:
The method returns an empty vector when there is path in the graph from the source vertex to the target vertex.
因为对应的代码是：
if(!found)
    return std::vector<int>();
也就是说，如果BFS跑完整个图都没有找到一个cycle，那么found就一直是false，最后就会返回一个空vector。
换句话说，这个方法返回空vector的情况是：图中没有cycle，也就是图是无环的（树）。
*/