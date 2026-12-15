#include <iostream>
#include <vector>
#include <set>
#include <queue>
#include <algorithm>

using namespace std;

class Graph {
public:
  // pre: none
  // post: an empty Graph has been created
  Graph() {}

  // pre: none
  // post: returns the number of vertices in this Graph
  int n() const {
    return adjLists_.size();
  }

  // pre: none
  // post: returns the number of edges in this Graph
  int m() const {
    int count = 0;
    for(auto list : adjLists_) {
        count += list.size();
    }
    return count / 2;
  }

  // pre: none
  // post: a new vertex with label n() has been added to this Graph
  void addVertex() {
    adjLists_.push_back(std::set<int>{});
  }

  // pre: i < n() && j < n()
  // post: edge {i, j} has been added to this Graph
  //       if it is not an edge already
  void addEdge(int i, int j) {
    adjLists_[i].insert(j);
    adjLists_[j].insert(i);
  }

  // pre: i < n() && j < n()
  // post: edge {i, j} is not in this Graph
  void deleteEdge(int i, int j) {
    adjLists_[i].erase(j); 
    adjLists_[j].erase(i); 
  }

 //离心率 (eccentricity)：从某个 vertex 出发，到最远那个 vertex 的最短路径长度。
 int eccentricity(int from) {
    queue<int> q;
    vector<bool> visited (adjLists_.size(), 0);
    //what additional information to track
    vector<int> previous(adjLists_.size(), -1);//存储每个点的前一个点
    visited[from] = true;
    q.push(from);

    while (q.size() > 0) {//用BFS访问图，
      int current = q.front();
      q.pop();
      for (auto neighbor : adjLists_[current]) {
        if (!visited[neighbor]) {//没访问过这个邻居
          visited[neighbor] = true;
          q.push(neighbor);
          previous[neighbor] = current;
        }
      }
      cout << "current: " << current << endl;
    }
    //Up to here this code is the same as shortest path.
    vector< vector <int> > paths(adjLists_.size());//The rest is modified from shortest path//创建一个二维vector，存储from -> vertex的路径
    int to = 0;//to是我们要到达的vertex的编号，从0开始遍历所有vertex，找到from到每个vertex的路径，存储在paths里面
    int eccentricity = 0;//最短路径长度，初始为0
    while(to<adjLists_.size()){
      if(to!=from){//如果to和from不是同一个vertex，我们才需要找from到to的路径
        int current = to;
        while(current!=-1){
          paths[to].push_back(current);//将当前vertex加入from到to的路径(paths)中
          current = previous[current];//current往前trace，current的上一个vertex，直到current等于-1，也就是from的previous，说明已经trace到from了
        }
        if(paths[to].size()==0) return -1;//如果from到to没有路径，说明不可达，离心率是-1
        if(paths[to].size()>eccentricity) {//如果from到to的路径长度比目前的离心率还大，说明to是目前为止最远的vertex，所以更新离心率
          eccentricity = paths[to].size();
        }
      }
      to++;
    }
    return eccentricity;
  }

 private:
  // assumption: vertices are numbered 0, 1, ..., n-1
  vector<set<int> > adjLists_;
};

int main () {
  if (0) {
    // in class demo
    Graph G;
    G.addVertex();
    G.addVertex();
    G.addVertex();
    G.addVertex();
    G.addVertex();
    G.addEdge(0,1);
    G.addEdge(0,4);
    G.addEdge(1,2);
    G.addEdge(1,3);
    G.addEdge(1,4);
    G.addEdge(2,3);
    G.addEdge(3,4);
    cout<<G.eccentricity(0);
  } else {
    // in class exercise
    Graph G;
    G.addVertex();
    G.addVertex();
    G.addVertex();
    G.addVertex();
    G.addVertex();
    G.addVertex();
    G.addEdge(0,1);
    G.addEdge(1,2);
    G.addEdge(2,3);
    G.addEdge(2,5);
    G.addEdge(3,5);
    G.addEdge(4,3);
    G.addEdge(0,4);

    cout<<G.eccentricity(0);
  }
}

/*
示例图：
边： 0-1, 1-2, 2-3, 2-5, 3-5, 3-4, 0-4
因此图为
        1--------2
      /        / |
    /         5  |
   0           \ |
    \           \|
     4-----------3
初始：
q = [0]
visited = [T, F, F, F, F, F]
previous = [-1, -1, -1, -1, -1, -1]

第 1 轮：current = 0，0的邻居是1和4
q = [1, 4]
visited = [T, T, F, F, T, F]
previous = [-1, 0, -1, -1, 0, -1]

第 2 轮：current = 1，1的邻居是0, 2
q = [4, 2]
visited = [T, T, T, F, T, F]
previous = [-1, 0, 1, -1, 0, -1]

第 3 轮：current = 4，4的邻居是0, 3
q = [2, 3]
visited = [T, T, T, T, T, F]
previous = [-1, 0, 1, 4, 0, -1]

第 4 轮：current = 2，2的邻居是1, 3, 5
q = [3, 5]
visited = [T, T, T, T, T, T]
previous = [-1, 0, 1, 4, 0, 2]

第 5 轮：current = 3，3的邻居是1, 2, 4, 5
q = [5]
visited = [T, T, T, T, T, T]
previous = [-1, 0, 1, 4, 0, 2]

第 6 轮：current = 5，5的邻居是2, 3
q = []
visited = [T, T, T, T, T, T]
previous = [-1, 0, 1, 4, 0, 2]


后半段算 paths：
to = 0, from和to是同一个vertex，所以不需要算路径

to = 1
1 -> 0
paths[1] = [1, 0]
size = 2

to = 2
2 -> 1 -> 0
paths[2] = [2, 1, 0]
size = 3

to = 3
3 -> 4 -> 0
paths[3] = [3, 4, 0]
size = 3

to = 4
4 -> 0
paths[4] = [4, 0]
size = 2

to = 5
5 -> 2 -> 1 -> 0
paths[5] = [5, 2, 1, 0]
size = 4
因此离心率eccentricity(0) = size of paths[5] = 4
*/