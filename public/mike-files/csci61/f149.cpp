/*
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Q2. Minimum Platforms Required for a Train Station
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

PSEUDOCODE:
-----------
Input: arrival[], departure[], n

1. Create array of trains: trains[i] = (arrival[i], departure[i])
2. Sort trains by arrival time (increasing order)
3. Create empty minHeap to store departure times
4. maxPlatforms = 0

5. For each train in sorted order:
      a. While minHeap not empty AND minHeap.top() <= train.arrival:
            minHeap.removeMin()  // Free up platform
      
      b. minHeap.insert(train.departure)  // Occupy a platform
      
      c. maxPlatforms = max(maxPlatforms, minHeap.size())

6. Return maxPlatforms

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
*/

#include <iostream>
#include <algorithm>
using namespace std;

// Structure to store train information
struct Train {
    int arrival;
    int departure;
};

// Comparison function for sorting by arrival time
bool compareByArrival(const Train& t1, const Train& t2) {
    return t1.arrival < t2.arrival;
}

// ═══════════════════════════════════════════════════════
// MIN-HEAP IMPLEMENTATION
// ═══════════════════════════════════════════════════════

// Heapify down - restore heap property after removal
void minHeapify(int heap[], int size, int i) {
    int smallest = i;
    int left = 2 * i + 1;
    int right = 2 * i + 2;
    
    if (left < size && heap[left] < heap[smallest])
        smallest = left;
    
    if (right < size && heap[right] < heap[smallest])
        smallest = right;
    
    if (smallest != i) {
        swap(heap[i], heap[smallest]);
        minHeapify(heap, size, smallest);
    }
}

// Heapify up - restore heap property after insertion
void heapifyUp(int heap[], int i) {
    while (i > 0) {
        int parent = (i - 1) / 2;
        if (heap[i] < heap[parent]) {
            swap(heap[i], heap[parent]);
            i = parent;
        } else {
            break;
        }
    }
}

// Insert element into min heap
void insert(int heap[], int& size, int value) {
    heap[size] = value;
    heapifyUp(heap, size);
    size++;
}

// Remove minimum element from heap
void removeMin(int heap[], int& size) {
    if (size <= 0) return;
    heap[0] = heap[size - 1];
    size--;
    minHeapify(heap, size, 0);
}

// Get minimum element (heap top)
int getMin(int heap[]) {
    return heap[0];
}

// ═══════════════════════════════════════════════════════
// MAIN ALGORITHM
// ═══════════════════════════════════════════════════════

int minimumPlatforms(int arrival[], int departure[], int n) {
    // Step 1: Create trains array
    Train trains[n];
    for (int i = 0; i < n; i++) {
        trains[i].arrival = arrival[i];
        trains[i].departure = departure[i];
    }
    
    // Step 2: Sort by arrival time
    sort(trains, trains + n, compareByArrival);
    
    // Step 3: Initialize min heap and counter
    int minHeap[n];
    int heapSize = 0;// Current number of occupied platforms
    int maxPlatforms = 0;// Maximum platforms needed
    
    // Step 4: Process each train
    for (int i = 0; i < n; i++) {
        int arr = trains[i].arrival;
        int dep = trains[i].departure;
        
        // Step 4a: Remove all trains that have departed
        while (heapSize > 0 && getMin(minHeap) <= arr) {
            removeMin(minHeap, heapSize);
        }
        
        // Step 4b: Current train occupies a platform
        insert(minHeap, heapSize, dep);
        
        // Step 4c: Update maximum platforms needed
        if (heapSize > maxPlatforms) {
            maxPlatforms = heapSize;
        }
    }
    
    return maxPlatforms;
}

// ═══════════════════════════════════════════════════════
// MAIN FUNCTION - TEST THE SOLUTION
// ═══════════════════════════════════════════════════════

int main() {
    // Given data from blackboard
    int arrival[] = {9, 11, 12, 18, 5};
    int departure[] = {12, 14, 16, 13, 7};
    int n = 5;
    
    cout << "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━" << endl;
    cout << "Minimum Platform Problem" << endl;
    cout << "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━" << endl;
    
    cout << "\nInput:" << endl;
    cout << "Arrival times:   ";
    for (int i = 0; i < n; i++) {
        cout << arrival[i] << " ";
    }
    cout << endl;
    
    cout << "Departure times: ";
    for (int i = 0; i < n; i++) {
        cout << departure[i] << " ";
    }
    cout << endl;
    
    int result = minimumPlatforms(arrival, departure, n);
    
    cout << "\nOutput:" << endl;
    cout << "Minimum platforms required: " << result << endl;
    cout << "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━" << endl;
    
    return 0;
}