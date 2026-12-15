#include <vector>
#include <queue>
#include <unordered_set>
#include <string>
using namespace std;

class Solution {
public:
    int ladderLength(string beginWord, string endWord, vector<string>& wordList) {
        //first check if endWord is in wordList
        unordered_set<string> wordSet(wordList.begin(), wordList.end());//use unordered_set instead of set due to faster lookup
        if (wordSet.find(endWord) == wordSet.end()) {
            return 0;
        }
        
        //then initialize the queue for BFS
        queue<string> q;
        q.push(beginWord);
        int step = 1;

        //BFS
        while (!q.empty()) {
            int size = q.size();//the number of words at the current step
            for (int i = 0; i < size; i++) {
                string currentWord = q.front();
                q.pop();

                //try every position in the current word
                for (int j = 0; j < currentWord.size(); j++) {
                    char original = currentWord[j];
                    //try "a" to "z" for the j-th position
                    for (char c = 'a'; c <= 'z'; c++) {
                        currentWord[j] = c;
                        if (currentWord == endWord){
                            return step + 1;
                        }
                        if (wordSet.count(currentWord) > 0) {//count() returns 1 if the word is in the set, otherwise 0
                            q.push(currentWord);
                            wordSet.erase(currentWord);//remove the word from the set to avoid revisiting
                        }
                    }
                    currentWord[j] = original;//restore the original word for the next iteration
                }
            }
            step++;
        }
        return 0;//failed to find a transformation sequence
    }
};
