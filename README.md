# CS Quest — Interactive CS Academy & Systems Visualization Lab

> **Bilingual (EN / ZH) Interactive Computer Science Learning Platform & Offline-Capable PWA** covering **C++ OOP & Dynamic Memory**, **Data Structures & Algorithms**, and **Systems Engineering, Qt MVC, Machine Learning & Security**.

![React](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5.7-3178C6?logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-6-646CFF?logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-06B6D4?logo=tailwindcss&logoColor=white)
![PWA](https://img.shields.io/badge/PWA-Offline_Ready-10B981)

> **Live Demo (English Recruiter View):** `https://<your-vercel-url>/?lang=en` *(replace after deploying with `vercel.json`)*
> **Live Demo (Chinese View):** `https://<your-vercel-url>/`

---

## Why I Built CS Quest

Many introductory CS students struggle because courses jump straight into dense C++ pointers, recursion, balanced trees, and memory exploits without visual intuition. **CS Quest** bridges theory and implementation through a structured three-stage learning loop:

1. **Intuition & Pseudocode First (`1A`)** — 15 originally authored bilingual slide decks featuring **16 custom theme-adaptive SVG diagrams**, beginner symbol glossaries, and interactive mid-slide quick-check Q&As.
2. **Step-by-Step Live Coding (`1B`)** — 15 progressive coding studios powered by a **custom line-level LCS diff engine** that builds complete C++11 / Python programs from a blank file, highlighting newly typed lines with symbol-by-symbol explanations and simulated terminal output.
3. **Hands-On Simulators & Interview Mastery** — **15 interactive visual CS labs**, **37 curated LeetCode C++11 drills** with spoiler-free pseudocode hints & AC tracking, timed GPA-graded exams, and a nested folder-tree explorer of **684 original C++ files, Qt projects, and hand-drawn diagrams**.

---

## Interactive Labs & Curriculum Coverage

| Track | Core Topics | Interactive Simulators Built |
| :--- | :--- | :--- |
| **Track 60 · C++ & Memory** | `g++` CLI toolchain, OOP encapsulation, Stack/Heap memory, Rule of Three, templates, linked lists, custom iterators | `g++` Terminal Compiler Simulator (autocomplete + command history), Stack & Heap Orphan Memory Lab, Shallow Copy & 25% Shrink Hysteresis Sandbox, Linked List Surgeon & Dual-Track Merge Iterator |
| **Track 61 · Data Structures** | LIFO/FIFO, Shunting-Yard, Circular Queues, BSTs, Binary Heaps, Order-3 B-Trees, Sorting, Hashing, Dijkstra | Infix→Postfix & Right-Assoc `^` Yard, BST Traversal & Skew Lab, Tree↔Array Heapify & Min-Platforms Scheduler, Order-3 B-Tree Rule 6 Split Court, Sorting / Probing / Dijkstra Playground |
| **Track 62 · Systems, ML & Security** | Adjacency lists, BFS/DFS, 3-color cycle detection, virtual `vtable` polymorphism, Qt MVC, ML fairness, Stack Frames & RSA | Social Network Graph Radar (BFS/DFS/DAG), Object Slicing X-Ray & 2D ML Boundary Canvas, Buffer Overflow Stack Frame Lab (Canary/NX/ASLR) + Browser `BigInt` RSA Decryption |

---

## Engineering Highlights

- **Custom Line-Level LCS Diff Engine (`LiveCodeWalkthrough.tsx`)**: Computes Longest Common Subsequence diffs between progressive coding steps to highlight newly added non-blank lines with zero manual line-number maintenance.
- **Zero-Backend Browser Simulators**: Runs real `BigInt` modular exponentiation for RSA decryption, lexical `g++` command/linker validation with Tab autocomplete and `↑`/`↓` history, and interactive Stack Frame overflow simulation entirely client-side.
- **Accessible & Internationalized UX**:
  - Astigmatism-friendly **Eye-Care Light Theme** by default + Dark Theme toggle (with 16 theme-calibrated inline SVG diagrams).
  - Full **EN / ZH bilingual switching** plus instant **`?lang=en`** URL mode for direct English demos.
  - **macOS / Windows OS switcher** tailoring terminal commands, setup checklists, and native keyboard shortcuts (`⌘/Ctrl+/`, `Alt+1~5`, `←/→`, `Esc`).
- **Build-Time Asset Pipeline & Code Splitting**:
  - Automated static bundler (`scripts/build-public-mike-bundle.mjs`) normalizes legacy `GB18030` / `UTF-16` encodings to clean UTF-8, renders binary payloads as readable Hex Dumps, and enforces strict copyright hygiene (zero third-party slides/PDFs bundled).
  - Rollup `manualChunks` splits the production app into 8 lightweight chunks (main bundle **120 KB gzipped**), backed by a production-only Service Worker (`public/sw.js`) for offline PWA installation.

---

## Tech Stack

- **Frontend:** React 18, TypeScript 5.7, Tailwind CSS v4, Lucide Icons
- **Build & Tooling:** Vite 6, Rollup Manual Chunking, Node.js static bundling scripts
- **Deployment & PWA:** Web App Manifest (`manifest.webmanifest`), Offline Service Worker (`sw.js`), Vercel (`vercel.json`) & Cloudflare Pages (`public/_redirects`) ready

---

## Quick Start

```bash
npm install
npm run dev      # Local development server at http://localhost:5173/
npm run build    # Type-check (tsc -b) + production split build -> dist/
npm run preview  # Preview exact static production build at http://localhost:4173/
```

See [DEPLOY.md](./DEPLOY.md) for 2-minute free deployment to **Vercel** or **Cloudflare Pages**.
