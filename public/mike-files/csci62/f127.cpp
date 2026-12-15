#include <iostream>
#include <vector>
#include <set>
#include <queue>
#include <stack>


class Graph {
public:
  Graph() {}
  int n() const {
    return adjLists.size();
  }
  int m() const {
    int count = 0;
    for(auto list : adjLists) {
        count += list.size();
    }
    return count / 2;
  }
  void addVertex() {
    adjLists.push_back(std::set<int>{});
  }
  void addEdge(int i, int j) {
    adjLists[i].insert(j);
    adjLists[j].insert(i);
  }

 bool isBipartite() {

    for(int i=0; i<n(); ++i){
      std::vector<int> bipartiteSet(n(), -1);
      bipartiteSet[i] = 0;
      if(!bipartiteHelper(i, bipartiteSet))
        return false;
    }
    return true;
  }
 private://What is the meaning of the values in current's call stack?
  std::vector<std::set<int> > adjLists;
  bool bipartiteHelper(int current, std::vector<int> &bipartiteSet) {

    for(auto neighbor:adjLists[current]){
      if(bipartiteSet[neighbor]==bipartiteSet[current])
        return false;
      if(bipartiteSet[neighbor]==-1){
        if(bipartiteSet[current]==0)
          bipartiteSet[neighbor] = 1;
        else
          bipartiteSet[neighbor] = 0;
        if(!bipartiteHelper(neighbor, bipartiteSet))
          return false;
          }
        }
      return true;
    }
};


int main () {
  if (1) {
    // in class demo
    Graph g;
    g.addVertex();
    g.addVertex();
    g.addVertex();
    g.addVertex();
    g.addVertex();
    g.addEdge(0,1);
    g.addEdge(1,2);
    g.addEdge(2,3);
    g.addEdge(1,3);
    g.addEdge(1,4);
    g.addEdge(4,3);
    g.addEdge(0,4);


    std::cout<<g.isBipartite()<<std::endl;
  } else {
    // in class exercise
    Graph g;
    g.addVertex();
    g.addVertex();
    g.addVertex();
    g.addVertex();
    g.addVertex();
    g.addVertex();
    g.addEdge(0,1);
    g.addEdge(1,2);
    g.addEdge(2,3);
    g.addEdge(2,5);
    g.addEdge(3,5);
    g.addEdge(4,3);
    g.addEdge(0,4);

    std::cout<<g.isBipartite()<<std::endl;
  }
}

/*
    // HERE
    std::cout << "current: " << current << std::endl;
    std::cout << "visited: ";
    for (int i = 0; i < n(); i ++) {
      std::cout << i << (visited[i] ? "T" : "F") << " ";
    }
    std::cout << std::endl;
    */