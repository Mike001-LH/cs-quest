#include <vector>
#include <algorithm>
#include <stdexcept>
using namespace std;

void MaxHeapify(vector<int>& a, int n, int i) {
    int largest = i;
    int left = 2 * i + 1;
    int right = 2 * i + 2;

    if (left < n && a[left] > a[largest]) largest = left;
    if (right < n && a[right] > a[largest]) largest = right;

    if (largest != i) {
        swap(a[i], a[largest]);
        MaxHeapify(a, n, largest);
    }
}

int kthLargest_maxheap(const vector<int>& arr, int k) {
    int n = (int)arr.size();
    if (k < 1 || k > n) throw runtime_error("k out of range");

    vector<int> a = arr; // 复制，不修改原数组

    // build max heap
    for (int i = n / 2 - 1; i >= 0; --i) {
        MaxHeapify(a, n, i);
    }

    // extract max k-1 times
    for (int i = 0; i < k - 1; ++i) {
        swap(a[0], a[n - 1 - i]);
        MaxHeapify(a, n - 1 - i, 0);
    }

    return a[0];
}
