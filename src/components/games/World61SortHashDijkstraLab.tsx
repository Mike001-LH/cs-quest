import React, { useState } from 'react';
import { CheckCircle2, DollarSign, Hash, Navigation, Play, RotateCcw } from 'lucide-react';
import { useProgress } from '../../store/progress';
import { useLang } from '../../store/language';
import { useTheme } from '../../store/theme';

// ---- TAB 1: Sorting Visualizer (Selection, Insertion + $5 cost, QuickSort tbi/tsi) ----
interface SortFrame {
  arr: number[];
  highlight: number[];
  sortedFrom?: number;
  noteZh: string;
  noteEn: string;
  costDelta?: number;
}

function buildInsertionFrames(initial: number[]): SortFrame[] {
  const a = [...initial];
  const frames: SortFrame[] = [
    { arr: [...a], highlight: [0], noteZh: '初始数组：i=0 已视为有序区。', noteEn: 'Initial array: index 0 is trivially sorted.' },
  ];
  for (let i = 1; i < a.length; i++) {
    const key = a[i];
    let j = i - 1;
    let moved = false;
    while (j >= 0 && a[j] > key) {
      a[j + 1] = a[j];
      moved = true;
      frames.push({
        arr: [...a],
        highlight: [j, j + 1],
        costDelta: 5,
        noteZh: `i=${i} (key=${key})：将 ${a[j]} 右移到 [${j + 1}]（+$5）`,
        noteEn: `i=${i} (key=${key}): shift ${a[j]} right to [${j + 1}] (+$5)`,
      });
      j--;
    }
    if (moved) {
      a[j + 1] = key;
      frames.push({
        arr: [...a],
        highlight: [j + 1],
        costDelta: 5,
        noteZh: `将 key=${key} 落位到 [${j + 1}]（+$5）`,
        noteEn: `Place key=${key} into [${j + 1}] (+$5)`,
      });
    } else {
      frames.push({
        arr: [...a],
        highlight: [i],
        costDelta: 0,
        noteZh: `i=${i} (key=${key}) 已就位，无需移动（$0！）`,
        noteEn: `i=${i} (key=${key}) already in place — $0 cost!`,
      });
    }
  }
  frames.push({
    arr: [...a],
    highlight: [],
    noteZh: '✅ Insertion Sort 完成！',
    noteEn: '✅ Insertion Sort complete!',
  });
  return frames;
}

function buildQuickPartitionFrames(initial: number[]): SortFrame[] {
  // Lecture 7_Sorting_3.pdf exact partition: pivot = data[0], tbi = 1, tsi = n - 1
  const a = [...initial];
  const pivot = a[0];
  let tbi = 1;
  let tsi = a.length - 1;
  const frames: SortFrame[] = [
    {
      arr: [...a],
      highlight: [0, tbi, tsi],
      noteZh: `7_Sorting_3 划分启动：pivot=data[0]=${pivot}，tbi=1，tsi=${tsi}`,
      noteEn: `7_Sorting_3 Partition start: pivot=data[0]=${pivot}, tbi=1, tsi=${tsi}`,
    },
  ];
  while (true) {
    while (tbi <= tsi && a[tbi] <= pivot) tbi++;
    while (tsi >= 1 && a[tsi] > pivot) tsi--;
    if (tbi < tsi) {
      [a[tbi], a[tsi]] = [a[tsi], a[tbi]];
      frames.push({
        arr: [...a],
        highlight: [tbi, tsi],
        noteZh: `tbi=${tbi} 与 tsi=${tsi} 尚未交错，交换 data[${tbi}] ↔ data[${tsi}]！`,
        noteEn: `tbi=${tbi} < tsi=${tsi}: swap data[${tbi}] ↔ data[${tsi}]!`,
      });
    } else {
      frames.push({
        arr: [...a],
        highlight: [0, tsi],
        noteZh: `指针交错（tbi=${tbi} > tsi=${tsi}）！跳出循环，交换 pivot data[0] 与 data[tsi=${tsi}]！`,
        noteEn: `Pointers crossed (tbi=${tbi} > tsi=${tsi})! Swap pivot data[0] with data[tsi=${tsi}]!`,
      });
      [a[0], a[tsi]] = [a[tsi], a[0]];
      frames.push({
        arr: [...a],
        highlight: [tsi],
        noteZh: `✅ Pivot ${pivot} 已永久落位到索引 ${tsi}：左侧全部 ≤ ${pivot}，右侧全部 > ${pivot}！`,
        noteEn: `✅ Pivot ${pivot} finalized at index ${tsi}: left <= ${pivot}, right > ${pivot}!`,
      });
      break;
    }
  }
  return frames;
}

// ---- TAB 2: Hashing Parking Lot (Friends names & numbers) ----
const HASH_KEYS = [14, 21, 28, 10, 17]; // 14, 21, 28 all collide at 0 mod 7!

// ---- TAB 3: Dijkstra (8_Graphs.pdf) ----
const D_NODES = [
  { id: 'A', x: 70, y: 120 },
  { id: 'B', x: 210, y: 45 },
  { id: 'C', x: 210, y: 195 },
  { id: 'D', x: 370, y: 120 },
];
const D_EDGES = [
  { u: 'A', v: 'B', w: 4 },
  { u: 'A', v: 'C', w: 1 },
  { u: 'C', v: 'B', w: 2 },
  { u: 'B', v: 'D', w: 1 },
  { u: 'C', v: 'D', w: 5 },
];

export const World61SortHashDijkstraLab: React.FC = () => {
  const { t, lang } = useLang();
  const isEn = lang === 'en';
  const { theme } = useTheme();
  const isLight = theme === 'light';
  const { recordGameLabDone } = useProgress();

  const [tab, setTab] = useState<'sort' | 'hash' | 'dijkstra'>('sort');

  // Sort state
  const [sortAlgo, setSortAlgo] = useState<'insertion' | 'quick'>('quick');
  const [frameIdx, setFrameIdx] = useState(0);
  const frames =
    sortAlgo === 'insertion'
      ? buildInsertionFrames([40, 20, 60, 10, 30])
      : buildQuickPartitionFrames([40, 20, 60, 10, 80, 30]);
  const curFrame = frames[Math.min(frameIdx, frames.length - 1)];
  const totalCost = frames.slice(0, frameIdx + 1).reduce((s, f) => s + (f.costDelta ?? 0), 0);

  // Hashing state
  const [hashMode, setHashMode] = useState<'linear' | 'double'>('linear');
  const [hashCount, setHashCount] = useState(0);
  const hashTable: Array<number | null> = Array(7).fill(null);
  let totalProbes = 0;
  for (let i = 0; i < hashCount; i++) {
    const k = HASH_KEYS[i];
    const h1 = k % 7;
    const h2 = 5 - (k % 5);
    for (let step = 0; step < 7; step++) {
      totalProbes++;
      const slot = hashMode === 'linear' ? (h1 + step) % 7 : (h1 + step * h2) % 7;
      if (hashTable[slot] === null) {
        hashTable[slot] = k;
        break;
      }
    }
  }

  // Dijkstra state
  const [dVisited, setDVisited] = useState<string[]>([]);
  const [dDist, setDDist] = useState<Record<string, number>>({ A: 0, B: Infinity, C: Infinity, D: Infinity });
  const [dMsg, setDMsg] = useState(
    t(
      '起点 A 距离为 0，其余为 ∞。每步点击「未访问且当前距离最小」的节点作为 CN 执行松弛！',
      'Start A=0, others=∞. Click the UNVISITED node with the smallest current distance to relax its neighbors!'
    )
  );
  const [dErr, setDErr] = useState(false);

  const pickDijkstraNode = (id: string) => {
    if (dVisited.includes(id)) return;
    const unvisited = D_NODES.map((n) => n.id).filter((x) => !dVisited.includes(x));
    const best = unvisited.reduce((a, b) => (dDist[a] <= dDist[b] ? a : b));
    if (id !== best) {
      setDErr(true);
      setDMsg(
        t(
          `⚠️ 贪心选错啦！当前未访问中距离最小的是 ${best} (dist=${dDist[best]})，不是 ${id}！`,
          `⚠️ Wrong greedy pick! Closest unvisited node is ${best} (dist=${dDist[best]}), not ${id}!`
        )
      );
      return;
    }
    setDErr(false);
    const nextVisited = [...dVisited, id];
    const nextDist = { ...dDist };
    const relaxed: string[] = [];
    for (const e of D_EDGES) {
      const nb = e.u === id ? e.v : e.v === id ? e.u : null;
      if (nb && !nextVisited.includes(nb)) {
        const cand = nextDist[id] + e.w;
        if (cand < nextDist[nb]) {
          nextDist[nb] = cand;
          relaxed.push(`${nb}→${cand}`);
        }
      }
    }
    setDVisited(nextVisited);
    setDDist(nextDist);
    if (nextVisited.length === D_NODES.length) {
      setDMsg(
        t(
          '🏆 Dijkstra 全部松弛完毕！A→C(1)→B(3)→D(4) 击败了直接走 A→B(4)→D(5)！已解锁 3 星徽章！',
          '🏆 Dijkstra complete! Shortest path A→C(1)→B(3)→D(4) beats A→B(4)→D(5)! 3 Stars unlocked!'
        )
      );
      recordGameLabDone('w61-sort-hash', 3);
    } else {
      setDMsg(
        t(
          `✓ 锁定 CN=${id} (dist=${nextDist[id]})，松弛更新：${relaxed.join(', ') || '无更短边'}`,
          `✓ Finalized CN=${id} (dist=${nextDist[id]}), relaxed: ${relaxed.join(', ') || 'none'}`
        )
      );
    }
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap gap-2">
        <button
          onClick={() => setTab('sort')}
          className={`px-4 py-2 rounded-xl text-xs font-semibold border transition ${
            tab === 'sort'
              ? 'bg-emerald-600 border-emerald-400 text-white'
              : 'bg-slate-900 border-slate-800 text-slate-300'
          }`}
        >
          {t('1. 排序导演台 (Quick tbi/tsi & $5 Insertion)', '1. Sorting Lab (Quick tbi/tsi & $5 Insertion)')}
        </button>
        <button
          onClick={() => setTab('hash')}
          className={`px-4 py-2 rounded-xl text-xs font-semibold border transition ${
            tab === 'hash'
              ? 'bg-emerald-600 border-emerald-400 text-white'
              : 'bg-slate-900 border-slate-800 text-slate-300'
          }`}
        >
          {t('2. 哈希停车场 (Linear vs Double Hashing)', '2. Hashing Lot (Linear vs Double Hashing)')}
        </button>
        <button
          onClick={() => setTab('dijkstra')}
          className={`px-4 py-2 rounded-xl text-xs font-semibold border transition ${
            tab === 'dijkstra'
              ? 'bg-emerald-600 border-emerald-400 text-white'
              : 'bg-slate-900 border-slate-800 text-slate-300'
          }`}
        >
          {t('3. Dijkstra 最短路径推演 (8_Graphs)', '3. Dijkstra Shortest Path (8_Graphs)')}
        </button>
      </div>

      {/* TAB 1: SORTING */}
      {tab === 'sort' && (
        <div className="rounded-2xl border border-slate-800 bg-slate-900/85 p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex gap-2">
              <button
                onClick={() => { setSortAlgo('quick'); setFrameIdx(0); }}
                className={`px-3.5 py-2 rounded-xl text-xs font-semibold border ${
                  sortAlgo === 'quick' ? 'bg-indigo-600 border-indigo-400 text-white' : 'bg-slate-950 border-slate-800 text-slate-300'
                }`}
              >
                QuickSort Partition (7_Sorting_3)
              </button>
              <button
                onClick={() => { setSortAlgo('insertion'); setFrameIdx(0); }}
                className={`px-3.5 py-2 rounded-xl text-xs font-semibold border ${
                  sortAlgo === 'insertion' ? 'bg-indigo-600 border-indigo-400 text-white' : 'bg-slate-950 border-slate-800 text-slate-300'
                }`}
              >
                $5 Insertion Sort (7_Sorting_1)
              </button>
            </div>
            <div className="flex items-center gap-2">
              {sortAlgo === 'insertion' && (
                <span className="px-3 py-1.5 rounded-xl bg-amber-500/20 border border-amber-400/50 text-xs font-mono font-bold text-amber-300 flex items-center gap-1">
                  <DollarSign className="w-3.5 h-3.5" /> {t('当前花费', 'Cost')}: ${totalCost}
                </span>
              )}
              <button
                onClick={() => setFrameIdx((i) => Math.min(frames.length - 1, i + 1))}
                disabled={frameIdx >= frames.length - 1}
                className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 disabled:opacity-40 text-xs font-semibold text-white"
              >
                <Play className="w-3.5 h-3.5" /> {t('下一步', 'Step')} ({frameIdx + 1}/{frames.length})
              </button>
              <button
                onClick={() => setFrameIdx(0)}
                className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          <div className="p-6 rounded-2xl bg-slate-950 border border-slate-800 flex items-end justify-center gap-4 min-h-[190px]">
            {curFrame.arr.map((v, i) => {
              const lit = curFrame.highlight.includes(i);
              return (
                <div key={i} className="flex flex-col items-center gap-2">
                  <span className="text-xs font-mono font-bold text-white">{v}</span>
                  <div
                    style={{ height: `${v * 1.4 + 20}px` }}
                    className={`w-12 rounded-t-xl border transition-all ${
                      lit
                        ? 'bg-amber-500 border-amber-300'
                        : 'bg-indigo-600/40 border-indigo-400/50'
                    }`}
                  />
                  <span className="text-[11px] font-mono text-slate-400">[{i}]</span>
                </div>
              );
            })}
          </div>

          <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 text-sm text-indigo-200">
            {isEn ? curFrame.noteEn : curFrame.noteZh}
          </div>
        </div>
      )}

      {/* TAB 2: HASHING PARKING LOT */}
      {tab === 'hash' && (
        <div className="rounded-2xl border border-slate-800 bg-slate-900/85 p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex gap-2">
              <button
                onClick={() => { setHashMode('linear'); setHashCount(0); }}
                className={`px-3.5 py-2 rounded-xl text-xs font-semibold border ${
                  hashMode === 'linear' ? 'bg-rose-600 border-rose-400 text-white' : 'bg-slate-950 border-slate-800 text-slate-300'
                }`}
              >
                Linear Probing (h1 + i)
              </button>
              <button
                onClick={() => { setHashMode('double'); setHashCount(0); }}
                className={`px-3.5 py-2 rounded-xl text-xs font-semibold border ${
                  hashMode === 'double' ? 'bg-emerald-600 border-emerald-400 text-white' : 'bg-slate-950 border-slate-800 text-slate-300'
                }`}
              >
                Double Hashing (h1 + i·h2)
              </button>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setHashCount((c) => Math.min(HASH_KEYS.length, c + 1))}
                disabled={hashCount >= HASH_KEYS.length}
                className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 disabled:opacity-40 text-xs font-semibold text-white"
              >
                <Hash className="w-3.5 h-3.5" />
                {hashCount < HASH_KEYS.length
                  ? t(`插入 Key = ${HASH_KEYS[hashCount]}`, `Insert Key = ${HASH_KEYS[hashCount]}`)
                  : t('全部已停入', 'All Inserted')}
              </button>
              <button
                onClick={() => setHashCount(0)}
                className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-7 gap-2.5">
            {hashTable.map((val, idx) => (
              <div
                key={idx}
                className={`p-3.5 rounded-xl border text-center font-mono transition ${
                  val !== null
                    ? hashMode === 'linear' && idx <= 2
                      ? 'bg-rose-950/45 border-rose-500 text-rose-100'
                      : 'bg-emerald-950/35 border-emerald-500/60 text-emerald-100'
                    : 'bg-slate-950 border-dashed border-slate-800 text-slate-600'
                }`}
              >
                <div className="text-[10px] opacity-65">slot [{idx}]</div>
                <div className="text-lg font-bold mt-1">{val ?? '·'}</div>
              </div>
            ))}
          </div>

          <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 text-xs sm:text-sm text-slate-200 flex flex-wrap justify-between gap-2">
            <span>
              h1(k) = k % 7 · h2(k) = 5 - (k % 5) ·{' '}
              {hashMode === 'linear'
                ? t('观察 14, 21, 28 全部扎堆在 0→1→2 形成红色 Clustering 拥堵！', 'Notice 14, 21, 28 pile up at 0→1→2 forming a red Clustering chain!')
                : t('观察 Double Hashing 如何用不同步长把 21 跳到 4、28 跳到 2 彻底打散拥堵！', 'Notice Double Hashing jumps 21→4 and 28→2, completely breaking up clusters!')}
            </span>
            <span className="font-mono font-bold text-amber-300">
              {t('累计探测次数', 'Total Probes')}: {totalProbes}
            </span>
          </div>
        </div>
      )}

      {/* TAB 3: DIJKSTRA */}
      {tab === 'dijkstra' && (
        <div className="rounded-2xl border border-slate-800 bg-slate-900/85 p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-white font-bold">
              <Navigation className="w-5 h-5 text-emerald-400" />
              {t('Dijkstra 贪心松弛实战（从 A 到 D 最短路）', 'Interactive Dijkstra Shortest Path (A → D)')}
            </div>
            <button
              onClick={() => {
                setDVisited([]);
                setDDist({ A: 0, B: Infinity, C: Infinity, D: Infinity });
                setDErr(false);
                setDMsg(t('已重置距离表！请先点击距离最小的起点 A。', 'Distance table reset! Click start node A first.'));
              }}
              className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-slate-300"
            >
              <RotateCcw className="w-3.5 h-3.5" /> {t('重置', 'Reset')}
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
            <div className="lg:col-span-7 rounded-2xl bg-slate-950 border border-slate-800 p-4 flex justify-center">
              <svg viewBox="0 0 440 240" className="w-full max-w-[440px] h-auto select-none">
                {D_EDGES.map((e) => {
                  const nu = D_NODES.find((n) => n.id === e.u)!;
                  const nv = D_NODES.find((n) => n.id === e.v)!;
                  const mx = (nu.x + nv.x) / 2;
                  const my = (nu.y + nv.y) / 2;
                  return (
                    <g key={`${e.u}-${e.v}`}>
                      <line
                        x1={nu.x}
                        y1={nu.y}
                        x2={nv.x}
                        y2={nv.y}
                        stroke={isLight ? '#94a3b8' : '#475569'}
                        strokeWidth={2.5}
                      />
                      <rect x={mx - 12} y={my - 10} width={24} height={20} rx={6} fill={isLight ? '#fef3c7' : '#1e293b'} />
                      <text x={mx} y={my + 4} textAnchor="middle" fill={isLight ? '#b45309' : '#fbbf24'} fontSize="12" fontWeight="bold" fontFamily="monospace">
                        {e.w}
                      </text>
                    </g>
                  );
                })}
                {D_NODES.map((n) => {
                  const done = dVisited.includes(n.id);
                  const dv = dDist[n.id];
                  return (
                    <g key={n.id} onClick={() => pickDijkstraNode(n.id)} className="cursor-pointer">
                      <circle
                        cx={n.x}
                        cy={n.y}
                        r={25}
                        fill={done ? '#059669' : isLight ? '#ffffff' : '#1e293b'}
                        stroke={done ? '#34d399' : '#6366f1'}
                        strokeWidth={2.5}
                      />
                      <text x={n.x} y={n.y + 4} textAnchor="middle" fill={done ? '#fff' : isLight ? '#0f172a' : '#fff'} fontSize="14" fontWeight="bold" fontFamily="monospace">
                        {n.id}
                      </text>
                      <text x={n.x} y={n.y - 31} textAnchor="middle" fill={isLight ? '#4338ca' : '#a5b4fc'} fontSize="11" fontWeight="bold" fontFamily="monospace">
                        d={dv === Infinity ? '∞' : dv}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>

            <div className="lg:col-span-5 space-y-3">
              <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2 font-mono text-xs">
                <div className="text-indigo-300 font-bold">{t('Dijkstra 实时距离表', 'Live Distance Table')}</div>
                {D_NODES.map((n) => (
                  <div key={n.id} className="flex justify-between py-1 border-b border-slate-800/70 last:border-0">
                    <span>
                      Node {n.id} {dVisited.includes(n.id) ? '✓' : ''}
                    </span>
                    <span className="font-bold text-emerald-300">
                      {dDist[n.id] === Infinity ? '∞' : dDist[n.id]}
                    </span>
                  </div>
                ))}
              </div>
              <div
                className={`p-3.5 rounded-xl border text-xs leading-relaxed flex items-start gap-2 ${
                  dErr
                    ? 'bg-rose-950/40 border-rose-500 text-rose-200'
                    : dVisited.length === D_NODES.length
                    ? 'bg-emerald-950/35 border-emerald-400 text-emerald-200 font-semibold'
                    : 'bg-slate-950 border-slate-800 text-slate-300'
                }`}
              >
                {dVisited.length === D_NODES.length && <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />}
                <span>{dMsg}</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
