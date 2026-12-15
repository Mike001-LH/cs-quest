/*
字符流逐个到来（只考虑小写 a-z），每来一个字符，输出到目前为止第一个不重复字符，如果不存在输出 #。
*/
#include <iostream>
#include <queue>
#include <stack>
using namespace std;

string firstNonRepeating(const string& stream){
// input:  "aabc"
// output: "a#bb"
    int cnt[26] = {0};
    queue<char> q;
    string result;
    for (char ch : stream) {
        cnt[ch - 'a']++;// Increment the count for this character
        if (cnt[ch - 'a'] == 1) {
            q.push(ch);// If it's the first occurrence, add to the queue
        }
        while (!q.empty() && cnt[q.front() - 'a'] > 1) {
            q.pop();// Remove characters that are no longer non-repeating
        }
        if (q.empty()) {
            result.push_back('#');//如果队列为空，说明没有不重复字符，则添加 '#'
        } else {
            result.push_back(q.front());// The front of the queue is the first non-repeating character
        }
    }
    return result;
}