/*
3. (10 points). Given the directed graph class below, 
add a method vector<int> findCycle(int source) that returns a vector containing the vertices 
in a cycle, if there is a cycle in the directed graph that is reachable from vertex source; 
and returns an empty vector if there isn’t. You are not required to detect cycles that are 
not reachable from source. Hint: You should use recursive depth first search as a starting 
place; and I suggest using a helper function.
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

private:
    vector<set<int>> edges;
    // out-neighbors for each vertex

public:

    vector<int> findCycle(int source) {
        std::vector<int> visited(edges.size(), 0);
        std::vector<int> previous(edges.size(), -1);

        visited[source] = 1;

        int loopVertex =
            cycleHelper(source, visited, previous);//返回的loopVertex是一个在路径上被访问过的邻居，说明找到了一个环。

        if(loopVertex == -1)
            return vector<int>();

        vector<int> path; // here down is new

        path.push_back(loopVertex);

        int current = previous[loopVertex];

        while(current != loopVertex) {//不断回溯 previous 数组，直到回到 loopVertex，来构建完整的环路径。
            path.push_back(current);
            current = previous[current];
        }

        path.push_back(loopVertex); // Optional

        std::reverse(path.rbegin(), path.rend());// 反转路径，使其从环的起点开始。

        return path;
    }


    // returns the vertex where the loop is detected instead of bool
    int cycleHelper(int current,
                    std::vector<int> &visited,
                    vector<int> &previous) {

        // Passing in previous instead of traversal

        for(auto neighbor : edges[current]) {

            if(visited[neighbor] == 1) {
                // the neighbor is on the path to current,
                // so there's a cycle

                previous[neighbor] = current;
                // new: overwrites old previous

                return neighbor;
                // instead of false
            }

            else if(visited[neighbor] == 0) {

                visited[neighbor] = 1;

                previous[neighbor] = current;
                // new

                int result =
                    cycleHelper(neighbor,
                                visited,
                                previous);

                if(result != -1)
                    return result;
                // instead of false
            }

            // if visited[neighbor] == 2 do nothing
        }

        visited[current] = 2;

        return -1;
        // instead of true
    }
};