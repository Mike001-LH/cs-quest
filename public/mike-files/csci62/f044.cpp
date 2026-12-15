/*
127. Word Ladder

A transformation sequence from word beginWord to word endWord using a dictionary wordList is 
a sequence of words beginWord -> s1 -> s2 -> ... -> sk such that:

Every adjacent pair of words differs by a single letter.
Every si for 1 <= i <= k is in wordList. Note that beginWord does not need to be in wordList.
sk == endWord

Given two words, beginWord and endWord, and a dictionary wordList, return the number of words 
in the shortest transformation sequence from beginWord to endWord, or 0 if no such sequence exists.



Example 1:

Input: beginWord = "hit", endWord = "cog", wordList = ["hot","dot","dog","lot","log","cog"]
Output: 5
Explanation: One shortest transformation sequence is "hit" -> "hot" -> "dot" -> "dog" -> cog", which is 5 words long.
Example 2:

Input: beginWord = "hit", endWord = "cog", wordList = ["hot","dot","dog","lot","log"]
Output: 0
Explanation: The endWord "cog" is not in wordList, therefore there is no valid transformation sequence.



Constraints:

1 <= beginWord.length <= 10
endWord.length == beginWord.length
1 <= wordList.length <= 5000
wordList[i].length == beginWord.length
beginWord, endWord, and wordList[i] consist of lowercase English letters.
beginWord != endWord
All the words in wordList are unique.
*/
#include <vector>
#include <queue>
#include <unordered_set>//不会有重复元素，但是没法像set一样自动排序，所以用unordered_set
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



/*
运行例子：
运行例子："hit" -> "cog"
字典：{hot, dot, dog, lot, log, cog}

初始状态
queue: [hit]
step: 初始化，step=1
wordSet: {hot, dot, dog, lot, log, cog}

step 1:
queue: hot//在第一轮循环中，hit的每个位置都尝试替换成a-z，只有hot在字典里，所以入队
step: 2
wordSet: {dot, dog, lot, log, cog} //hot被访问过了，所以从字典里删除

step 2:
queue: dot, lot//在第二轮循环中，hot的每个位置都尝试替换成a-z，只有dot和lot在字典里，所以入队
step: 3
wordSet: {dog, log, cog} //dot和lot被访问过了，所以从字典里删除

step 3:
queue: dog, log//在第三轮循环中，dot和lot的每个位置都尝试替换成a-z，只有dog和log在字典里，所以入队
step: 4
wordSet: {cog} //dog和log被访问过了，所以从字典里删除

step 4:
queue: cog//在第四轮循环中，dog和log的每个位置都尝试替换成a-z，只有cog在字典里，所以入队
step: 5
wordSet: {} //cog被访问过了，所以从字典里删除
*/