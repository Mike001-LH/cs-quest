import React, { useState } from 'react';
import { AlertTriangle, CheckCircle2, Play, RotateCcw, ShieldAlert, Trash2 } from 'lucide-react';
import { useProgress } from '../../store/progress';
import { useLang } from '../../store/language';

interface StackSlot {
  name: string;
  type: string;
  value: string;
  addr: string;
  pointsTo?: string; // heap or stack addr
}

interface HeapBlock {
  addr: string;
  value: string;
  freed?: boolean;
}

interface MemoryStep {
  code: string;
  explain: string;
  stack: StackSlot[];
  heap: HeapBlock[];
  dangerChoice?: {
    prompt: string;
    safeLabel: string;
    safeExplain: string;
    safeHeapOverride: HeapBlock[];
    safeStackOverride: StackSlot[];
    dangerExplain: string;
    dangerHeapOverride: HeapBlock[];
    dangerStackOverride: StackSlot[];
  };
}

interface MemoryLevel {
  id: string;
  title: string;
  badge: string;
  steps: MemoryStep[];
}

const MEMORY_LEVELS: MemoryLevel[] = [
  {
    id: 'lvl1',
    title: '第 1 关：指针指向、解引用与地址（pointers.cpp）',
    badge: '基础',
    steps: [
      {
        code: 'int a = 10;',
        explain: '在栈底（main 栈帧）分配局部变量 a，值 10，地址 0x1004。记住 Mike 手绘规范：栈从下往上长！',
        stack: [{ name: 'a', type: 'int', value: '10', addr: '0x1004' }],
        heap: [],
      },
      {
        code: 'int* aptr = &a;',
        explain: '在 a 的上方压入指针变量 aptr（地址 0x1008），它里面存的值正是 a 的地址 0x1004！',
        stack: [
          { name: 'a', type: 'int', value: '10', addr: '0x1004' },
          { name: 'aptr', type: 'int*', value: '0x1004', addr: '0x1008', pointsTo: '0x1004' },
        ],
        heap: [],
      },
      {
        code: '*aptr = 99;',
        explain: '解引用 *aptr 沿着箭头找到 0x1004 格，直接把 a 的值从 10 改成了 99！aptr 存的地址不变。',
        stack: [
          { name: 'a', type: 'int', value: '99', addr: '0x1004' },
          { name: 'aptr', type: 'int*', value: '0x1004', addr: '0x1008', pointsTo: '0x1004' },
        ],
        heap: [],
      },
    ],
  },
  {
    id: 'lvl2',
    title: '第 2 关：HW4 孤儿内存幽灵排雷（Orphan Memory）',
    badge: '排雷',
    steps: [
      {
        code: 'int* p = new int(42);',
        explain: '在右侧 Heap 申请一块新内存 0x7010 存放 42，栈上指针 p 保存地址 0x7010。',
        stack: [{ name: 'p', type: 'int*', value: '0x7010', addr: '0x1004', pointsTo: '0x7010' }],
        heap: [{ addr: '0x7010', value: '42' }],
      },
      {
        code: 'int* q = new int(88);',
        explain: '再在 Heap 申请 0x7020 存放 88，由栈上指针 q 指向它。目前两块堆内存都有主人！',
        stack: [
          { name: 'p', type: 'int*', value: '0x7010', addr: '0x1004', pointsTo: '0x7010' },
          { name: 'q', type: 'int*', value: '0x7020', addr: '0x1008', pointsTo: '0x7020' },
        ],
        heap: [
          { addr: '0x7010', value: '42' },
          { addr: '0x7020', value: '88' },
        ],
      },
      {
        code: 'p = q;  // ⚠️ 即将覆盖 p 原本指向的 0x7010！',
        explain: '危险时刻！当前 p 仍指向 0x7010、q 指向 0x7020。如果直接执行 p = q;，0x7010 将失去唯一指针变成「孤儿内存幽灵」！',
        stack: [
          { name: 'p', type: 'int*', value: '0x7010', addr: '0x1004', pointsTo: '0x7010' },
          { name: 'q', type: 'int*', value: '0x7020', addr: '0x1008', pointsTo: '0x7020' },
        ],
        heap: [
          { addr: '0x7010', value: '42' },
          { addr: '0x7020', value: '88' },
        ],
        dangerChoice: {
          prompt: '即将执行 p = q; —— 你要在这一行之前抢先插入 delete p; 吗？',
          safeLabel: '🧹 先执行 delete p; 再 p = q;（安全排雷）',
          safeExplain: '漂亮！先擦掉堆块 0x7010，再让 p 改指 0x7020，实现零内存泄漏！',
          safeHeapOverride: [
            { addr: '0x7010', value: '已释放', freed: true },
            { addr: '0x7020', value: '88' },
          ],
          safeStackOverride: [
            { name: 'p', type: 'int*', value: '0x7020', addr: '0x1004', pointsTo: '0x7020' },
            { name: 'q', type: 'int*', value: '0x7020', addr: '0x1008', pointsTo: '0x7020' },
          ],
          dangerExplain: '🚨 警报！堆块 0x7010（值 42）彻底失去了任何指针指向，变成了「孤儿内存幽灵（Memory Leak）」！',
          dangerHeapOverride: [
            { addr: '0x7010', value: '42' },
            { addr: '0x7020', value: '88' },
          ],
          dangerStackOverride: [
            { name: 'p', type: 'int*', value: '0x7020', addr: '0x1004', pointsTo: '0x7020' },
            { name: 'q', type: 'int*', value: '0x7020', addr: '0x1008', pointsTo: '0x7020' },
          ],
        },
      },
    ],
  },
  {
    id: 'lvl3',
    title: '第 3 关：悬空指针与 nullptr 铁律（HW4 #12）',
    badge: '高危',
    steps: [
      {
        code: 'int* a = new int(7); int* b = a;',
        explain: 'a 和 b 共享指向同一块堆内存 0x7050（值 7）。',
        stack: [
          { name: 'a', type: 'int*', value: '0x7050', addr: '0x1004', pointsTo: '0x7050' },
          { name: 'b', type: 'int*', value: '0x7050', addr: '0x1008', pointsTo: '0x7050' },
        ],
        heap: [{ addr: '0x7050', value: '7' }],
      },
      {
        code: 'delete a; a = nullptr; // ⚠️ b 还在指着 0x7050！',
        explain: '释放了 0x7050 并把 a 置空，但 b 依然指着已释放的废墟（悬空指针 Dangling Pointer）！',
        stack: [
          { name: 'a', type: 'int*', value: 'nullptr', addr: '0x1004' },
          { name: 'b', type: 'int*', value: '0x7050', addr: '0x1008', pointsTo: '0x7050' },
        ],
        heap: [{ addr: '0x7050', value: '已释放', freed: true }],
        dangerChoice: {
          prompt: '接下来代码想读 b：你应该顺手把 b 也置 nullptr 并判空，还是直接解引用 *b？',
          safeLabel: '🛡️ b = nullptr; 并先判空（安全防御）',
          safeExplain: '完美！像 Mike 在 memory diagram12.jpg 里画的那样，擦除堆块后所有别名指针都要画成 -> nullptr！',
          safeHeapOverride: [{ addr: '0x7050', value: '已释放', freed: true }],
          safeStackOverride: [
            { name: 'a', type: 'int*', value: 'nullptr', addr: '0x1004' },
            { name: 'b', type: 'int*', value: 'nullptr', addr: '0x1008' },
          ],
          dangerExplain: '💥 Use-After-Free！b 是悬空指针，解引用已释放的 0x7050 会触发未定义行为甚至崩溃！',
          dangerHeapOverride: [{ addr: '0x7050', value: '已释放', freed: true }],
          dangerStackOverride: [
            { name: 'a', type: 'int*', value: 'nullptr', addr: '0x1004' },
            { name: 'b', type: 'int*', value: '0x7050', addr: '0x1008', pointsTo: '0x7050' },
          ],
        },
      },
    ],
  },
];

export const World60MemoryLab: React.FC = () => {
  const [levelIdx, setLevelIdx] = useState(0);
  const [stepIdx, setStepIdx] = useState(0);
  const [choiceMode, setChoiceMode] = useState<'none' | 'safe' | 'danger'>('none');
  const [cleared, setCleared] = useState<Record<string, boolean>>({});
  const { recordGameLabDone } = useProgress();
  const { t } = useLang();

  const level = MEMORY_LEVELS[levelIdx];
  const step = level.steps[stepIdx];

  const activeStack =
    choiceMode === 'safe' && step.dangerChoice
      ? step.dangerChoice.safeStackOverride
      : choiceMode === 'danger' && step.dangerChoice
      ? step.dangerChoice.dangerStackOverride
      : step.stack;
  const activeHeap =
    choiceMode === 'safe' && step.dangerChoice
      ? step.dangerChoice.safeHeapOverride
      : choiceMode === 'danger' && step.dangerChoice
      ? step.dangerChoice.dangerHeapOverride
      : step.heap;

  // Detect orphan heap blocks
  const referencedAddrs = new Set(activeStack.map((s) => s.pointsTo).filter(Boolean));
  const orphanAddrs = new Set(
    activeHeap.filter((h) => !h.freed && !referencedAddrs.has(h.addr)).map((h) => h.addr)
  );
  const danglingStackNames = new Set(
    activeStack
      .filter((s) => s.pointsTo && activeHeap.some((h) => h.addr === s.pointsTo && h.freed))
      .map((s) => s.name)
  );

  const markLevelClear = (lvlId: string) => {
    const next = { ...cleared, [lvlId]: true };
    setCleared(next);
    if (Object.keys(next).length === MEMORY_LEVELS.length) {
      recordGameLabDone('w60-memory', 3);
    }
  };

  const handleNext = () => {
    if (stepIdx < level.steps.length - 1) {
      setStepIdx((i) => i + 1);
      setChoiceMode('none');
      if (stepIdx + 1 === level.steps.length - 1 && !level.steps[stepIdx + 1].dangerChoice) {
        markLevelClear(level.id);
      }
    } else if (!step.dangerChoice) {
      markLevelClear(level.id);
    }
  };

  const handleSelectLevel = (idx: number) => {
    setLevelIdx(idx);
    setStepIdx(0);
    setChoiceMode('none');
  };

  return (
    <div className="space-y-5">
      {/* Level Tabs */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          {MEMORY_LEVELS.map((lvl, idx) => (
            <button
              key={lvl.id}
              onClick={() => handleSelectLevel(idx)}
              className={`px-3.5 py-2 rounded-xl text-xs font-semibold border transition flex items-center gap-2 ${
                idx === levelIdx
                  ? 'bg-indigo-600 border-indigo-400 text-white'
                  : 'bg-slate-900 border-slate-800 text-slate-300 hover:border-slate-600'
              }`}
            >
              <span>{lvl.title}</span>
              {cleared[lvl.id] && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-300" />}
            </button>
          ))}
        </div>

        <button
          onClick={() => {
            setStepIdx(0);
            setChoiceMode('none');
          }}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-slate-300"
        >
          <RotateCcw className="w-3.5 h-3.5" /> {t('重置本关', 'Reset Level')}
        </button>
      </div>

      {/* Main Split Canvas */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Left: Code Trace */}
        <div className="lg:col-span-5 rounded-2xl border border-slate-800 bg-slate-900/80 p-5 space-y-4">
          <div className="text-xs font-mono text-indigo-300">
            {t('C++ 代码单步执行器', 'C++ Line-by-Line Stepper')}
          </div>
          <div className="space-y-2">
            {level.steps.map((s, idx) => {
              const active = idx === stepIdx;
              const passed = idx < stepIdx;
              return (
                <div
                  key={idx}
                  onClick={() => {
                    setStepIdx(idx);
                    setChoiceMode('none');
                  }}
                  className={`cursor-pointer p-3 rounded-xl border font-mono text-xs transition ${
                    active
                      ? 'bg-indigo-600/25 border-indigo-400 text-white shadow-md'
                      : passed
                      ? 'bg-slate-950/50 border-slate-800 text-slate-400'
                      : 'bg-slate-950/30 border-slate-800/60 text-slate-500'
                  }`}
                >
                  <span className="opacity-50 mr-2">{idx + 1}.</span>
                  {s.code}
                </div>
              );
            })}
          </div>

          <div className="p-4 rounded-xl bg-slate-950/80 border border-slate-800 text-sm text-slate-200 leading-relaxed">
            {choiceMode === 'safe' && step.dangerChoice
              ? step.dangerChoice.safeExplain
              : choiceMode === 'danger' && step.dangerChoice
              ? step.dangerChoice.dangerExplain
              : step.explain}
          </div>

          {/* Interactive Action */}
          {step.dangerChoice ? (
            <div className="space-y-2.5 pt-1">
              <div className="text-xs font-semibold text-amber-300 flex items-center gap-1.5">
                <AlertTriangle className="w-4 h-4" />
                {step.dangerChoice.prompt}
              </div>
              <button
                onClick={() => {
                  setChoiceMode('safe');
                  markLevelClear(level.id);
                }}
                className="w-full py-2.5 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold transition flex items-center justify-center gap-2"
              >
                <Trash2 className="w-4 h-4" />
                {step.dangerChoice.safeLabel}
              </button>
              <button
                onClick={() => setChoiceMode('danger')}
                className="w-full py-2.5 px-4 rounded-xl bg-rose-600/20 hover:bg-rose-600/35 border border-rose-500/40 text-rose-200 text-xs font-semibold transition flex items-center justify-center gap-2"
              >
                <ShieldAlert className="w-4 h-4" />
                硬着头皮直接执行（目睹内存事故！）
              </button>
            </div>
          ) : (
            <button
              onClick={handleNext}
              className="w-full py-2.5 px-4 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-semibold transition flex items-center justify-center gap-2"
            >
              <Play className="w-4 h-4" />
              {stepIdx < level.steps.length - 1 ? '执行下一行' : '✓ 本关已理解（点击上方切换下一关）'}
            </button>
          )}
        </div>

        {/* Right: Mike's Stack (Bottom-Up!) + Heap Visual Canvas */}
        <div className="lg:col-span-7 rounded-2xl border border-slate-800 bg-slate-950/90 p-5 grid grid-cols-1 md:grid-cols-2 gap-5">
          {/* Stack Column */}
          <div className="flex flex-col justify-between rounded-xl border border-indigo-500/30 bg-slate-900/60 p-4 min-h-[340px]">
            <div className="flex items-center justify-between border-b border-slate-800 pb-2">
              <span className="text-xs font-bold text-indigo-300 uppercase tracking-wider">
                {t('STACK（栈 · 自下而上生长 ↑）', 'STACK (Bottom-Up ↑)')}
              </span>
              <span className="text-[10px] font-mono text-slate-500">
                {t('左值 | 右地址', 'Value | Addr')}
              </span>
            </div>

            <div className="flex-1 flex flex-col-reverse gap-2.5 py-4">
              <div className="text-center text-[11px] font-mono text-slate-500 border-t border-dashed border-slate-700 pt-2">
                ── main() 栈底 ──
              </div>
              {activeStack.map((slot) => {
                const isDangling = danglingStackNames.has(slot.name);
                return (
                  <div
                    key={slot.name}
                    className={`rounded-xl border p-3 transition-all ${
                      isDangling
                        ? 'bg-rose-950/40 border-rose-500 animate-pulse'
                        : 'bg-slate-950/90 border-indigo-500/40'
                    }`}
                  >
                    <div className="flex items-center justify-between text-[11px] font-mono mb-1">
                      <span className="text-indigo-300 font-bold">
                        {slot.type} {slot.name}
                      </span>
                      <span className="text-slate-500">{slot.addr}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-base font-mono font-bold text-white">{slot.value}</span>
                      {slot.pointsTo && (
                        <span
                          className={`text-[11px] font-mono px-2 py-0.5 rounded ${
                            isDangling
                              ? 'bg-rose-500/30 text-rose-200'
                              : 'bg-indigo-500/20 text-indigo-200'
                          }`}
                        >
                          {isDangling ? '☠️ 悬空指向 ' : '→ '}
                          {slot.pointsTo}
                        </span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Heap Column */}
          <div className="flex flex-col rounded-xl border border-emerald-500/30 bg-slate-900/60 p-4 min-h-[340px]">
            <div className="flex items-center justify-between border-b border-slate-800 pb-2">
              <span className="text-xs font-bold text-emerald-300 uppercase tracking-wider">
                {t('HEAP（堆 · new / delete 手动管理）', 'HEAP (Manual new / delete)')}
              </span>
              <span className="text-[10px] font-mono text-slate-500">
                {t('动态区', 'Dynamic')}
              </span>
            </div>

            <div className="flex-1 py-4 space-y-3">
              {activeHeap.length === 0 ? (
                <div className="h-full flex items-center justify-center text-xs text-slate-500 font-mono">
                  （当前 Heap 为空）
                </div>
              ) : (
                activeHeap.map((blk) => {
                  const isOrphan = orphanAddrs.has(blk.addr);
                  return (
                    <div
                      key={blk.addr}
                      className={`rounded-xl border p-3.5 transition-all ${
                        blk.freed
                          ? 'bg-slate-950/40 border-dashed border-slate-700 opacity-60'
                          : isOrphan
                          ? 'bg-rose-950/50 border-rose-500 shadow-lg shadow-rose-950/50 animate-pulse'
                          : 'bg-emerald-950/30 border-emerald-500/50'
                      }`}
                    >
                      <div className="flex items-center justify-between text-[11px] font-mono mb-1">
                        <span className="text-slate-400">Heap @ {blk.addr}</span>
                        {blk.freed ? (
                          <span className="px-2 py-0.5 rounded bg-slate-800 text-slate-400">
                            ✓ 已擦除释放
                          </span>
                        ) : isOrphan ? (
                          <span className="px-2 py-0.5 rounded bg-rose-500/30 text-rose-200 font-bold">
                            👻 孤儿内存泄漏！
                          </span>
                        ) : (
                          <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-200">
                            LIVE
                          </span>
                        )}
                      </div>
                      <div className="text-lg font-mono font-bold text-white">
                        {blk.freed ? '✖ [FREED]' : blk.value}
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
