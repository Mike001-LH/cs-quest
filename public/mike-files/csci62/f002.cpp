/*
A bipartite graph is a graph where the vertices can be divided into two sets, 
where all edges connect a vertex in one set to a vertex in the other set. 
That is to say, there is no edge between two vertices in the same set. 
Using depth first search as a starting point, 
write a program that will return true if a graph is bipartite and false if it is not. 
You should write this as a method of the undirected Graph class we discussed in class, 
with the field vector<set<int>> adjLists.

As a next step, change your program to instead return a vector that is empty if the graph is not bipartite, 
and if the graph is bipartite, a vector holding two other vectors, each containing all of the vertices of one 
of the two sets of vertices.
*/
#include <iostream>
#include <set>
#include <vector>
using namespace std;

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
    vector<int> color(n(), -1);
    color[0] = 0;
    DFSHelper(0, color);
  }

  bool DFSHelper(int current, vector<int> &color){
    for (neighbor : adjLists[current]){
        if (color[neighbor] == -1){
            color[neighbor] = 1 - color[current];
            if (!DFSHelper(neighbor, color)){
                return false;
            }
        }
        else if (color[neighbor] = color[current]){
            return false;
        }
    }
    return true;
  }

 private:
  std::vector<std::set<int> > adjLists;
};

