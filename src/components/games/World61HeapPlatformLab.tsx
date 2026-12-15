import React, { useState } from 'react';
import { CheckCircle2, RotateCcw, Train } from 'lucide-react';
import { useProgress } from '../../store/progress';
import { useTheme } from '../../store/theme';

const INITIAL_HEAP_ARR = [20, 35, 15, 80, 50, 90, 60];

const TRAINS = [
  { id: 'T1', arrive: 900, depart: 940, label: '09:00 → 09:40' },
  { id: 'T2', arrive: 915, depart: 1000, label: '09:15 → 10:00' },
  { id: 'T3', arrive: 950, depart: 1120, label: '09:50 → 11:20' },
  { id: 'T4', arrive: 1010, depart: 1030, label: '10:10 → 10:30' },
  { id: 'T5', arrive: 1100, depart: 1130, label: '11:00 → 11:30' },
];

const NODE_POS = [
  { x: 220, y: 36 },
  { x: 115, y: 115 },
  { x: 325, y: 115 },
  { x: 60, y: 195 },
  { x: 170, y: 195 },
  { x: 270, y: 195 },
  { x: 380, y: 195 },
];

function fmtTime(t: number): string {
  const h = Math.floor(t / 100);
  const m = t % 100;
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
}

export const World61HeapPlatformLab: React.FC = () => {
  const [tab, setTab] = useState<'heapify' | 'platform'>('heapify');
  const { recordGameLabDone } = useProgress();
  const { theme } = useTheme();
  const isLight = theme === 'light';

  // Stage 1: Interactive Max-Heapify
  const [arr, setArr] = useState<number[]>([...INITIAL_HEAP_ARR]);
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);
  const [heapMsg, setHeapMsg] = useState(
    '点选违背 Max-Heap 性质（父 < 子）的任意相邻父子节点进行交换，直到全树变绿！'
  );

  // Stage 2: Minimum Railway Platforms 2.0
  const [tIdx, setTIdx] = useState(0);
  const [minHeap, setMinHeap] = useState<number[]>([]);
  const [platformMsg, setPlatformMsg] = useState(
    '还原 Mike 的 MinimumPlatform2.0.cpp！按到达时间处理每趟列车，用 Min-Heap 跟踪最早发车时间！'
  );
  const [platformErr, setPlatformErr] = useState(false);

  const violations = new Set<number>();
  for (let i = 0; i < arr.length; i++) {
    const l = 2 * i + 1;
    const r = 2 * i + 2;
    if ((l < arr.length && arr[i] < arr[l]) || (r < arr.length && arr[i] < arr[r])) {
      violations.add(i);
    }
  }
  const isMaxHeapValid = violations.size === 0;

  const handleNodeClick = (i: number) => {
    if (selectedIdx === null || selectedIdx >= arr.length) {
      setSelectedIdx(i);
      setHeapMsg(`已选中索引 [${i}]（值 ${arr[i]}），再点它的父节点或子节点完成交换！`);
      return;
    }
    if (selectedIdx === i) {
      setSelectedIdx(null);
      return;
    }
    const isParentChild =
      Math.floor((i - 1) / 2) === selectedIdx || Math.floor((selectedIdx - 1) / 2) === i;
    if (!isParentChild) {
      setSelectedIdx(i);
      setHeapMsg(`索引 [${selectedIdx}] 与 [${i}] 不是直接父子关系，已改选 [${i}]！`);
      return;
    }
    const next = [...arr];
    [next[selectedIdx], next[i]] = [next[i], next[selectedIdx]];
    setArr(next);
    setSelectedIdx(null);
    setHeapMsg(`✓ 交换 [${selectedIdx}] ↔ [${i}]！数组与二叉树同步更新！`);
  };

  const extractMax = () => {
    if (!isMaxHeapValid || arr.length <= 1) return;
    const maxVal = arr[0];
    const next = [...arr];
    next[0] = next[next.length - 1];
    next.pop();
    setSelectedIdx(null);
    setArr(next);
    setHeapMsg(`已提取堆顶最大值 ${maxVal} 并用末尾覆盖堆顶！现在请手动向下下滤（Heapify Down）修复堆序！`);
  };

  // Stage 2 handlers
  const curTrain = tIdx < TRAINS.length ? TRAINS[tIdx] : null;
  const sortedHeap = [...minHeap].sort((a, b) => a - b);
  const earliestDepart = sortedHeap.length > 0 ? sortedHeap[0] : null;

  const choosePlatformAction = (action: 'reuse' | 'new') => {
    if (!curTrain) return;
    const canReuse = earliestDepart !== null && curTrain.arrive >= earliestDepart;

    if (action === 'reuse' && !canReuse) {
      setPlatformErr(true);
      setPlatformMsg(
        earliestDepart === null
          ? '⚠️ 目前还没有任何已开站台，第一趟列车必须「新开站台」！'
          : `💥 撞车警报！${curTrain.id} 在 ${fmtTime(curTrain.arrive)} 到达，但最早发车的站台要到 ${fmtTime(
              earliestDepart
            )} 才空出来，不能复用！`
      );
      return;
    }
    if (action === 'new' && canReuse) {
      setPlatformErr(true);
      setPlatformMsg(
        `💸 浪费预算！堆顶站台在 ${fmtTime(earliestDepart!)} 就已经空了，完全可以复用给 ${curTrain.id}（${fmtTime(
          curTrain.arrive
        )} 到），无需新修站台！`
      );
      return;
    }

    setPlatformErr(false);
    let nextHeap: number[];
    if (action === 'reuse') {
      nextHeap = [...sortedHeap.slice(1), curTrain.depart].sort((a, b) => a - b);
      setPlatformMsg(
        `♻️ 漂亮！pop 最早发车 ${fmtTime(earliestDepart!)}，push 新发车 ${fmtTime(curTrain.depart)}，零新增站台！`
      );
    } else {
      nextHeap = [...sortedHeap, curTrain.depart].sort((a, b) => a - b);
      setPlatformMsg(`🏗️ 开设第 ${nextHeap.length} 号站台并压入发车时间 ${fmtTime(curTrain.depart)}！`);
    }
    setMinHeap(nextHeap);
    const nextIdx = tIdx + 1;
    setTIdx(nextIdx);
    if (nextIdx === TRAINS.length) {
      setPlatformMsg(`🏆 调度完美收官！5 趟高峰列车仅用最优 ${nextHeap.length} 个站台全部安全通行！`);
      recordGameLabDone('w61-heap', 3);
    }
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap gap-2">
        <button
          onClick={() => setTab('heapify')}
          className={`px-4 py-2 rounded-xl text-xs font-semibold border transition ${
            tab === 'heapify'
              ? 'bg-emerald-600 border-emerald-400 text-white'
              : 'bg-slate-900 border-slate-800 text-slate-300'
          }`}
        >
          1. 数组 ↔ 二叉树双向 Heapify
        </button>
        <button
          onClick={() => setTab('platform')}
          className={`px-4 py-2 rounded-xl text-xs font-semibold border transition ${
            tab === 'platform'
              ? 'bg-emerald-600 border-emerald-400 text-white'
              : 'bg-slate-900 border-slate-800 text-slate-300'
          }`}
        >
          2. MinimumPlatform 2.0 火车站台调度
        </button>
      </div>

      {/* STAGE 1 */}
      {tab === 'heapify' && (
        <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="text-sm font-bold text-white">
              点击相邻父子节点交换 · 实时观察 <code className="text-emerald-300">L = 2i+1, R = 2i+2</code>
            </div>
            <div className="flex gap-2">
              <button
                onClick={extractMax}
                disabled={!isMaxHeapValid || arr.length <= 1}
                className="px-3.5 py-1.5 rounded-lg bg-amber-600 hover:bg-amber-500 disabled:opacity-40 text-xs font-semibold text-white"
              >
                执行 ExtractMax（测试下滤）
              </button>
              <button
                onClick={() => {
                  setArr([...INITIAL_HEAP_ARR]);
                  setSelectedIdx(null);
                  setHeapMsg('已重置初始无序数组！');
                }}
                className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-slate-300"
              >
                <RotateCcw className="w-3.5 h-3.5" /> 重置
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
            {/* Tree SVG */}
            <div className="lg:col-span-7 rounded-2xl bg-slate-950 border border-slate-800 p-4 flex justify-center">
              <svg viewBox="0 0 440 240" className="w-full max-w-[440px] h-auto select-none">
                {arr.map((_, i) => {
                  if (i === 0) return null;
                  const p = Math.floor((i - 1) / 2);
                  const bad = arr[p] < arr[i];
                  return (
                    <line
                      key={`e-${i}`}
                      x1={NODE_POS[p].x}
                      y1={NODE_POS[p].y}
                      x2={NODE_POS[i].x}
                      y2={NODE_POS[i].y}
                      stroke={bad ? '#e11d48' : isLight ? '#94a3b8' : '#334155'}
                      strokeWidth={bad ? 3 : 2}
                    />
                  );
                })}
                {arr.map((val, i) => {
                  const pos = NODE_POS[i];
                  const isSel = selectedIdx === i;
                  const isBad = violations.has(i);
                  return (
                    <g key={i} onClick={() => handleNodeClick(i)} className="cursor-pointer">
                      <circle
                        cx={pos.x}
                        cy={pos.y}
                        r={23}
                        fill={
                          isSel
                            ? '#4f46e5'
                            : isBad
                            ? isLight ? '#ffe4e6' : '#881337'
                            : isMaxHeapValid
                            ? isLight ? '#d1fae5' : '#065f46'
                            : isLight ? '#ffffff' : '#1e293b'
                        }
                        stroke={
                          isSel
                            ? '#4338ca'
                            : isBad
                            ? '#e11d48'
                            : isMaxHeapValid
                            ? '#059669'
                            : isLight ? '#64748b' : '#475569'
                        }
                        strokeWidth={2.5}
                      />
                      <text
                        x={pos.x}
                        y={pos.y + 4}
                        textAnchor="middle"
                        fill={isSel ? '#ffffff' : isLight ? '#0f172a' : '#ffffff'}
                        fontSize="14"
                        fontWeight="bold"
                        fontFamily="monospace"
                      >
                        {val}
                      </text>
                      <text
                        x={pos.x}
                        y={pos.y - 28}
                        textAnchor="middle"
                        fill={isLight ? '#475569' : '#94a3b8'}
                        fontSize="10"
                        fontFamily="monospace"
                      >
                        [{i}]
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>

            {/* Linked Array Representation */}
            <div className="lg:col-span-5 space-y-4">
              <div className="text-xs font-mono text-slate-400">底层数组存储（点击同样可交换！）</div>
              <div className="grid grid-cols-4 gap-2">
                {arr.map((val, i) => (
                  <button
                    key={i}
                    onClick={() => handleNodeClick(i)}
                    className={`p-3 rounded-xl border font-mono text-center transition ${
                      selectedIdx === i
                        ? 'bg-indigo-600 border-indigo-300 text-white'
                        : violations.has(i)
                        ? 'bg-rose-950/40 border-rose-500 text-rose-200'
                        : isMaxHeapValid
                        ? 'bg-emerald-950/35 border-emerald-500/50 text-emerald-100'
                        : 'bg-slate-950 border-slate-700 text-slate-200'
                    }`}
                  >
                    <div className="text-[10px] opacity-60">i={i}</div>
                    <div className="text-lg font-bold">{val}</div>
                  </button>
                ))}
              </div>
              <div
                className={`p-3.5 rounded-xl border text-xs leading-relaxed ${
                  isMaxHeapValid
                    ? 'bg-emerald-950/40 border-emerald-400 text-emerald-200 font-semibold'
                    : 'bg-slate-950 border-slate-800 text-slate-300'
                }`}
              >
                {isMaxHeapValid
                  ? '✅ 合法 Max-Heap 已建成！现在可以点上方「ExtractMax」体验删除堆顶后的下滤过程，或切到第 2 幕调度火车站！'
                  : heapMsg}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* STAGE 2: Min-Platform Tycoon */}
      {tab === 'platform' && (
        <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-white font-bold">
              <Train className="w-5 h-5 text-emerald-400" />
              Minimum Railway Platforms 2.0（Min-Heap 调度站）
            </div>
            <button
              onClick={() => {
                setTIdx(0);
                setMinHeap([]);
                setPlatformErr(false);
                setPlatformMsg('已重置时刻表！为第一趟列车分配站台。');
              }}
              className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-slate-300"
            >
              <RotateCcw className="w-3.5 h-3.5" /> 重来
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            {/* Train Queue */}
            <div className="lg:col-span-6 space-y-2.5">
              <div className="text-xs font-mono text-slate-400">按到达时间排序的列车时刻表</div>
              {TRAINS.map((tr, i) => (
                <div
                  key={tr.id}
                  className={`p-3.5 rounded-xl border flex items-center justify-between font-mono text-xs transition ${
                    i === tIdx
                      ? 'bg-amber-500/20 border-amber-400 text-white scale-[1.01]'
                      : i < tIdx
                      ? 'bg-slate-950/40 border-slate-800 text-slate-500 line-through'
                      : 'bg-slate-950 border-slate-800 text-slate-300'
                  }`}
                >
                  <span className="font-bold">
                    {tr.id} {i === tIdx && '🚆 正在进站'}
                  </span>
                  <span>{tr.label}</span>
                </div>
              ))}
            </div>

            {/* Min-Heap of Active Platforms */}
            <div className="lg:col-span-6 rounded-2xl bg-slate-950 border border-emerald-500/35 p-5 flex flex-col justify-between gap-4">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono text-emerald-300">
                    Min-Heap（各站台当前发车时间）
                  </span>
                  <span className="text-xs font-mono text-amber-300">
                    已开站台数：{sortedHeap.length}
                  </span>
                </div>

                {sortedHeap.length === 0 ? (
                  <div className="py-8 text-center text-xs font-mono text-slate-600">
                    （Min-Heap 为空，尚无占用站台）
                  </div>
                ) : (
                  <div className="space-y-2">
                    {sortedHeap.map((dep, idx) => (
                      <div
                        key={idx}
                        className={`p-3 rounded-xl border font-mono text-sm flex items-center justify-between ${
                          idx === 0
                            ? 'bg-emerald-600/25 border-emerald-400 text-emerald-100 font-bold'
                            : 'bg-slate-900 border-slate-800 text-slate-300'
                        }`}
                      >
                        <span>
                          站台 #{idx + 1} {idx === 0 && '← 堆顶（最早空闲！）'}
                        </span>
                        <span>发车 {fmtTime(dep)}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <button
                  onClick={() => choosePlatformAction('reuse')}
                  disabled={!curTrain}
                  className="py-3 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 disabled:opacity-40 text-white text-xs font-semibold transition"
                >
                  ♻️ 复用堆顶空闲站台
                </button>
                <button
                  onClick={() => choosePlatformAction('new')}
                  disabled={!curTrain}
                  className="py-3 px-4 rounded-xl bg-indigo-600 hover:bg-indigo-500 disabled:opacity-40 text-white text-xs font-semibold transition"
                >
                  🏗️ 新开一个站台
                </button>
              </div>
            </div>
          </div>

          <div
            className={`p-4 rounded-xl border text-sm flex items-center gap-2 ${
              platformErr
                ? 'bg-rose-950/40 border-rose-500 text-rose-200'
                : tIdx === TRAINS.length
                ? 'bg-emerald-950/40 border-emerald-400 text-emerald-200 font-semibold'
                : 'bg-slate-950 border-slate-800 text-slate-200'
            }`}
          >
            {tIdx === TRAINS.length && <CheckCircle2 className="w-5 h-5 shrink-0 text-emerald-400" />}
            <span>{platformMsg}</span>
          </div>
        </div>
      )}
    </div>
  );
};
