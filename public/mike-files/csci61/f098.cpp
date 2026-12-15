/*
给数组 nums 和整数 k，返回出现频率最高的 k 个数（顺序随意）。
要求：用 min-heap（大小 k）
*/
#include <iostream>
using namespace std;

struct FreqPair{
    int freq;
    int num;
};

void heapifyDown(FreqPair arr[], int n, int i) {
    int smallest = i;
    int left = 2 * i + 1;
    int right = 2 * i + 2;

    if (left < n && arr[left].freq < arr[smallest].freq) {
        smallest = left;
    }
    if (right < n && arr[right].freq < arr[smallest].freq) {
        smallest = right;
    }
    if (smallest != i) {
        swap(arr[i], arr[smallest]);
        heapifyDown(arr, n, smallest);
    }
}

void topKFrequent(int nums[], int size, int k) {//nums是输入数组，size是数组大小，k是要找的前k个高频元素
    // 1) 统计频率（你写的）
    int uniqueNums[size];//存不同的数字
    int freq[size];//存对应数字的频率
    int uniqueCount = 0;//不同数字的个数

    for (int i = 0; i < size; i++) {//遍历所有数字，统计频率
        int num = nums[i];//当前数字
        bool found = false;//标记是否找到

        for (int j = 0; j < uniqueCount; j++) {//在已存的不同数字中查找
            if (uniqueNums[j] == num) {//如果找到了
                freq[j]++;//对应的数字频率加1
                found = true;//标记为找到
                break;
            }
        }

        if (!found) {//如果没找到，说明是新数字
            uniqueNums[uniqueCount] = num;//存入新数字
            freq[uniqueCount] = 1;//频率初始化为1
            uniqueCount++;//不同数字个数加1
        }
    } 

    // 2) 用大小为 k 的 min-heap 维护 top k
    FreqPair heap[k];//最小堆数组
    int heapSize = 0;//当前堆大小

    for (int i = 0; i < uniqueCount; i++) {//遍历所有不同数字
        FreqPair cur;//当前数字及其频率
        cur.num = uniqueNums[i];//当前数字
        cur.freq = freq[i];//当前数字的频率

        if (heapSize < k) {
            // 先塞满堆
            heap[heapSize] = cur;//加入堆中
            heapSize++;

            // 当刚好塞满 k 个时，建堆一次（O(k)）
            if (heapSize == k) {
                for (int p = heapSize / 2 - 1; p >= 0; p--) {
                    heapifyDown(heap, heapSize, p);
                }
            }
        } else {
            // 堆满了：如果当前频率更大，替换堆顶再下沉
            if (cur.freq > heap[0].freq) {//比较当前频率和堆顶频率
                heap[0] = cur;
                heapifyDown(heap, heapSize, 0);//从堆顶开始下沉
            }
        }
    }

    // 3) 输出堆中的结果（顺序随意）
    cout << "Top " << k << " frequent: ";
    for (int i = 0; i < heapSize; i++) {
        cout << heap[i].num << "(" << heap[i].freq << ") ";
    }
    cout << endl;
}

// 简单测试
int main() {
    int nums[] = {1,1,1,2,2,3,3,3,3,4,4,5};
    int size = sizeof(nums) / sizeof(nums[0]);// Calculate the number of elements in the array
    int k = 2;//要找前k个高频元素
    topKFrequent(nums, size, k);
    return 0;
}

/*
过程如下：
1. 统计频率：
   - 遍历数组 nums，使用两个辅助数组 uniqueNums 和 freq 分别存储不同的数字及其对应的频率。
2. 维护大小为 k 的 min-heap：
   - 定义一个大小为 k 的数组 heap 来表示最小堆。
   - 遍历所有不同的数字及其频率：
     - 如果堆未满（heapSize < k），将当前数字及其频率加入堆中。
     - 当堆刚好满 k 个元素时，调用 heapifyDown 函数从最后一个非叶节点开始建堆。
     - 如果堆已满，比较当前数字的频率与堆顶元素的频率：
       - 如果当前频率更大，替换堆顶元素为当前数字及其频率，并调用 heapifyDown 函数调整堆。
3. 输出堆中的结果：
   - 遍历堆数组，输出其中的数字及其频率。

调用topKFrequent之后，过程如下：
- 统计频率后，得到 uniqueNums = [1, 2, 3, 4, 5] 和 freq = [3, 2, 4, 2, 1]。
- 维护 min-heap 过程中：
  - 插入数字 1 (频率 3)，堆为 [(1, 3)]。
  - 插入数字 2 (频率 2)，堆为 [(2, 2), (1, 3)]。
  - 插入数字 3 (频率 4)，堆为 [(2, 2), (1, 3), (3, 4)]，建堆后变为 [(1, 3), (2, 2), (3, 4)]。
  - 插入数字 4 (频率 2)，频率不大于堆顶，跳过。
  - 插入数字 5 (频率 1)，频率不大于堆顶，跳过。
- 最终堆中元素为 [(1, 3), (2, 2)]，输出结果为 "Top 2 frequent: 1(3) 2(2)"。
*/