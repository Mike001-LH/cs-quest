import type { CampusUnit, CourseMeta, InteractiveLabMeta, QuizQuestion } from '../types';

export const COURSE_EN: Record<
  CourseMeta['id'],
  { title: string; professor: string; tagline: string }
> = {
  csci60: {
    title: 'OOP & Dynamic Memory in C++',
    professor: 'Professor · Object-Oriented Programming',
    tagline: 'From terminal g++ & Stack/Heap diagrams to Rule of Three, templates, linked lists & iterators',
  },
  csci61: {
    title: 'Data Structures & Algorithms',
    professor: 'Professor · Data Structures & Algorithms',
    tagline: 'Stacks/Queues, BST/Heaps/B-Trees, Hashing, Sorting, Dijkstra & Friends-themed class problems',
  },
  csci62: {
    title: 'Advanced Programming, ML & Security',
    professor: 'Professor · Advanced Programming & Systems',
    tagline: '148-user Social Network, Graphs & Polymorphism, Qt MVC, ML Classifiers, Buffer Overflow & RSA',
  },
};

export const LAB_DIFFICULTY_EN: Record<InteractiveLabMeta['difficulty'], string> = {
  入门: 'Intro',
  进阶: 'Intermediate',
  硬核: 'Advanced',
  终极: 'Capstone',
};

export const LAB_EN: Record<
  string,
  { worldTitle: string; title: string; summary: string; mikeMemory: string }
> = {
  'w60-gpp': {
    worldTitle: 'World 60 · Memory & Pointer Foundry',
    title: 'g++ Compiler & Unix Terminal Workshop',
    summary:
      'Authentic no-IDE terminal training! Practice g++ -std=c++11, -Wall, multi-file .cpp compilation (never passing .h!), -c object files, -g debug symbols for lldb, argc/argv, and < > redirection.',
    mikeMemory:
      'The professor teaches CSCI 60 with terminal + g++ on purpose so you understand Undefined Symbols linker errors, Makefile -c builds, and lldb -g debugging from day one.',
  },
  'w60-memory': {
    worldTitle: 'World 60 · Memory & Pointer Foundry',
    title: 'Stack & Heap Memory Diagram Lab',
    summary:
      'Modeled on Mike’s hand-drawn memory diagrams (bottom-up stack, value left / address right, Heap on right). Step line-by-line, trace pointers, and insert delete before Heap blocks turn into Orphaned Memory!',
    mikeMemory:
      'Mike wrote 224 lines of notes in pointers.cpp and drew 12 step-by-step memory diagrams: "aptr stores another variable’s address; &aptr is its own address; always set nullptr after delete!"',
  },
  'w60-bigthree': {
    worldTitle: 'World 60 · Memory & Pointer Foundry',
    title: 'Shallow Copy Disaster & Rule of Three',
    summary:
      'Trigger a real Shallow Copy corruption & Double Free crash, assemble a bug-free operator= (with this == &rhs self-assignment guard), and play with HW7 Bag<T> 2× growth & 25% shrink hysteresis!',
    mikeMemory:
      'In hw7/bag.h Mike noted why shrinking happens at 25% (cap/4) instead of 50%: it prevents repeated O(n) thrashing right on the half-capacity boundary.',
  },
  'w60-linkedlist': {
    worldTitle: 'World 60 · Memory & Pointer Foundry',
    title: 'Linked List Surgeon & Parity P_iterator',
    summary:
      'Perform pointer surgery to delete a head node without causing Use-After-Free or Orphaned Memory, then operate HW9’s epic dual-sorted-list merge iterator (P_iterator) across Even & Odd tracks!',
    mikeMemory:
      'Parity evolved across HW5 → HW6 → HW9: from dual dynamic arrays, to Big Three, to two sorted linked lists merged on the fly by P_iterator.',
  },
  'w60-clinic': {
    worldTitle: 'World 60 · Memory & Pointer Foundry',
    title: 'CSCI 60 Real Midterm & HW Debug Clinic',
    summary:
      'Diagnose real bugs Mike encountered in Midterm (40/55), HW6 Parity (missing return *this, size_t underflow), Lab 5 dbiguint leading zeros, and BST In-Order copy degeneration.',
    mikeMemory:
      'Turn real exam and homework mistakes into permanent C++ intuition!',
  },
  'w61-shunting': {
    worldTitle: 'World 61 · Data Structure Engines',
    title: 'Infix→Postfix Express & Circular Queue',
    summary:
      'Route tokens between the Output Track and Operator Stack (including the right-associative ^ Boss!), then switch to the Circular Array Ring to master (tail + 1) % CAP wrap-around & Hot Potato!',
    mikeMemory:
      'Mike hand-traced 4 full Shunting-Yard tables in HW01 Q1_InfixToPostfix.cpp and debugged Circular Queue pointer ordering in NewPractise/QUEUE/fix code.',
  },
  'w61-heap': {
    worldTitle: 'World 61 · Data Structure Engines',
    title: 'Heap Architect & Min-Platform Tycoon',
    summary:
      'Swap nodes across a live synchronized 0-indexed Array & Complete Binary Tree (L=2i+1, R=2i+2), then manage trains with a Min-Heap in Mike’s upgraded MinimumPlatform2.0.cpp!',
    mikeMemory:
      'Mike upgraded the in-class Railway Platforms problem into a dual Min-Heap version (MinimumPlatform2.0.cpp) and also practiced Top-K and Running Median!',
  },
  'w61-btree': {
    worldTitle: 'World 61 · Data Structure Engines',
    title: 'Order-3 B-Tree Balance Court (Rule 6)',
    summary:
      'Insert F, D, B, A, C, E into an Order-3 B-Tree (MIN=1, MAX=2), click the middle key to run fix_excess splits, and judge Mike’s exact Exam 2 Delete-35 case without breaking Rule 6 (all leaves same depth)!',
    mikeMemory:
      'Mike drew an entire notebook page for HW03/B-TREES.jpg and caught a classic Rule 6 depth violation while practicing Delete 35 before Exam 2.',
  },
  'w61-bst': {
    worldTitle: 'World 61 · Data Structure Engines',
    title: 'BST Traversals, Inorder Successor & Skew Lab',
    summary:
      'Covers 4B_Tree_Traversal & 4C_BSTrees! Click nodes in exact Pre/In/Post/Level order, promote the Inorder Successor (60) to delete 2-child root 50, and watch sorted inserts skew a BST into O(n)!',
    mikeMemory:
      'Directly connects CSCI 60 Lec 25 BSTs with CSCI 61 deleteBST.cpp and motivates why balanced B-Trees exist!',
  },
  'w61-sort-hash': {
    worldTitle: 'World 61 · Data Structure Engines',
    title: 'Sorting Lab, Hashing Lot & Dijkstra Pathfinder',
    summary:
      'Covers Exam 2’s 6A/6B/7_Sorting_1–3 & 8_Graphs decks! Step through the lecture QuickSort tbi/tsi partition, $5 Insertion Sort cost, Linear Probing clustering vs Double Hashing, and interactive Dijkstra!',
    mikeMemory:
      'Includes 7_Sorting_3.pdf’s exact pivot/tbi/tsi swap, Quiz 3 Q4’s $5 counter, and the Dijkstra shortest path hand-trace!',
  },
  'w61-clinic': {
    worldTitle: 'World 61 · Data Structure Engines',
    title: 'CSCI 61 STL Traps & Friends Exam Clinic',
    summary:
      'Friends-themed exam traps from the lecture slides: std::map::operator[] silent default insertion, multimap::equal_range [first, second), Linear Probing clustering vs Double Hashing, and $5 Insertion Sort!',
    mikeMemory:
      'Mike flagged m["dog"] with repeated warnings in output3.cpp — reading a missing key with [] silently increments map.size()!',
  },
  'w62-graph': {
    worldTitle: 'World 62 · Systems, ML & Security',
    title: 'Social Network Graph Radar (BFS / DFS)',
    summary:
      'Step through BFS (Queue FIFO) vs DFS (Stack LIFO) on Mike’s real users.txt subgraph (Aled Montes, Sandhya Krish, Lilly Flynn), find the top 2-hop suggestFriends match, and catch directed 3-color cycles!',
    mikeMemory:
      'Mike built the entire 148-user Social Network across HW1–HW8, solved 4 LeetCode graph Extra Credits, and rewrote Midterm Q3 3-color cycle detection.',
  },
  'w62-polyml': {
    worldTitle: 'World 62 · Systems, ML & Security',
    title: 'Object Slicing X-Ray & 2D ML Playground',
    summary:
      'Watch vector<Post> slice off IncomingPost fields in real time and fix it with Post* + virtual, then compare LogisticRegression vs max_depth=2 DecisionTree on X₁ + X₂ > 1 (Curse of Dimensionality)!',
    mikeMemory:
      'Combines HW3 Polymorphic Posts with Mike’s HW6 Extra Credit combinatorial proof C(d, (d-1)/2) on Decision Tree leaf explosion!',
  },
  'w62-security': {
    worldTitle: 'World 62 · Systems, ML & Security',
    title: 'Stack Frame Hacker Lab & RSA 42',
    summary:
      'Overflow char password[16] with 17 A’s → inject hex 0x01 past assert → write Little-Endian 98 04 00 00 01 00 00 00 into Return Address to hijack granted() (with Canary/ASLR toggles), then run live BigInt RSA decryption to reveal 42!',
    mikeMemory:
      'Mike hijacked Problem 3 on Apple Silicon using lldb and factored a 19-digit modulus in HW7 Part 2 to uncover 4242424242424242424!',
  },
  'w62-clinic': {
    worldTitle: 'World 62 · Systems, ML & Security',
    title: 'CSCI 62 Engineering & AI Ethics Clinic',
    summary:
      'Master Makefile incremental rebuild graphs, Git Merge Conflict resolution, Qt MVC architecture & Working Directory pitfalls, and COMPAS algorithmic fairness trade-offs.',
    mikeMemory:
      'From Mike’s HW8 Reflection: login failed even with bug-free C++ because Qt Creator’s Working Directory pointed to build/ instead of users.txt!',
  },
};

export interface CampusUnitEnOverlay {
  title: string;
  summary: string;
  keyTakeaways: string[];
  mikeNotes: string[];
  practiceQuestions: Array<Pick<QuizQuestion, 'prompt' | 'options' | 'explanation' | 'mikeTip'>>;
  labTitle: string;
  labDescription: string;
  labSteps: Array<{
    title: string;
    instruction: string;
    verifyQuestion?: {
      prompt: string;
      options: string[];
      explanation: string;
    };
  }>;
  hwTitle: string;
  hwScenario: string;
  hwPitfall: string;
  hwPrompt: string;
  hwOptions: string[];
  hwExplanation: string;
  examTitle: string;
  examQuestions: Array<Pick<QuizQuestion, 'prompt' | 'options' | 'explanation'>>;
}

export const CAMPUS_UNIT_EN: Record<string, CampusUnitEnOverlay> = {
  '60-u1': {
    title: 'C++ Basics, Terminal g++, Classes & Operator Overloading',
    summary:
      'Transition from Python to statically typed C++: master g++ terminal compilation, class encapsulation, 3-file separation (.h/.cpp/driver), const member functions, friend functions, and operator overloading.',
    keyTakeaways: [
      'Include guards (#ifndef / #define / #endif) prevent duplicate class definition errors across translation units.',
      'Member operators (implicit this, e.g., a += b) vs non-member operators (symmetric conversions, a + b) vs friend (operator<<).',
      'Member initializer lists like Duration(int m) : mins(m) initialize members directly and are required for const members.',
      'Watch out for the Most Vexing Parse: BankAccount acct1(); declares a function instead of default-constructing an object!',
    ],
    mikeNotes: [
      'In bank汉化.cpp Mike flagged BankAccount acct1(); — omit empty parentheses for 0-arg construction (write BankAccount acct1;).',
      'Lab 2 ModInt models a 180-song Spotify playlist wrap-around (track 175 + 6 wraps to track 1); mismatched moduli yield error state (-1, -1).',
      'In HW2 Histogram Mike caught a flipped comparison in min() and fixed printing empty zero-count buckets across [min, max].',
    ],
    practiceQuestions: [
      {
        prompt: 'Which line declares a function (Most Vexing Parse) instead of constructing a BankAccount object?',
        options: ['BankAccount a;', 'BankAccount b();', 'BankAccount c(100);', 'BankAccount d{};'],
        explanation: 'BankAccount b(); is parsed by C++ as a function prototype returning BankAccount taking no arguments.',
        mikeTip: 'Mike specifically highlighted this trap in bank汉化.cpp — drop the empty parentheses!',
      },
      {
        prompt: 'Why is operator<< normally overloaded as a non-member (often friend) function rather than a member function of Duration?',
        options: [
          'C++ forbids overloading shift operators as members',
          'The left operand is std::ostream (cout), and we cannot modify the standard library ostream class',
          'Member functions cannot return references',
          'Non-member functions execute faster',
        ],
        explanation: 'In a member binary operator, the left operand is *this. For cout << d, the left operand is ostream, so it must be a non-member.',
      },
      {
        prompt: 'For a static partially-filled array container like Bag, what best defines a Class Invariant?',
        options: [
          'A temporary condition checked only before construction',
          'Internal state constraints that must hold before and after every public method call (e.g., 0 <= size_ <= CAPACITY)',
          'Marking every member variable const',
          'Allocating memory dynamically with new',
        ],
        explanation: 'Class invariants specify what makes an object valid (e.g., active elements stored contiguously in data_[0..size_-1]).',
      },
    ],
    labTitle: 'Labs 1–3: Terminal g++, ModInt & biguint',
    labDescription: 'Compile C++ from the terminal without an IDE, build modular arithmetic ModInt, and store huge unsigned integers LSB-first in biguint.',
    labSteps: [
      {
        title: 'Step 1 · Multi-file g++ Compilation',
        instruction: 'Pass all .cpp files (modint.cpp and main.cpp) to g++ — never pass .h header files on the command line.',
        verifyQuestion: {
          prompt: 'If you run `g++ main.cpp` and forget to include `modint.cpp`, which category of error occurs?',
          options: [
            'Syntax Error',
            'Linker Error (Undefined symbols)',
            'Runtime Divide-by-Zero Error',
            'Header File Not Found Error',
          ],
          explanation: 'Compilation succeeds using declarations from the .h file, but the linker cannot find the compiled definitions from modint.cpp, reporting Undefined symbols.',
        },
      },
      {
        title: 'Step 2 · biguint Reverse-Order Digits',
        instruction: 'Store "1234" least-significant digit first: data_[0]=4, data_[1]=3, data_[2]=2, data_[3]=1 so grade-school carry addition flows naturally.',
      },
    ],
    hwTitle: 'HW1–HW3: Wordle, Histogram & Lexicon Set Operations',
    hwScenario: 'Compute frequency histograms across [min, max] in HW2, and build a deduplicated word-set Lexicon tested on the US Constitution and Anna Karenina in HW3.',
    hwPitfall: 'In HW2 Histogram, printing only non-zero counts hides gaps in the distribution; always iterate continuously from low to high.',
    hwPrompt: 'If input only contains 2, 2, 5 (counts[2]=2, counts[5]=1), why loop val from low to high instead of skipping zero counts?',
    hwOptions: [
      'A histogram must show the continuous [min, max] axis so empty buckets (3 and 4) visually reveal distribution gaps',
      'C++ for loops do not allow if statements inside',
      'Accessing counts[3] causes a segfault',
      'Both outputs are identical',
    ],
    hwExplanation: 'Continuous axis buckets from min to max show the true spread of values, including empty gaps at 3 and 4.',
    examTitle: 'Unit 1 Quiz (C++ Basics, g++ & Classes)',
    examQuestions: [
      {
        prompt: 'In int getBalance() const;, what does the trailing const promise?',
        options: [
          'The return value cannot be copied',
          'The method will not modify any non-mutable member variables of *this',
          'No local variables may be declared inside',
          'Only global constants may call it',
        ],
        explanation: 'Trailing const qualifies the implicit this pointer as const, allowing const objects and const references to call the getter safely.',
      },
      {
        prompt: 'Given ModInt a(175, 180);, what is the value after a.plusEq(ModInt(6, 180));?',
        options: ['181', '1', '0', '-1'],
        explanation: '(175 + 6) % 180 = 181 % 180 = 1.',
      },
      {
        prompt: 'Which out-of-line definition of Duration::operator+= in duration.cpp is syntactically valid?',
        options: [
          'void operator+=(Duration rhs)',
          'void Duration::operator+=(const Duration& rhs)',
          'friend void Duration::operator+=(const Duration& rhs)',
          'Duration::void operator+=(const Duration& rhs)',
        ],
        explanation: 'Out-of-line member definitions require the scope resolution operator Duration:: and must never repeat friend.',
      },
    ],
  },
  '60-u2': {
    title: 'Pointers, Stack/Heap Memory Diagrams & Midterm',
    summary: 'Master C++’s core mental model using bottom-up Stack + Heap memory diagrams: address-of &, dereference *, pointer arithmetic, new/delete, Orphaned Memory, and Dangling Pointers.',
    keyTakeaways: [
      '& before a variable is address-of; & after a type is a reference. * next to a type declares a pointer; * before a pointer dereferences it.',
      'Stack memory is reclaimed automatically when scope ends; Heap memory allocated with new must be freed manually with delete / delete[].',
      'Overwriting or losing the last pointer to a Heap block before calling delete creates Orphaned Memory (Memory Leak).',
      'delete p frees the Heap block but leaves p holding the stale address (Dangling Pointer) — always follow with p = nullptr;.',
    ],
    mikeNotes: [
      'Mike’s diagram convention: stack grows bottom-up (main at bottom), value on left, address on right, red arrows to targets, erase Heap box on delete and point to nullptr.',
      'In pointers.cpp Mike wrote 224 lines breaking down array decay and pointer arithmetic (p + 1 advances by sizeof(*p) bytes).',
      'On Midterm Q4 Tracing, forgetting delete[] arr; caused a leak — inspiring our interactive Orphan Ghost alarm!',
    ],
    practiceQuestions: [
      {
        prompt: 'Which line FIRST creates Orphaned Memory (a memory leak)?',
        options: ['Line 1', 'Line 2', 'Line 3', 'Line 4'],
        explanation: 'Line 3 (p = q;) overwrites the only pointer to the Heap int(10), immediately stranding it as Orphaned Memory.',
        mikeTip: 'Try stepping through this exact scenario in the Stack & Heap Memory Lab!',
      },
      {
        prompt: 'Given int a = 42; int* p = &a;, which expression has type int** (pointer to int*)?',
        options: ['*p', '&a', '&p', 'p'],
        explanation: 'p has type int*, so taking its own stack address &p yields type int**.',
      },
    ],
    labTitle: 'Lab 4: Pointer Types & Pointer Arithmetic',
    labDescription: 'Distinguish values, references, and pointers, test pointer arithmetic offsets, and return multiple outputs via pointer parameters.',
    labSteps: [
      {
        title: 'Step 1 · Byte Scaling in Pointer Arithmetic',
        instruction: 'If int* ptr points to 0x1000 (sizeof(int) = 4), then ptr + 2 evaluates to 0x1008.',
        verifyQuestion: {
          prompt: 'Given `double arr[5];` where sizeof(double) = 8 and `&arr[0]` is `0x2000`, what is `arr + 3`?',
          options: ['0x2003', '0x200C', '0x2018', '0x2024'],
          explanation: '3 * 8 = 24 bytes = 0x18 in hex, so `arr + 3 = 0x2018`.',
        },
      },
      {
        title: 'Step 2 · Trace All 12 Steps of HW4 Memory Diagrams',
        instruction: 'Open Mike’s hand-drawn diagrams or launch the Stack & Heap Memory Lab to verify every allocation and delete.',
      },
    ],
    hwTitle: 'HW4: 12-Step Memory Diagrams & Leak Interception',
    hwScenario: 'Trace 12 consecutive pointer assignments, dereferences, and heap allocations to catch every memory leak and dangling pointer.',
    hwPitfall: 'Always pair new int[n] with delete[] arr (not delete arr), and never delete after overwriting the pointer.',
    hwPrompt: 'What classic memory bug happens at cout << b[0]; after delete[] a; a = nullptr;?',
    hwOptions: [
      'Memory Leak (Orphaned Memory)',
      'Dangling Pointer dereference (Use-After-Free / Undefined Behavior)',
      'Stack Overflow',
      'Safe execution printing 1',
    ],
    hwExplanation: 'a and b aliased the same heap array. Freeing via a leaves b pointing to freed memory (a dangling pointer).',
    examTitle: 'CSCI 60 Midterm Practice (Authentic Questions)',
    examQuestions: [
      {
        prompt: '(Midterm Q2 Point3D) Which mistake causes a compile error when defining friend operator<< in point3d.cpp?',
        options: [
          'Declaring friend ostream& operator<<(...) inside the class in .h',
          'Repeating the friend keyword on the function definition inside .cpp',
          'Accessing p.x_ directly inside the function body',
          'Returning out at the end',
        ],
        explanation: 'The friend keyword is only valid inside the class declaration (.h), never in the .cpp definition.',
      },
      {
        prompt: '(Midterm Q4 Tracing) A function allocates int* arr = new int[n]; and returns sum without calling delete[] arr;. What happens?',
        options: [
          'The heap array is freed automatically on return',
          'Orphaned Memory (Memory Leak) persists until the program terminates',
          'Compile-time error',
          'Double Free crash',
        ],
        explanation: 'Returning destroys the stack variable arr, NOT the heap array it pointed to.',
      },
      {
        prompt: 'Which parameter type avoids copying a large Bag while preventing accidental mutation?',
        options: ['void f(Bag b)', 'void f(Bag& b)', 'void f(const Bag& b)', 'void f(Bag* b)'],
        explanation: 'Pass-by-const-reference (const Bag&) avoids copying and enforces read-only safety.',
      },
    ],
  },
  '60-u3': {
    title: 'Dynamic Memory, Rule of Three & Templated Containers',
    summary: 'Master the Rule of Three (destructor, copy constructor, copy assignment) for heap-managing classes, C++ templates, and 2× growth / 25% shrink dynamic arrays.',
    keyTakeaways: [
      'Default shallow copy copies raw pointers only, causing cross-object data corruption and Double Free crashes on destruction.',
      'Rule of Three: ~T() frees heap; T(const T&) allocates fresh deep copy; operator= checks this == &rhs, frees old heap, deep copies, and returns *this.',
      'Class template definitions must live in the .h header so the compiler can instantiate concrete types like Bag<string>.',
      'Bag<T> doubles capacity when full (amortized O(1)) and halves capacity only when size <= cap/4 (25% hysteresis prevents thrashing).',
    ],
    mikeNotes: [
      'In hw7/bag.h Mike captured the 25% shrink insight: doubling on insert and halving at 1/4 keeps growth/shrink balanced without thrashing.',
      'Real bugs caught in HW6 Parity: missing return *this; in operator= and size_t i-- unsigned underflow.',
      'Lab 5 dbiguint evolved from V1 to V2 by stripping leading zeros ("00042" -> 2 slots, "0000" -> 1 slot) and reserving +1 on overflow carry.',
    ],
    practiceQuestions: [
      {
        prompt: 'What happens on self-assignment (a = a;) if operator= omits if (this == &rhs) return *this;?',
        options: [
          'Nothing bad, just an extra copy',
          'It deletes its own heap array first, then tries to copy from freed garbage memory!',
          'Compile-time error',
          'Memory leak only, data stays intact',
        ],
        explanation: 'When this == &rhs, delete[] data_ destroys the very source array you are about to copy from!',
      },
      {
        prompt: 'Why does Bag<T> shrink capacity in half at 25% (cap/4) instead of 50% (cap/2)?',
        options: [
          'To save CPU division cycles',
          'To prevent O(n) resize thrashing when alternating insert and erase right around 50% capacity',
          'C++ requires arrays of size at least 4',
          'To avoid heap fragmentation',
        ],
        explanation: 'Shrinking at 50% leaves the array 100% full immediately — the very next insert would force an O(n) 2× resize!',
        mikeTip: 'Play with this live in World 60-02 Bag 25% Shrink Sandbox!',
      },
    ],
    labTitle: 'Lab 5: dbiguint Dynamic Big Unsigned Integer',
    labDescription: 'Upgrade static biguint to a heap-allocated dynamic array with leading-zero trimming and reserve() expansion.',
    labSteps: [
      {
        title: 'Step 1 · Strip Leading Zeros While Keeping "0000"',
        instruction: 'For "00042" allocate 2 digits, but for "0000" stop at the last index so you keep 1 digit (0).',
      },
      {
        title: 'Step 2 · Carry Expansion (999 + 1 = 1000)',
        instruction: 'When carry remains after the highest digit, call reserve(capacity_ + 1) and store the carry in the new top slot.',
        verifyQuestion: {
          prompt: 'Inside `reserve(new_cap)`, after copying old items into `new_data`, what is the right order for the final steps?',
          options: [
            'data_ = new_data; delete[] data_;',
            'delete[] data_; data_ = new_data; capacity_ = new_cap;',
            'delete[] new_data; capacity_ = new_cap;',
            'Just update capacity_, no delete[] needed',
          ],
          explanation: 'Always `delete[]` the old `data_` buffer BEFORE redirecting `data_ = new_data`, otherwise you leak the old array or delete the new one!',
        },
      },
    ],
    hwTitle: 'HW5–HW7: Parity Dynamic Arrays & O(n) Two-Pointer Bag Erase',
    hwScenario: 'Optimize Bag<T>::erase from O(n²) repeated left-shifting to an O(n) single-pass two-pointer compaction.',
    hwPitfall: 'In HW6 Parity, ensure copy constructor maintains the CAP=5 multiple invariant and operator= ends with return *this;.',
    hwPrompt: 'What worst-case time complexity improvement does the two-pointer write_pos compaction achieve over shifting on every match?',
    hwOptions: ['O(n²) → O(n log n)', 'O(n²) → O(n)', 'O(n log n) → O(1)', 'Still O(n²)'],
    hwExplanation: 'Both read index i and write_pos advance monotonically at most n steps, achieving strict O(n) time.',
    examTitle: 'Unit 3 Quiz (Rule of Three & Templates)',
    examQuestions: [
      {
        prompt: 'Which snippet invokes the Copy Constructor rather than operator=?',
        options: ['Bag b; b = a;', 'Bag b = a;', 'b.operator=(a);', 'a = b;'],
        explanation: 'Bag b = a; initializes a brand-new object b, invoking the copy constructor. operator= runs only on already-constructed objects.',
      },
      {
        prompt: 'Why must templated class implementations live inside the .h file rather than a separately compiled .cpp file?',
        options: [
          'To save typing fewer files',
          'Templates are blueprints; the compiler needs the full definition at instantiation sites like Bag<int>',
          'The template keyword is illegal in .cpp files',
          'C++11 deprecated .cpp files',
        ],
        explanation: 'Without seeing template method bodies in the header, separately compiled callers fail at link time with undefined symbols.',
      },
    ],
  },
  '60-u4': {
    title: 'Recursion, Linked Lists (node<T>) & Custom Iterators',
    summary: 'Visualize recursion call stacks like Russian nesting dolls, master linked list pointer wiring, and build HW9 Parity’s dual-sorted-list merge iterator (P_iterator).',
    keyTakeaways: [
      'Recursion = Base Case + smaller subproblem. Printing before the recursive call prints forward; printing after prints in reverse during stack unwind.',
      'Any linked list function that may change the caller’s head pointer must accept node*& head (pointer by reference).',
      'Never delete head before saving head->link() in temp (Use-After-Free!).',
      'C++11 range-for works automatically on any container providing begin()/end() and an iterator with *, !=, and ++.',
    ],
    mikeNotes: [
      'Russian Doll recursion: Unpacking #3→#2→#1 pushes stack frames; Repacking #1→#2→#3 unwinds them.',
      'Mike’s node shorthand: ->link() jumps to the next node; ->set_link() wires the current node to the next.',
      'HW9 P_iterator holds currE (even list) and currO (odd list), emitting the smaller value and advancing only that track.',
    ],
    practiceQuestions: [
      {
        prompt: 'What does printRev(head) output for the linked list 10 -> 20 -> 30 -> nullptr?',
        options: ['10 20 30', '30 20 10', '30', 'Infinite recursion'],
        explanation: 'Recursing to nullptr first then printing on unwind outputs 30 20 10 in reverse order.',
      },
      {
        prompt: 'Which signature allows list_head_insert to update the caller’s head pointer?',
        options: [
          'void list_head_insert(node* head, int val)',
          'void list_head_insert(node*& head, int val)',
          'void list_head_insert(const node* head, int val)',
          'void list_head_insert(node head, int val)',
        ],
        explanation: 'Passing node* by value only modifies a local copy; node*& passes the pointer variable itself by reference.',
      },
    ],
    labTitle: 'Linked List Surgery & Range-For Iterator Protocol',
    labDescription: 'Avoid broken links during head deletion and implement nullptr guards in dual-track iterators.',
    labSteps: [
      {
        title: 'Step 1 · Safely Clearing a Linked List',
        instruction: 'Always save next = head->link(), delete head, then set head = next.',
      },
      {
        title: 'Step 2 · Nullptr Guards in P_iterator',
        instruction: 'Before comparing currE->data() < currO->data(), always check if either track has already reached nullptr!',
      },
    ],
    hwTitle: 'HW8 & HW9: Recursion & Parity Dual-Track Linked List Refactor',
    hwScenario: 'Refactor Parity into two sorted linked lists (headE and headO) with P_iterator merging both tracks in O(n) ascending order.',
    hwPitfall: 'Forgetting to check currE == nullptr or currO == nullptr before dereferencing causes an immediate Segfault when one track finishes first.',
    hwPrompt: 'Given Even list [2 -> 8] and Odd list [1 -> 5 -> 9], what sequence does P_iterator emit?',
    hwOptions: ['2, 8, 1, 5, 9', '1, 2, 5, 8, 9', '1, 5, 9, 2, 8', '2, 1, 8, 5, 9'],
    hwExplanation: 'P_iterator compares the two current nodes at each step and emits the smaller value — identical to Merge Sort’s merge phase.',
    examTitle: 'Unit 4 Quiz (Recursion, Linked Lists & Iterators)',
    examQuestions: [
      {
        prompt: 'Which head-removal sequence triggers Use-After-Free?',
        options: [
          'node* temp = head; head = head->link(); delete temp;',
          'delete head; head = head->link();',
          'node* next = head->link(); delete head; head = next;',
          'All are safe',
        ],
        explanation: 'Deleting head first destroys the node, making head->link() immediately illegal.',
      },
      {
        prompt: 'How does C++ distinguish prefix ++it from postfix it++ in operator overloading?',
        options: [
          'By return type only',
          'Postfix takes a dummy int parameter: operator++(int)',
          'Prefix must be friend',
          'Both cannot be overloaded together',
        ],
        explanation: 'operator++() is prefix; operator++(int) uses an unused dummy int parameter to denote postfix.',
      },
    ],
  },
  '60-u5': {
    title: 'Binary Search Trees, Stack Iterator (T_iterator) & Final',
    summary: 'Wrap up CSCI 60 with BSTs, explicit std::stack in-order iterators, post-order destruction, and Mike’s Grade final exam synthesis problem.',
    keyTakeaways: [
      'BST invariant: all values in left subtree < node < all values in right subtree; In-Order traversal yields sorted ascending order.',
      'Insertion order determines BST shape: inserting sorted data degenerates the tree into a skewed O(n) linked list!',
      'Therefore copy a BST using Pre-Order (not In-Order!) to preserve its original shape.',
      'T_iterator simulates recursion using an explicit std::stack<node<T>*>: push the left spine on construction, pop and push the right child’s left spine on ++.',
    ],
    mikeNotes: [
      'Classic Lec 25 insight: copying a balanced BST via In-Order traversal turns it into a linear chain!',
      'In final prep problem Grade (Pass/Fail descending linked lists), initializing pointers to nullptr in the copy constructor’s initializer list prevented a wild-pointer crash.',
    ],
    practiceQuestions: [
      {
        prompt: 'What happens if you read a balanced BST in In-Order and insert those values sequentially into an empty BST?',
        options: [
          'Exact clone of the original shape',
          'Degenerates into a right-skewed linked list with O(n) lookup',
          'Becomes a complete binary tree',
          'Mirrors left and right',
        ],
        explanation: 'In-Order yields strictly increasing values, causing every new node to attach as a right child.',
      },
      {
        prompt: 'When constructing an explicit-stack in-order iterator T_iterator for a BST, which nodes are pushed initially?',
        options: [
          'All nodes in the tree at once',
          'The entire left spine starting from root down to nullptr',
          'Only the root node',
          'The entire right spine',
        ],
        explanation: 'Pushing the left spine places the minimum element on top of the stack using only O(h) space.',
      },
    ],
    labTitle: 'Final Review Sprint: Grade Problem & Full Checklist',
    labDescription: 'Transfer HW9 Parity skills to the Grade final practice problem and clear the CSCI 60 Debug Clinic.',
    labSteps: [
      {
        title: 'Step 1 · Always Initialize Pointers in Copy Constructor',
        instruction: 'Set headPass_(nullptr), headFail_(nullptr) in the initializer list before calling insert().',
      },
      {
        title: 'Step 2 · Clear CSCI 60 Debug Clinic',
        instruction: 'Launch the linked Interactive Lab to squash every real midterm/HW bug.',
      },
    ],
    hwTitle: 'Final Review: Safe BST Destruction Order',
    hwScenario: 'Free every heap node in a BST without accessing a deleted parent pointer.',
    hwPitfall: 'Destroying a tree requires Post-Order traversal (left, right, then delete root).',
    hwPrompt: 'Which traversal order does tree_clear use and why?',
    hwOptions: [
      'Pre-Order because root is most important',
      'In-Order to delete in sorted order',
      'Post-Order so both children are freed via root->left()/right() before deleting root itself',
      'Any order works safely',
    ],
    hwExplanation: 'Deleting root first would invalidate root->left() and root->right(); Post-Order frees children first.',
    examTitle: 'CSCI 60 Final Comprehensive Exam',
    examQuestions: [
      {
        prompt: 'After inserting 50, 30, 70, 20, 40, 60 into an empty BST, which node is deleted FIRST by post-order tree_clear?',
        options: ['50', '20', '70', '60'],
        explanation: 'Post-Order visits leftmost leaf 20 first, deleting 20 first and root 50 last.',
      },
      {
        prompt: 'Which declaration means "pointer can be reassigned, but *p cannot be modified through p"?',
        options: ['int* const p', 'const int* p', 'const int* const p', 'int const* const p'],
        explanation: 'const to the left of * (const int* p) makes the pointed-to data read-only while p itself remains reassignable.',
      },
      {
        prompt: 'If a heap-managing class omits a custom copy constructor and operator=, what happens on copy & destruction?',
        options: [
          'Compile error',
          'Shallow copy causes two objects to share one heap pointer and crash with Double Free',
          'All elements reset to 0',
          'Slower runtime but correct behavior',
        ],
        explanation: 'Compiler-generated copy duplicates the raw pointer, so both destructors call delete[] on the same address.',
      },
    ],
  },
  '61-u1': {
    title: 'Stacks, Queues & Circular Arrays',
    summary: 'Master LIFO/FIFO linear structures: Infix→Postfix (with right-associative ^), Postfix evaluation, Circular Array wrap-around, Deques, and Friends Ice Cream Change.',
    keyTakeaways: [
      'STL stack/queue pop() returns void! Always read top()/front() before pop(), and never call on an empty container.',
      'Shunting-Yard rule: pop higher precedence or equal-precedence left-associative operators; do NOT pop equal-precedence right-associative ^!',
      'Circular Array uses (tail + 1) % CAP and (head + 1) % CAP to eliminate false overflow in O(1).',
      'std::deque supports O(1) push/pop at both front and back.',
    ],
    mikeNotes: [
      'Mike hand-traced 4 full Shunting-Yard state tables in HW01 Q1_InfixToPostfix.cpp.',
      'Fixed CircularQueue pointer update order in NewPractise/QUEUE/fix code and reviewed arr[--top] vs arr[top--] off-by-one bugs.',
      'Hot Potato simulates Josephus elimination by dequeuing front and pushing it back k times before popping the eliminated player.',
    ],
    practiceQuestions: [
      {
        prompt: 'Convert 2 ^ 3 ^ 2 (right-associative ^) into Postfix notation:',
        options: ['2 3 ^ 2 ^', '2 3 2 ^ ^', '2 2 3 ^ ^', '^ ^ 2 3 2'],
        explanation: 'Because ^ is right-associative (2^(3^2)), the second ^ is pushed onto the first ^ without popping, producing 2 3 2 ^ ^.',
      },
      {
        prompt: 'In an array-based stack where top is the index of the current top element (-1 when empty), which line correctly pops and returns the top?',
        options: ['return arr[--top];', 'return arr[top--];', 'return arr[++top];', 'return arr[top++];'],
        explanation: 'arr[top--] reads the current top element first, then decrements top. arr[--top] skips the top element!',
        mikeTip: 'Practice this live in World 61-01 Shunting-Yard & Circular Queue!',
      },
    ],
    labTitle: 'In-Class Lab: Monica’s Ice Cream Change & Sort-Stack Debug',
    labDescription: 'Simulate greedy $5/$10 change with a queue and fix the classic helper-stack infinite loop in sortStackByMySelf.cpp.',
    labSteps: [
      {
        title: 'Step 1 · Why Not Push Min Back Onto the Active Pop Stack?',
        instruction: 'Pushing smallest back onto helper while popping helper causes the next loop iteration to immediately pop it again!',
      },
      {
        title: 'Step 2 · Circular Queue Modulo Wrap-Around',
        instruction: 'Update tail = (tail + 1) % CAP on enqueue and head = (head + 1) % CAP on dequeue.',
      },
    ],
    hwTitle: 'HW01: Infix → Postfix Converter & Office Hours Queue',
    hwScenario: 'Implement general Infix→Postfix conversion in Q1 and simulate FIFO Office Hours in Q3.',
    hwPitfall: 'When evaluating Postfix subtraction/division (e.g. "10 3 -"), the FIRST popped item is the RIGHT operand (3) and the second is LEFT (10)!',
    hwPrompt: 'What is the value of the Postfix expression "8 2 / 3 -"?',
    hwOptions: ['-1', '1', '5', '13'],
    hwExplanation: '8 / 2 = 4 is pushed, then 3 is pushed, then 4 - 3 = 1.',
    examTitle: 'Quiz 1 Mock (Stacks & Queues)',
    examQuestions: [
      {
        prompt: 'Convert A + B * C - D to Postfix:',
        options: ['A B + C * D -', 'A B C * + D -', 'A B C * D - +', '+ A * B C - D'],
        explanation: '* beats +, giving A B C * +, then left-associative - pops +, yielding A B C * + D -.',
      },
      {
        prompt: 'In a capacity-5 Circular Queue with head=3, tail=1 (elements at 3,4,0,1), what is tail after one more enqueue?',
        options: ['2', '5', '0', 'Overflow'],
        explanation: 'Only 4 slots are used, so tail = (1 + 1) % 5 = 2 fills the 5th slot.',
      },
    ],
  },
  '61-u2': {
    title: 'Binary Trees, Traversals, BST Delete & Exam 1',
    summary: 'Master tree terminology, array representation, Pre/In/Post/Level traversals, 3-case BST deletion (Inorder Successor), and global BST validation.',
    keyTakeaways: [
      'Full Binary Tree (every node has 0 or 2 children) vs Complete Binary Tree (all levels full except possibly the last, filled left-to-right).',
      '0-indexed array tree formulas: parent = (i-1)/2, left = 2i+1, right = 2i+2.',
      'BST Delete Case 3 (two children): replace with Inorder Successor (minimum in right subtree), then recursively delete that successor.',
      'isValidBST must pass global (minVal, maxVal) bounds down recursion — local parent/child checks are insufficient!',
    ],
    mikeNotes: [
      'In deleteBST.cpp and isValidBST.cpp Mike traced the classic counterexample where a grandchild in the left subtree exceeds the root.',
      'Friends Party BST problem uses cin.peek() to parse multi-line guest lists into a BST.',
    ],
    practiceQuestions: [
      {
        prompt: 'Deleting node 50 (two children) whose right subtree is 70 (left=60, right=80; 60 has right child 65): which value replaces 50 via Inorder Successor?',
        options: ['70', '60', '65', '80'],
        explanation: 'Go right once (70), then all the way left to find the minimum in the right subtree: 60.',
      },
      {
        prompt: 'In a 0-indexed complete binary tree array, what are the parent and left child indices of index i = 6?',
        options: ['parent 3, left 12', 'parent 2, left 13', 'parent 2, left 12', 'parent 3, left 13'],
        explanation: 'parent = floor((6-1)/2) = 2; left = 2*6 + 1 = 13.',
      },
    ],
    labTitle: 'Exam 1 Tree Prep: Traversals & Global BST Bounds',
    labDescription: 'Practice reconstructing trees from traversals and writing range-bounded isValidBST.',
    labSteps: [
      {
        title: 'Step 1 · Know All 4 Traversals Cold',
        instruction: 'Pre: Root-L-R; In: L-Root-R (sorted for BST); Post: L-R-Root; Level: BFS Queue.',
      },
      {
        title: 'Step 2 · Global Range Check for isValidBST',
        instruction: 'Pass (minV, maxV) down every recursive call so grandchildren obey every ancestor’s bound.',
      },
    ],
    hwTitle: 'HW02 Part 1: Tree Traversals & Friends Party BST',
    hwScenario: 'Verify party invitations with a BST and validate BST invariants globally.',
    hwPitfall: 'Inserting sorted input 1,2,3,4,5,6 turns a BST into a linked list — motivating balanced B-Trees!',
    hwPrompt: 'What invalid tree slips past a naive local check (left < root < right) without global minV/maxV bounds?',
    hwOptions: [
      'An empty tree',
      'A grandchild in the right subtree smaller than root (or in the left subtree larger than root)',
      'A 2-node tree',
      'A complete binary tree',
    ],
    hwExplanation: 'Local parent-child comparisons cannot enforce constraints imposed by grandparents above.',
    examTitle: 'CSCI 61 Exam 1 Mock',
    examQuestions: [
      {
        prompt: 'Height is the longest edge count from a node down to a leaf. What is the height of a single leaf node?',
        options: ['0', '1', '-1', 'Equal to its depth'],
        explanation: 'A leaf has 0 edges to itself, so its height is 0.',
      },
      {
        prompt: 'Insert 15, 10, 20, 8, 12, 17 into an empty BST. What is its Pre-Order traversal?',
        options: ['8 10 12 15 17 20', '15 10 8 12 20 17', '8 12 10 17 20 15', '15 10 20 8 12 17'],
        explanation: 'Root 15 → Left subtree (10, 8, 12) → Right subtree (20, 17).',
      },
    ],
  },
  '61-u3': {
    title: 'Heaps, HeapSort & Priority Queues (Railway Platforms)',
    summary: 'Unify arrays and complete binary trees: Heapify Up/Down, O(n) bottom-up BuildHeap, in-place O(n log n) HeapSort, and Min-Heap Railway Platform scheduling.',
    keyTakeaways: [
      'Max-Heap property: every parent >= children (no order between left and right siblings); A[0] is always max.',
      'Insert: append + Heapify Up O(log n). ExtractMax: move last to root + Heapify Down O(log n).',
      'Bottom-up BuildMaxHeap (from n/2 - 1 down to 0) runs in tight O(n) time!',
      'STL priority_queue defaults to Max-Heap; reverse the comparator (a > b / std::greater<int>) to get a Min-Heap.',
    ],
    mikeNotes: [
      'Mike built MinimumPlatform2.0.cpp using a dual Min-Heap architecture and noted STL priority_queue’s reversed comparator trap.',
      'Also practiced interview classics Top-K Frequent and Running Median (two balanced heaps).',
    ],
    practiceQuestions: [
      {
        prompt: 'What is the tight worst-case time complexity of bottom-up BuildMaxHeap (starting at n/2 - 1 down to 0)?',
        options: ['O(1)', 'O(log n)', 'O(n)', 'O(n log n)'],
        explanation: 'Half the nodes are leaves doing 0 work, and the sum of heights converges to O(n)!',
      },
      {
        prompt: 'In Minimum Railway Platforms, after sorting trains by arrival time, what do we store in the Min-Heap?',
        options: [
          'Train arrival times',
          'Departure times of currently occupied platforms (so heap top is the earliest freeing platform!)',
          'Platform IDs',
          'Number of train cars',
        ],
        explanation: 'Compare the next train’s arrival against the Min-Heap top (earliest departure): reuse if arrival >= top, else open a new platform.',
        mikeTip: 'Dispatch trains yourself in World 61-02 Min-Platform Tycoon!',
      },
    ],
    labTitle: 'HeapSort & Dual-Heap Streaming Algorithms',
    labDescription: 'Understand in-place ascending HeapSort with a Max-Heap and custom STL comparators.',
    labSteps: [
      {
        title: 'Step 1 · Why Ascending HeapSort Uses a Max-Heap',
        instruction: 'Repeatedly swap A[0] (current max) to the back A[i], shrink heap size, and heapifyDown(0) — O(1) extra space!',
      },
      {
        title: 'Step 2 · STL priority_queue Reversed Comparator',
        instruction: 'comp(a, b) == true puts b above a, so return a > b floats the smallest value to the top (Min-Heap).',
      },
    ],
    hwTitle: 'HW02 Part 2: Heapify & Restaurant FoodOrder Priority Queue',
    hwScenario: 'Implement MaxHeapify / buildMinHeap and use a custom FoodOrder comparator with priority_queue.',
    hwPitfall: 'Inserting a single new element should call O(log n) heapifyUp, not O(n) buildMaxHeap every time!',
    hwPrompt: 'Which two heaps maintain a streaming Running Median in O(log n) per insert?',
    hwOptions: [
      'Two Max-Heaps',
      'Lower half in a Max-Heap and upper half in a Min-Heap, balanced within size difference <= 1',
      'Two Min-Heaps',
      'A stack and a queue',
    ],
    hwExplanation: 'The Max-Heap top holds the max of the lower half and the Min-Heap top holds the min of the upper half — O(1) median lookup!',
    examTitle: 'Unit 3 Quiz (Heaps & Priority Queues)',
    examQuestions: [
      {
        prompt: 'What is the array after one ExtractMax on Max-Heap [90, 70, 80, 30, 50, 20]?',
        options: ['[80, 70, 20, 30, 50]', '[70, 50, 80, 30, 20]', '[80, 70, 50, 30, 20]', '[70, 80, 30, 50, 20]'],
        explanation: 'Move 20 to root → [20, 70, 80, 30, 50], swap 20 with larger child 80 → [80, 70, 20, 30, 50].',
      },
      {
        prompt: 'What are the worst-case time and extra space complexities of HeapSort?',
        options: ['O(n²), O(1)', 'O(n log n), O(n)', 'O(n log n), O(1)', 'O(n), O(log n)'],
        explanation: 'HeapSort guarantees O(n log n) worst-case time and O(1) in-place extra space.',
      },
    ],
  },
  '61-u4': {
    title: 'B-Trees (Order-3 Split/Delete) & STL Maps / Multimaps',
    summary: 'Conquer balanced multiway B-Trees (Loose Insertion, fix_excess, Loose Removal, fix_shortage, Rule 6) and master STL map/multimap exam traps.',
    keyTakeaways: [
      'B-Tree Rules (MINIMUM=1, MAXIMUM=2 / Order 3): non-root nodes hold 1–2 keys; ALL leaves must be at the exact same depth (Rule 6)!',
      'Loose Insertion allows temporary 3 keys, then fix_excess promotes the middle key and splits; root split grows tree height +1.',
      'Loose Removal allows temporary 0 keys, then fix_shortage borrows from a rich sibling (rotation) or merges with parent key; empty root shrinks height -1.',
      'std::map::operator[] silently inserts a default value if the key is missing! Use find(k) != end() to check membership.',
      'std::multimap disables operator[]; use equal_range(key) returning half-open [first, second) to iterate all duplicates.',
    ],
    mikeNotes: [
      'Mike hand-drew the entire Order-3 insertion of F, D, B, A, C, E and reverse deletion in HW03/B-TREES.jpg.',
      'Our B-Tree Balance Court directly recreates Mike’s Exam 2 Delete-35 Rule 6 trap so you never break uniform leaf depth!',
      'HW03 Ross Grading Papers pairs map<string, int> (sum per student) with multimap<int, string> (sort by score allowing ties).',
    ],
    practiceQuestions: [
      {
        prompt: 'For empty map<string, int> m; after m["Ross"] = 90; if (m["Joey"] == 0) {}, what is m.size()?',
        options: ['1', '2', '0', 'Compile error'],
        explanation: 'Evaluating m["Joey"] silently inserts {"Joey", 0}, bumping size to 2!',
        mikeTip: 'Mike marked this exact trap in output3.cpp!',
      },
      {
        prompt: 'In an Order-3 B-Tree (max 2 keys), when a node temporarily overflows to [A, B, C], what does fix_excess do?',
        options: [
          'Drops A and keeps [B, C]',
          'Promotes middle key B to the parent and splits into left [A] and right [C]',
          'Moves C into the right sibling',
          'Rejects the insert',
        ],
        explanation: 'Middle key promotes upward and the remaining keys split evenly; cascading to the root increases height by 1.',
      },
    ],
    labTitle: 'B-Tree Hand-Trace & Multimap equal_range Lab',
    labDescription: 'Follow Mike’s handwritten B-TREES.jpg and clarify [first, second) half-open iterators.',
    labSteps: [
      {
        title: 'Step 1 · Guard Rule 6 Above All Else',
        instruction: 'Tree height only changes uniformly at the root (root split +1 or root merge -1), never unevenly at leaves.',
      },
      {
        title: 'Step 2 · Iterate Half-Open [first, second)',
        instruction: 'range.second points ONE PAST the last matching element, so loop while it != range.second.',
      },
    ],
    hwTitle: 'HW03: Order-3 B-Trees & Ross’s Grading System',
    hwScenario: 'Accumulate multiple submissions per student and output everyone sorted ascending by total score (ties allowed).',
    hwPitfall: 'Using std::map<int, string> keyed by score would overwrite students who tie — use multimap<int, string> instead!',
    hwPrompt: 'Why combine map<string, int> with multimap<int, string> instead of a single map<int, string>?',
    hwOptions: [
      'map cannot store string values',
      'Students need unique keys to sum scores (map), whereas scores can tie across students (multimap)',
      'multimap has O(1) lookup',
      'C++ forbids updating map values',
    ],
    hwExplanation: 'Unique student names map cleanly to totals, then multimap sorts by score while preserving ties.',
    examTitle: 'Quiz 2 Mock (B-Trees & Map/Multimap)',
    examQuestions: [
      {
        prompt: 'For multimap<int, string> mm = {{1,"A"}, {1,"B"}, {2,"C"}};, what does mm.equal_range(1).second point to?',
        options: ['(1, "B")', '(2, "C")', '(1, "A")', 'mm.end()'],
        explanation: 'Half-open [first, second) places second on the first element strictly greater than 1: (2, "C").',
      },
      {
        prompt: 'What is the difference between mm.erase(1) and mm.erase(mm.find(1)) on a multimap?',
        options: [
          'Identical — both erase one entry',
          'mm.erase(1) erases ALL entries with key 1; mm.erase(mm.find(1)) erases ONLY the single found entry!',
          'The iterator version erases all',
          'multimap has no erase(key)',
        ],
        explanation: 'Erasing by key removes every duplicate for that key; pass a single iterator to delete just one.',
      },
    ],
  },
  '61-u5': {
    title: 'Searching, Hashing, 5 Sorting Algorithms & Dijkstra (Exam 2)',
    summary: 'Exam 2 sprint: Binary Search variants, Linear Probing clustering vs Double Hashing, all 5 Sorting algorithms + $5 cost, and Dijkstra shortest paths.',
    keyTakeaways: [
      'Linear Probing suffers from primary clustering; Double Hashing uses h2(k) per-key step sizes to break up clusters.',
      'Sorting summary: Selection/Insertion O(n²); Merge O(n log n) & O(n) space; Quick avg O(n log n) / worst O(n²); Heap O(n log n) & O(1) space.',
      'Class QuickSort partition: pivot = data[0], advance tbi (> pivot) and decrement tsi (<= pivot), then swap(data[0], data[tsi]).',
      'Dijkstra greedily relaxes neighbors from the closest unvisited node (requires non-negative edge weights).',
    ],
    mikeNotes: [
      'Quiz 3 Q4 $5 Insertion Sort: only charge $5 when an element actually shifts or gets placed into a different index (j + 1 != i).',
      'Mike wrote GRAPHS on the Exam 2 Review cover so Dijkstra wouldn’t be overlooked!',
    ],
    practiceQuestions: [
      {
        prompt: 'What key weakness of Linear Probing does Double Hashing (h1(k) + i * h2(k)) directly mitigate?',
        options: [
          'Eliminates all hash collisions completely',
          'Primary Clustering (long contiguous chains of occupied slots)',
          'Removes the need for table capacity',
          'Guarantees O(1) worst-case lookup',
        ],
        explanation: 'Different keys jump with different step sizes h2(k), scattering probes instead of piling into contiguous clusters.',
      },
      {
        prompt: 'What is the runtime of QuickSort (choosing pivot = data[0]) on an already-sorted array?',
        options: ['O(n)', 'O(n log n)', 'O(n²)', 'O(log n)'],
        explanation: 'Every partition splits 0 vs n-1 elements, causing recursion depth n and O(n²) work.',
      },
    ],
    labTitle: '5-Sort Trace & Hashing Collision Lab',
    labDescription: 'Compare all 5 sorting algorithms step-by-step and trace Friends Double Hashing.',
    labSteps: [
      {
        title: 'Step 1 · Selection Sort vs Insertion Sort',
        instruction: 'Selection finds the minimum and swaps once per pass; Insertion shifts elements right and runs near O(n) on nearly-sorted data.',
      },
      {
        title: 'Step 2 · QuickSort Final Pivot Swap',
        instruction: 'Once tbi > tsi, tsi points to the last element <= pivot — swap data[0] with data[tsi].',
      },
    ],
    hwTitle: 'HW04: Find Joey, N Closest Elements & $5 Insertion Sort',
    hwScenario: 'Locate X with Binary Search and expand two pointers in O(log n + k) to find the N closest values.',
    hwPitfall: 'Compute mid = left + (right - left) / 2 to avoid signed integer overflow on large indices.',
    hwPrompt: 'Using $5 per array write (shift or placement when j+1 != i), what is the total Insertion Sort cost for [2, 5, 3]?',
    hwOptions: ['$0', '$5', '$10', '$15'],
    hwExplanation: 'i=1 (5) stays put ($0). i=2 (3) shifts 5 right (+$5) and places 3 at index 1 (+$5) = $10.',
    examTitle: 'CSCI 61 Exam 2 Comprehensive Mock',
    examQuestions: [
      {
        prompt: 'Which sorting algorithms guarantee O(n log n) even in the WORST case?',
        options: ['Quick Sort (first-element pivot)', 'Insertion Sort', 'Merge Sort and Heap Sort', 'Selection Sort'],
        explanation: 'Both Merge Sort and Heap Sort maintain strict O(n log n) worst-case complexity.',
      },
      {
        prompt: 'Which precondition is REQUIRED for Dijkstra’s shortest path algorithm to be guaranteed correct?',
        options: ['Graph must be undirected', 'All edge weights must be non-negative (w >= 0)', 'Graph must be a tree', 'Must use an adjacency matrix'],
        explanation: 'Negative weights can make a later longer path cheaper than an already finalized node, breaking Dijkstra’s greedy invariant.',
      },
      {
        prompt: 'With h(k) = k % 7 and Linear Probing, inserting 10, 17, 24 places 24 at which index?',
        options: ['3', '4', '5', '6'],
        explanation: '10→3, 17 collides at 3→4, 24 collides at 3,4→lands at 5.',
      },
    ],
  },
  '62-u1': {
    title: 'Good Code, Social Network Graphs (BFS/DFS) & Dev Tooling',
    summary: 'Kick off the 148-user Social Network! Master BFS shortest paths & friend recommendations, DFS components & 3-color cycle detection/TopoSort, plus Linux, Makefiles, and Git.',
    keyTakeaways: [
      'Adjacency list vector<set<int>> auto-deduplicates and stays sorted; both BFS and DFS run in O(n + m).',
      'BFS (Queue FIFO) guarantees shortest unweighted paths — always mark visited ON ENQUEUE to avoid duplicate queue blowup.',
      'Directed cycle detection requires 3 colors (0 unvisited / 1 on recursion stack / 2 finished); only edges to state 1 are cycles.',
      'Makefiles enable incremental compilation with -c object files and automatic variables $@ (target), $^ (all deps), $< (first dep).',
    ],
    mikeNotes: [
      'Mike annotated HW1_副本/network.cpp with 34 notes, solved 4 LeetCode graph Extra Credits, and rewrote Midterm Q3 3-color findCycle.',
    ],
    practiceQuestions: [
      {
        prompt: 'In BFS, why must we mark a node visited when PUSHING it into the queue rather than when POPPING it?',
        options: [
          'No difference in queue size',
          'Waiting until pop lets multiple same-level neighbors enqueue the same next-level node repeatedly',
          'C++ queue forbids modifying arrays after pop',
          'Saves one bool variable',
        ],
        explanation: 'Marking on enqueue ensures each vertex enters the queue at most once, preserving O(n + m).',
        mikeTip: 'Step through BFS/DFS live on Mike’s real users.txt graph in World 62-01!',
      },
      {
        prompt: 'In Makefile rule "app: main.o network.o" with command "$(CXX) -o $@ $^", what do $@ and $^ expand to?',
        options: [
          '$@ = main.o, $^ = app',
          '$@ = app, $^ = main.o network.o',
          '$@ = main.o network.o, $^ = main.o',
          '$@ = g++, $^ = -Wall',
        ],
        explanation: '$@ is the target (app), $^ is all prerequisites (main.o network.o), and $< is the first prerequisite.',
      },
    ],
    labTitle: 'MiniLabs 2–4: Linux, Makefiles & Git Merge Conflicts',
    labDescription: 'Practice CLI navigation, incremental Makefile dependency graphs, and manually resolving Git merge conflicts.',
    labSteps: [
      {
        title: 'Step 1 · Incremental Compilation Power',
        instruction: 'Editing only user.cpp (no .h changes) rebuilds ONLY user.o and re-links — main.o and network.o are reused!',
      },
      {
        title: 'Step 2 · Resolving Git Conflict Markers',
        instruction: 'Delete <<<<<<<, =======, >>>>>>> markers, keep the desired code, then git add and git commit.',
      },
    ],
    hwTitle: 'HW1 & HW2: Social Network Engine (shortestPath / suggestFriends / groups)',
    hwScenario: 'Implement shortest friend chain, 2-hop mutual-friend scoring, and connected components on 148 real users.',
    hwPitfall: 'suggestFriends only scores non-friends at exact distance 2 (not self, not existing friends).',
    hwPrompt: 'How do you find ALL disconnected communities (HW2 groups()) in a social graph?',
    hwOptions: [
      'Run one BFS starting at user 0',
      'Loop over all users 0..n-1 and launch a DFS/BFS from each unvisited user to collect each component',
      'Sort the adjacency list',
      'Run Dijkstra',
    ],
    hwExplanation: 'An outer loop across every unvisited vertex discovers every isolated connected component.',
    examTitle: 'Quiz 1 Mock (Makefiles & Graph Traversals)',
    examQuestions: [
      {
        prompt: 'What is the time complexity of full BFS on an adjacency-list graph with n vertices and m edges?',
        options: ['O(n²)', 'O(n + m)', 'O(n * m)', 'O(log n)'],
        explanation: 'Each vertex is queued once O(n) and each edge inspected at most twice O(m) → O(n + m).',
      },
      {
        prompt: 'Why does a simple 2-state visited[] fail to detect cycles in a directed graph like A→B, A→C, B→C (acyclic)?',
        options: [
          'C gets visited via A→B→C and then seen again via A→C, falsely flagging a cross/forward edge as a cycle!',
          'C++ cannot represent directed graphs',
          '2-state DFS cannot reach B',
          '2-state DFS actually works for directed graphs',
        ],
        explanation: 'Only edges pointing to a vertex currently ON the active recursion stack (color 1) form a directed cycle.',
      },
    ],
  },
  '62-u2': {
    title: 'Inheritance, Polymorphism, Object Slicing & Midterm',
    summary: 'Master virtual dispatch (vtable), Object Slicing, pure virtual abstract classes (Shape / Sortable<T>), HW3 Posts, and Midterm Coffee Shop scheduling.',
    keyTakeaways: [
      'Object Slicing: storing Derived by value in vector<Base> slices off all Derived fields! Store pointers (vector<Base*>) instead.',
      'Without virtual, base pointers use static binding (always calling Base::method). Add virtual for runtime vtable dispatch.',
      'Classes with any pure virtual function (= 0) are Abstract Classes and cannot be instantiated directly.',
      'Upcasting (Animal* a = new Cat()) is valid; raw downcasting (Cat* c = new Animal()) is illegal.',
    ],
    mikeNotes: [
      'Mike annotated item.cpp to dig into polymorphic sorting beyond lecture and rewrote Midterm Q4 Coffee Shop scheduling with 60 lines of notes.',
    ],
    practiceQuestions: [
      {
        prompt: 'If Post::toString() forgets virtual while IncomingPost overrides it, what does Post* p = new IncomingPost(...); p->toString(); call?',
        options: [
          'IncomingPost::toString()',
          'Post::toString() (static binding by pointer type!)',
          'Compile error',
          'Runtime crash',
        ],
        explanation: 'C++ defaults to static dispatch. Only virtual methods dispatch dynamically through the heap object’s vtable.',
        mikeTip: 'Inspect this live in World 62-02 Object Slicing X-Ray!',
      },
      {
        prompt: 'If Shape declares pure virtual double area() = 0;, which line FAILS to compile?',
        options: ['Shape* s = new Rectangle(3, 4);', 'vector<Shape*> shapes;', 'Shape s;', 'void printArea(Shape& s);'],
        explanation: 'Abstract classes cannot be instantiated directly (Shape s;), though pointers and references to them are valid.',
      },
    ],
    labTitle: 'Polymorphism Clinic: Midterm Coffee Shop Scheduling',
    labDescription: 'Review Employee / MinorEmployee virtual dispatch, virtual destructors, and override.',
    labSteps: [
      {
        title: 'Step 1 · Always Give Polymorphic Bases a Virtual Destructor',
        instruction: 'Without virtual ~Post(), deleting a Derived object through a Base* skips the Derived destructor.',
      },
      {
        title: 'Step 2 · Use override on Derived Methods',
        instruction: 'override asks the compiler to catch accidental signature mismatches like a missing const.',
      },
    ],
    hwTitle: 'HW3: Polymorphic Posts (Post & IncomingPost)',
    hwScenario: 'Store mixed Post* and IncomingPost* in vector<Post*> messages_ and filter private incoming posts via virtual methods.',
    hwPitfall: 'Storing vector<Post> by value slices off IncomingPost’s author_ and isPublic_ fields immediately!',
    hwPrompt: 'Which base methods on Post MUST be virtual so the loop filters private incoming posts and formats them properly?',
    hwOptions: [
      'Only the constructor',
      'Both getIsPublic() and toString() must be virtual',
      'Neither — pointers always dispatch dynamically',
      'Only getMessageId()',
    ],
    hwExplanation: 'Both getIsPublic() and toString() differ between Post and IncomingPost, so both require virtual.',
    examTitle: 'CSCI 62 Midterm Mock',
    examQuestions: [
      {
        prompt: 'Pushing a MinorEmployee into vector<Employee> staff causes what bug?',
        options: [
          'Preserves MinorEmployee rules cleanly',
          'Object Slicing strips MinorEmployee overrides, breaking minor shift hour restrictions!',
          'Compile error',
          'Throws runtime exception',
        ],
        explanation: 'By-value vector<Employee> slices off derived subobjects; use vector<Employee*> instead.',
      },
      {
        prompt: 'Can a derived class directly access a base class’s private member variables?',
        options: [
          'Yes, always',
          'No — private members stay hidden even from subclasses; use protected or public getters/constructors',
          'Yes under public inheritance',
          'Only inside virtual functions',
        ],
        explanation: 'private is strictly scoped to the base class itself; use protected if subclasses need direct access.',
      },
    ],
  },
  '62-u3': {
    title: 'Qt GUI, MVC Architecture, SDLC & Social Network Capstone',
    summary: 'Upgrade the CLI Social Network into a Qt desktop app (now including Mike’s standalone SocialNetworkWindow & ClickGameWindow Qt projects!) with strict MVC separation.',
    keyTakeaways: [
      'Golden Rule of MVC: Model (Network/User/Post) must NEVER know about or include View (.ui) or Controller (SocialNetworkWindow)!',
      'Qt Signals & Slots: wire interactions explicitly with connect(ui->btn, &QPushButton::clicked, this, &MyWindow::slot).',
      'SDLC stages: Requirements (Personas/Scenarios) → Design (MVP/UML) → Implementation → Testing & Code Review.',
      'Real engineering gotcha: Qt Creator’s Working Directory often defaults to build/, breaking relative paths to users.txt!',
    ],
    mikeNotes: [
      'Now includes Mike’s standalone /Users/mike/SocialNetworkWindow and Week 5 ClickGameWindow Qt Creator projects!',
      'In HW8 Reflection.docx Mike documented the classic Working Directory bug that blocked login despite bug-free C++ code.',
    ],
    practiceQuestions: [
      {
        prompt: 'Which change violates the Golden Rule of MVC in the Qt Social Network?',
        options: [
          'SocialNetworkWindow calls network.suggestFriends(id) and displays results in a QTableWidget',
          'Network::addPost() includes "ui_socialnetworkwindow.h" and directly updates a Qt button label',
          'Adjusting button geometry in socialnetworkwindow.ui',
          'Writing CLI unit tests for Network',
        ],
        explanation: 'The Model must remain 100% UI-agnostic so it works identically in CLI tests and Qt GUI.',
      },
      {
        prompt: 'What is the proper engineering workflow for an MVP (Minimum Viable Product)?',
        options: [
          'Skip design and code randomly',
          'Design the overall architecture first, build & verify the smallest usable core, then iterate incrementally',
          'Code every stretch feature before running once',
          'Draw slides without coding',
        ],
        explanation: 'MVP combines upfront architectural clarity with fast, incremental verified milestones.',
      },
    ],
    labTitle: 'MiniLabs 5 & 6: ClickGameWindow Qt App & Code Review',
    labDescription: 'Explore Mike’s real ClickGameWindow Qt project (Counter model + connect() signal/slot) and SocialNetworkWindow.',
    labSteps: [
      {
        title: 'Step 1 · Bridging QString and std::string',
        instruction: 'Use QString::fromStdString() and .toStdString() when crossing between Qt widgets and your C++ Model.',
      },
      {
        title: 'Step 2 · Always Check if (!fin.is_open())',
        instruction: 'If users.txt fails to load in Qt Creator, check Project → Run → Working Directory immediately!',
      },
    ],
    hwTitle: 'HW4–HW5 & HW8: Qt Social Network Capstone (Search & Mutual Friends)',
    hwScenario: 'Add substring searchUsers(keyword) and set-intersection getMutualFriends(id1, id2) to the Qt desktop app.',
    hwPitfall: 'Watch widget hide()/show() page transitions and IDE Working Directory relative file paths.',
    hwPrompt: 'If user 1 has k1 friends and user 2’s friends are in std::set<int> of size k2, what is the runtime of getMutualFriends?',
    hwOptions: ['O(k1 * k2)', 'O(k1 log k2)', 'O(1)', 'O(n²)'],
    hwExplanation: 'Looping k1 times with O(log k2) std::set::count lookups takes O(k1 log k2).',
    examTitle: 'Quiz 2 Mock (SDLC, MVC, UML & Qt)',
    examQuestions: [
      {
        prompt: 'In a UML Class Diagram, what does a solid line with a hollow triangular arrowhead (A ──▷ B) represent?',
        options: ['A owns a pointer to B', 'A inherits from B (A is-a B)', 'A calls B', 'A is a friend of B'],
        explanation: 'Solid line with hollow triangle denotes Inheritance / Generalization.',
      },
      {
        prompt: 'How do Testing and Code Review complement each other?',
        options: [
          'Testing checks style; Code Review checks runtime',
          'Testing verifies runtime behavior on inputs; Code Review catches readability, maintainability, and design flaws by human inspection',
          'Unit tests replace Code Review',
          'They are identical',
        ],
        explanation: 'Tests prove code works on cases; Code Review ensures clean architecture and catches subtle edge/design issues.',
      },
    ],
  },
  '62-u4': {
    title: 'Data Science, ML Classifiers & AI Ethics',
    summary: 'Step into Python & scikit-learn: clean Twitter Bot data, compare Linear Classifiers vs Axis-Aligned Decision Trees on X₁+X₂>1, and debate Confusion Matrix metrics & AI Fairness.',
    keyTakeaways: [
      'Pipeline: Collection → Cleaning (drop/dropna/imputation) → Visualization → Feature Engineering (Bag-of-Words) → Evaluation → Ethics.',
      'Decision Trees only make axis-aligned single-feature splits — approximating diagonal X₁+X₂>1 causes exponential leaf blowup in high dimensions (Curse of Dimensionality).',
      'On imbalanced datasets, Accuracy lies! Always inspect Confusion Matrix, Precision, Recall, and F1.',
      'COMPAS fairness debate: mathematical fairness metrics (FPR/FNR/Precision parity) often conflict when base rates differ.',
    ],
    mikeNotes: [
      'Mike earned HW6 Extra Credit by proving Decision Tree leaf count grows as C(d, (d-1)/2) ≈ 2^d / sqrt(d) on d ≥ 101 boolean hypercubes!',
    ],
    practiceQuestions: [
      {
        prompt: 'In cancer screening, missing a sick patient (FN) is far costlier than a false alarm (FP). Which metric should we prioritize?',
        options: ['Specificity', 'Recall = TP / (TP + FN)', 'Accuracy only', 'Fewer features'],
        explanation: 'High Recall minimizes False Negatives (missed real cases).',
      },
      {
        prompt: 'Why does LogisticRegression beat max_depth=2 DecisionTree on the diagonal boundary X₁ + X₂ > 1?',
        options: [
          'Decision trees cannot handle floats',
          'Decision trees can only cut horizontally/vertically (axis-aligned staircase), whereas linear models draw a single diagonal line',
          'LogisticRegression uses deep learning',
          'Too few training points',
        ],
        explanation: 'Try dragging both boundaries yourself in World 62-02 2D ML Playground!',
      },
    ],
    labTitle: 'Jupyter Pipeline & Curse of Dimensionality',
    labDescription: 'Read Mike’s HW6 Twitter Bot Jupyter Notebook and Extra Credit proof.',
    labSteps: [
      {
        title: 'Step 1 · Always Shuffle in train_test_split',
        instruction: 'Splitting sorted data without shuffling puts all class-1 rows in train and all class-0 rows in test!',
      },
      {
        title: 'Step 2 · De-anonymization Privacy Risk',
        instruction: 'Just DOB + gender + 5-digit ZIP uniquely identifies ~87% of the US population — removing names is not enough!',
      },
    ],
    hwTitle: 'HW6: Twitter Bot Detection & Linear vs Tree Duel',
    hwScenario: 'Engineer Bag-of-Words features on clean_data.csv and evaluate DecisionTree vs LogisticRegression.',
    hwPitfall: 'Unbounded Decision Trees reach 100% training accuracy by memorizing noise (Overfitting).',
    hwPrompt: 'On a dataset with 95% humans and 5% bots, a dummy classifier predicting "human" for everyone gets what Accuracy and Recall?',
    hwOptions: ['95% Accuracy, 95% Recall', '95% Accuracy, 0% Recall', '5% Accuracy, 100% Recall', '50% Accuracy, 50% Recall'],
    hwExplanation: 'TP = 0 bots caught, so Recall = 0% despite a deceptive 95% Accuracy!',
    examTitle: 'Unit 4 Quiz (ML Classification, Metrics & Ethics)',
    examQuestions: [
      {
        prompt: 'Given TP = 40, FP = 10, FN = 10, TN = 40, what are Precision and Recall?',
        options: ['Precision 80%, Recall 80%', 'Precision 40%, Recall 40%', 'Precision 90%, Recall 80%', 'Precision 80%, Recall 50%'],
        explanation: 'Precision = 40/(40+10) = 80%; Recall = 40/(40+10) = 80%.',
      },
      {
        prompt: 'Which task is Unsupervised Learning?',
        options: ['Predicting tomorrow’s rain', 'Spam classification from labeled emails', 'Grouping unlabeled shoppers with K-Means clustering', 'House price regression'],
        explanation: 'K-Means clustering operates without labeled targets.',
      },
    ],
  },
  '62-u5': {
    title: 'Stack Frames, Buffer Overflow Exploits, RSA & Final',
    summary: 'Full-circle capstone! Revisit CSCI 60’s stack frames with lldb, execute all 3 HW7 Buffer Overflow attacks (+ Canary/ASLR defenses), and factor RSA to reveal easter egg 42!',
    keyTakeaways: [
      'Stack frames grow toward lower addresses: Return Address and PFP sit ABOVE local buffers at higher addresses.',
      'Unsafe gets()/strcpy() writes past char password[16] upward into auth_flag and Return Address.',
      'Little-Endian: 64-bit address 0x0000000100000498 is stored LSB-first as 98 04 00 00 01 00 00 00.',
      'Defenses: Stack Canaries (detect return-address overwrite), NX (non-executable stack), ASLR (randomized addresses).',
      'RSA encrypts with public (n, e): c = m^e mod n; decrypts with private d: m = c^d mod n (relying on factoring n = p*q).',
    ],
    mikeNotes: [
      'Mike solved HW7 Part 1 Problem 3 Extra Credit on Apple Silicon with lldb and factored 8876044532898802067 to decrypt 4242424242424242424!',
    ],
    practiceQuestions: [
      {
        prompt: 'char password[16] sits directly below int auth_flag = 0;. Typing 17 "A"s (ASCII 0x41 = 65) into gets(password) sets auth_flag to:',
        options: ['0', '1', '65', '17'],
        explanation: 'The first 16 A’s fill password[0..15]; the 17th A (0x41 = 65) spills into auth_flag’s lowest byte, bypassing authentication!',
        mikeTip: 'Try injecting 17 A’s and hex 0x01 live in World 62-03 Hacker Lab!',
      },
      {
        prompt: 'In HTTPS banking with RSA, which key does Alice use to encrypt her password before sending it to the Bank?',
        options: [
          'Alice’s public key',
          'The Bank’s public key (so only the Bank’s private key can decrypt it!)',
          'The Bank’s private key',
          'Alice’s private key',
        ],
        explanation: 'Encrypt with the recipient’s PUBLIC key so only the recipient holding the matching PRIVATE key can decrypt.',
      },
    ],
    labTitle: 'Debugger Minilab: Inspecting Stack Hex with lldb',
    labDescription: 'Compile with -g, set breakpoints, and dump raw Little-Endian memory bytes with x/24xb.',
    labSteps: [
      {
        title: 'Step 1 · Measure Offsets with p &password and p granted',
        instruction: 'Use lldb to find the exact distance from password[0] up to the saved Return Address.',
      },
      {
        title: 'Step 2 · Pipe Little-Endian Payload via hex2raw',
        instruction: 'Reverse address bytes LSB-first (98 04 00 00 01 00 00 00) and pipe ./hex2raw < bytes3.txt > attack.txt.',
      },
    ],
    hwTitle: 'HW7 Parts 1 & 2: Buffer Overflow Triple Strike & RSA 42',
    hwScenario: 'Overflow auth_flag → bypass assert with raw 0x01 → hijack Return Address to granted(), then crack 19-digit RSA.',
    hwPitfall: 'Typing character "1" writes ASCII 0x31 (49) which trips assert(auth_flag == 0 || auth_flag == 1) — use hex2raw for raw byte 0x01!',
    hwPrompt: 'How does a Stack Canary stop a Return Address overwrite attack?',
    hwOptions: [
      'Attack still succeeds',
      'Overflowing up to Return Address inevitably corrupts the Canary in between; the epilogue detects the mismatch and aborts before ret!',
      'Auto-corrects the password',
      'Only protects the heap',
    ],
    hwExplanation: 'Contiguous buffer overflow cannot reach the Return Address without trampling the Canary guard value.',
    examTitle: 'CSCI 62 Final Comprehensive Exam',
    examQuestions: [
      {
        prompt: 'Calling strcpy(buff, "Hello") into char buff[4] writes how many bytes?',
        options: ['4 bytes (safe)', '5 bytes (1 byte over)', '6 bytes (5 chars + null terminator \\0 → 2 bytes overflow!)', 'Truncates safely to 4'],
        explanation: 'C strings always include a trailing \\0 byte, so "Hello" writes 6 bytes into a 4-byte buffer.',
      },
      {
        prompt: 'Which cipher is mathematically proven to achieve Perfect Secrecy (information-theoretically unbreakable)?',
        options: ['Caesar Cipher', 'One-Time Pad (truly random, same length as message, never reused)', 'Short-key Vigenère', '64-bit RSA'],
        explanation: 'One-Time Pad is provably unbreakable, though securely distributing truly random non-reused keys is impractical.',
      },
      {
        prompt: 'Which defense randomizes stack, heap, and code addresses on every run to break hardcoded return-address exploits?',
        options: ['BFS', 'ASLR (Address Space Layout Randomization)', 'MVC', 'Rule of Three'],
        explanation: 'ASLR moves granted() and the stack to unpredictable addresses on every execution.',
      },
    ],
  },
};
