import React, { useState } from 'react';
import { CheckCircle2, Play, RotateCcw, Users } from 'lucide-react';
import { useProgress } from '../../store/progress';
import { useTheme } from '../../store/theme';

interface UserNode {
  id: number;
  name: string;
  x: number;
  y: number;
  friends: number[];
}

// Authentic subgraph modeled on Mike's CSCI 62 HW2/HW8 users.txt
const SOCIAL_NODES: UserNode[] = [
  { id: 0, name: 'Aled Montes', x: 75, y: 130, friends: [1, 2] },
  { id: 1, name: 'Sandhya Krish', x: 205, y: 55, friends: [0, 3, 4] },
  { id: 2, name: 'Haileigh', x: 205, y: 205, friends: [0, 4, 5] },
  { id: 3, name: 'Maya', x: 345, y: 55, friends: [1, 6] },
  { id: 4, name: 'Lilly Flynn', x: 345, y: 145, friends: [1, 2, 6] },
  { id: 5, name: 'Ben', x: 345, y: 230, friends: [2] },
  { id: 6, name: 'Yuheng', x: 465, y: 105, friends: [3, 4] },
];

const EDGES: Array<[number, number]> = [
  [0, 1],
  [0, 2],
  [1, 3],
  [1, 4],
  [2, 4],
  [2, 5],
  [3, 6],
  [4, 6],
];

export const World62GraphRadarLab: React.FC = () => {
  const [tab, setTab] = useState<'bfs' | 'cycle'>('bfs');
  const { recordGameLabDone } = useProgress();
  const { theme } = useTheme();
  const isLight = theme === 'light';

  // Stage 1: BFS / DFS & suggestFriends
  const [algo, setAlgo] = useState<'bfs' | 'dfs'>('bfs');
  const [frontier, setFrontier] = useState<number[]>([0]);
  const [visited, setVisited] = useState<number[]>([0]);
  const [processed, setProcessed] = useState<number[]>([]);
  const [dist, setDist] = useState<Record<number, number>>({ 0: 0 });
  const [suggestPick, setSuggestPick] = useState<number | null>(null);
  const [graphMsg, setGraphMsg] = useState(
    '从 0: Aled Montes 出发！点击「单步推进」观察 Queue(BFS) 与 Stack(DFS) 的探索顺序差异，并在图中选出 Aled 的最佳 2 跳推荐好友！'
  );

  // Stage 2: Directed 3-Color Cycle Detective
  const [cycleChoice, setCycleChoice] = useState<'none' | 'dag' | 'cycle'>('none');

  const resetTraversal = (nextAlgo = algo) => {
    setAlgo(nextAlgo);
    setFrontier([0]);
    setVisited(nextAlgo === 'bfs' ? [0] : []);
    setProcessed([]);
    setDist({ 0: 0 });
    setSuggestPick(null);
    setGraphMsg(
      nextAlgo === 'bfs'
        ? 'BFS 模式（Queue FIFO）：按层向外扩张，入队即标记 visited，保证 dist[] 为无权最短跳数！'
        : 'DFS 模式（Stack LIFO）：一路向深处钻探，弹出时标记 visited！'
    );
  };

  const stepTraversal = () => {
    if (frontier.length === 0) return;

    if (algo === 'bfs') {
      const cur = frontier[0];
      const rest = frontier.slice(1);
      const node = SOCIAL_NODES[cur];
      const nextVisited = [...visited];
      const nextDist = { ...dist };
      const newlyAdded: number[] = [];

      for (const nb of node.friends) {
        if (!nextVisited.includes(nb)) {
          nextVisited.push(nb); // BFS marks visited ON ENQUEUE!
          nextDist[nb] = (dist[cur] ?? 0) + 1;
          rest.push(nb);
          newlyAdded.push(nb);
        }
      }
      setFrontier(rest);
      setVisited(nextVisited);
      setProcessed((p) => [...p, cur]);
      setDist(nextDist);
      setGraphMsg(
        `BFS 弹出 ${cur}: ${node.name}（dist=${dist[cur]}），新发现并立刻入队标记 visited：[${
          newlyAdded.map((id) => SOCIAL_NODES[id].name).join(', ') || '无新邻居'
        }]`
      );
      return;
    }

    // Proper Iterative DFS: pop until unvisited node found, mark visited ON POP
    const rest = [...frontier];
    let cur: number | undefined;
    while (rest.length > 0) {
      const cand = rest.pop()!;
      if (!visited.includes(cand)) {
        cur = cand;
        break;
      }
    }
    if (cur === undefined) {
      setFrontier([]);
      setGraphMsg('DFS 栈内剩余节点均已访问，遍历结束！');
      return;
    }

    const node = SOCIAL_NODES[cur];
    const nextVisited = [...visited, cur];
    const nextDist = { ...dist };
    const pushed: number[] = [];
    for (const nb of [...node.friends].reverse()) {
      if (!nextVisited.includes(nb)) {
        if (nextDist[nb] === undefined) nextDist[nb] = (dist[cur] ?? 0) + 1;
        rest.push(nb);
        pushed.push(nb);
      }
    }
    setFrontier(rest);
    setVisited(nextVisited);
    setProcessed((p) => [...p, cur]);
    setDist(nextDist);
    setGraphMsg(
      `DFS 弹出并访问 ${cur}: ${node.name}，压栈未访问邻居：[${
        pushed.map((id) => SOCIAL_NODES[id].name).join(', ') || '无'
      }]`
    );
  };

  const handleSuggestPick = (id: number) => {
    setSuggestPick(id);
    if (id === 4) {
      setGraphMsg(
        '🏆 精准命中！4: Lilly Flynn 不是 Aled 的直接好友，且与 Aled 拥有 2 位共同好友（Sandhya & Haileigh），是 suggestFriends(0) 的最高分推荐！'
      );
      recordGameLabDone('w62-graph', 3);
    } else if (id === 0 || id === 1 || id === 2) {
      setGraphMsg('⚠️ 0 是自己，1 和 2 已经是 Aled 的直接好友了（dist=1），suggestFriends 只推荐 dist=2 的陌生人！');
    } else if (id === 3 || id === 5) {
      setGraphMsg(`ℹ️ ${SOCIAL_NODES[id].name} 确实在 2 跳处，但只有 1 个共同好友——图中还有得分更高的 2 跳人选！`);
    } else {
      setGraphMsg('⚠️ 6: Yuheng 距离 Aled 为 3 跳，没有共同好友，不符合 suggestFriends 条件！');
    }
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap gap-2">
        <button
          onClick={() => setTab('bfs')}
          className={`px-4 py-2 rounded-xl text-xs font-semibold border transition ${
            tab === 'bfs'
              ? 'bg-rose-600 border-rose-400 text-white'
              : 'bg-slate-900 border-slate-800 text-slate-300'
          }`}
        >
          1. 社交网络 BFS/DFS 雷达 & suggestFriends
        </button>
        <button
          onClick={() => setTab('cycle')}
          className={`px-4 py-2 rounded-xl text-xs font-semibold border transition ${
            tab === 'cycle'
              ? 'bg-rose-600 border-rose-400 text-white'
              : 'bg-slate-900 border-slate-800 text-slate-300'
          }`}
        >
          2. Midterm 有向图三色判环（0/1/2）
        </button>
      </div>

      {tab === 'bfs' && (
        <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex gap-2">
              <button
                onClick={() => resetTraversal('bfs')}
                className={`px-3.5 py-2 rounded-xl text-xs font-semibold border ${
                  algo === 'bfs'
                    ? 'bg-indigo-600 border-indigo-400 text-white'
                    : 'bg-slate-950 border-slate-800 text-slate-300'
                }`}
              >
                BFS（Queue FIFO）
              </button>
              <button
                onClick={() => resetTraversal('dfs')}
                className={`px-3.5 py-2 rounded-xl text-xs font-semibold border ${
                  algo === 'dfs'
                    ? 'bg-amber-600 border-amber-400 text-white'
                    : 'bg-slate-950 border-slate-800 text-slate-300'
                }`}
              >
                DFS（Stack LIFO）
              </button>
            </div>

            <div className="flex gap-2">
              <button
                onClick={stepTraversal}
                disabled={frontier.length === 0}
                className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 disabled:opacity-40 text-xs font-semibold text-white"
              >
                <Play className="w-3.5 h-3.5" /> 单步推进
              </button>
              <button
                onClick={() => resetTraversal(algo)}
                className="flex items-center gap-1 px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs text-slate-300"
              >
                <RotateCcw className="w-3.5 h-3.5" /> 重置
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
            <div className="lg:col-span-8 rounded-2xl bg-slate-950 border border-slate-800 p-4">
              <svg viewBox="0 0 540 270" className="w-full h-auto select-none">
                {EDGES.map(([u, v]) => {
                  const nu = SOCIAL_NODES[u];
                  const nv = SOCIAL_NODES[v];
                  const lit = visited.includes(u) && visited.includes(v);
                  return (
                    <line
                      key={`${u}-${v}`}
                      x1={nu.x}
                      y1={nu.y}
                      x2={nv.x}
                      y2={nv.y}
                      stroke={lit ? '#4f46e5' : isLight ? '#cbd5e1' : '#334155'}
                      strokeWidth={lit ? 2.5 : 1.5}
                    />
                  );
                })}
                {SOCIAL_NODES.map((n) => {
                  const isProc = processed.includes(n.id);
                  const isFront = frontier.includes(n.id);
                  const isPicked = suggestPick === n.id;
                  return (
                    <g
                      key={n.id}
                      onClick={() => handleSuggestPick(n.id)}
                      className="cursor-pointer"
                    >
                      <circle
                        cx={n.x}
                        cy={n.y}
                        r={24}
                        fill={
                          isPicked && n.id === 4
                            ? '#059669'
                            : isProc
                            ? isLight ? '#e0e7ff' : '#312e81'
                            : isFront
                            ? isLight ? '#fef3c7' : '#b45309'
                            : isLight ? '#ffffff' : '#1e293b'
                        }
                        stroke={
                          isPicked && n.id === 4
                            ? '#059669'
                            : isFront
                            ? '#d97706'
                            : isProc
                            ? '#4f46e5'
                            : isLight ? '#64748b' : '#475569'
                        }
                        strokeWidth={2.5}
                      />
                      <text
                        x={n.x}
                        y={n.y + 4}
                        textAnchor="middle"
                        fill={isPicked && n.id === 4 ? '#ffffff' : isLight ? '#0f172a' : '#ffffff'}
                        fontSize="13"
                        fontWeight="bold"
                        fontFamily="monospace"
                      >
                        {n.id}
                      </text>
                      <text
                        x={n.x}
                        y={n.y + 39}
                        textAnchor="middle"
                        fill={isLight ? '#334155' : '#cbd5e1'}
                        fontSize="11"
                      >
                        {n.name}
                        {dist[n.id] !== undefined ? ` (d=${dist[n.id]})` : ''}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>

            <div className="lg:col-span-4 space-y-3">
              <div className="p-4 rounded-xl bg-slate-950 border border-amber-500/35 space-y-1.5">
                <div className="text-xs font-mono text-amber-300">
                  {algo === 'bfs' ? 'Queue 队列（队头在左）' : 'Stack 栈（栈顶在右）'}
                </div>
                <div className="font-mono text-sm text-white">
                  [{frontier.map((id) => `${id}`).join(', ') || '空'}]
                </div>
              </div>

              <div className="p-4 rounded-xl bg-slate-950 border border-indigo-500/35 space-y-1.5">
                <div className="text-xs font-mono text-indigo-300">已处理序列（Processed）</div>
                <div className="font-mono text-sm text-indigo-100">
                  {processed.map((id) => `${id}`).join(' → ') || '等待推进...'}
                </div>
              </div>

              <div className="p-4 rounded-xl bg-emerald-950/25 border border-emerald-500/35 text-xs text-emerald-200 space-y-1.5">
                <div className="font-bold flex items-center gap-1.5">
                  <Users className="w-4 h-4" /> 互动挑战：点选最强推荐好友！
                </div>
                <p className="text-emerald-100/80 leading-relaxed">
                  直接点击左侧图中的节点，选出 0: Aled Montes 共同好友最多的 2 跳陌生人（HW2 suggestFriends）！
                </p>
              </div>
            </div>
          </div>

          <div
            className={`p-4 rounded-xl border text-sm flex items-center gap-2 ${
              suggestPick === 4
                ? 'bg-emerald-950/40 border-emerald-400 text-emerald-200 font-semibold'
                : 'bg-slate-950 border-slate-800 text-slate-200'
            }`}
          >
            {suggestPick === 4 && <CheckCircle2 className="w-5 h-5 shrink-0 text-emerald-400" />}
            <span>{graphMsg}</span>
          </div>
        </div>
      )}

      {/* STAGE 2: 3-Color Cycle Detective */}
      {tab === 'cycle' && (
        <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-6 space-y-5">
          <div>
            <h3 className="text-base font-bold text-white">
              有向图三色状态机（<span className="text-slate-400">0=未访问</span> ·{' '}
              <span className="text-amber-300">1=正在当前递归栈</span> ·{' '}
              <span className="text-emerald-300">2=已完成</span>）
            </h3>
            <p className="text-xs text-slate-400 mt-1">
              复盘 Mike 的 Midterm Q3 重写笔记：为什么跨支汇聚（A→B→C 且 A→C）不是环，必须用三色区分？
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <button
              onClick={() => setCycleChoice('dag')}
              className={`p-5 rounded-2xl border text-left space-y-2 transition ${
                cycleChoice === 'dag'
                  ? 'bg-emerald-950/35 border-emerald-400'
                  : 'bg-slate-950 border-slate-800 hover:border-slate-600'
              }`}
            >
              <div className="font-mono text-xs text-emerald-300">图例 A：A → B → C 且 A → C</div>
              <div className="text-sm font-bold text-white">探索 A→C 时，C 的颜色是 2（已完成）</div>
              <p className="text-xs text-slate-400">
                B→C 分支早已递归返回并将 C 标成 2，A→C 只是“汇合边”，无环（合法 DAG，可拓扑排序）！
              </p>
            </button>

            <button
              onClick={() => {
                setCycleChoice('cycle');
                recordGameLabDone('w62-graph', 3);
              }}
              className={`p-5 rounded-2xl border text-left space-y-2 transition ${
                cycleChoice === 'cycle'
                  ? 'bg-rose-950/35 border-rose-400'
                  : 'bg-slate-950 border-slate-800 hover:border-slate-600'
              }`}
            >
              <div className="font-mono text-xs text-rose-300">图例 B：A → B → C → A</div>
              <div className="text-sm font-bold text-white">探索 C→A 时，A 的颜色是 1（仍在当前栈中！）</div>
              <p className="text-xs text-slate-400">
                撞上了正在递归路径上的祖先（回边 Back Edge）→ 铁证如山的有向环，拓扑排序不存在！
              </p>
            </button>
          </div>

          {cycleChoice !== 'none' && (
            <div className="p-4 rounded-xl bg-slate-950 border border-indigo-500/40 text-sm text-indigo-100">
              {cycleChoice === 'dag'
                ? '✅ 正确直觉！如果只用 bool visited[]，看到 C 已访问就会把图例 A 误判成环；三色法里 state[v] == 2 意味着安全无环！'
                : '🚨 抓获有向环！当 DFS 遍历邻居发现 state[nb] == 1（仍在当前递归调用栈上）时，沿 parent 回溯即可还原完整环路径 A → B → C → A！'}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
