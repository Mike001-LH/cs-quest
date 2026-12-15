import React, { useState } from 'react';
import { CheckCircle2, Flame, Layers, Plus, RotateCcw, ShieldCheck, Trash2 } from 'lucide-react';
import { useProgress } from '../../store/progress';

const CORRECT_OP_EQ_ORDER = [
  'if (this == &rhs) return *this; // 1. 防自赋值陷阱！',
  'delete[] data_; // 2. 释放旧堆数组防止内存泄漏',
  'data_ = new int[rhs.cap_]; // 3. 申请独立新堆空间',
  'for (i=0..size_) data_[i] = rhs.data_[i]; // 4. 深拷贝元素与 size/cap',
  'return *this; // 5. 支持链式赋值 a = b = c',
];

const SHUFFLED_STEPS = [
  CORRECT_OP_EQ_ORDER[2],
  CORRECT_OP_EQ_ORDER[0],
  CORRECT_OP_EQ_ORDER[4],
  CORRECT_OP_EQ_ORDER[1],
  CORRECT_OP_EQ_ORDER[3],
];

export const World60BigThreeLab: React.FC = () => {
  const [tab, setTab] = useState<'shallow' | 'assemble' | 'bag'>('shallow');
  const { recordGameLabDone } = useProgress();

  // Stage 1: Shallow vs Deep Copy Simulator
  const [copyMode, setCopyMode] = useState<'shallow' | 'deep'>('shallow');
  const [heapA, setHeapA] = useState<number[]>([10, 20, 30]);
  const [heapB, setHeapB] = useState<number[]>([10, 20, 30]);
  const [aDestroyed, setADestroyed] = useState(false);
  const [bDestroyed, setBDestroyed] = useState(false);
  const [doubleFreeCrash, setDoubleFreeCrash] = useState(false);
  const [simLog, setSimLog] = useState<string>('已执行 GArray b = a; 试试修改 b[0] 或依次析构 b 和 a！');

  // Stage 2: Assemble operator=
  const [assembled, setAssembled] = useState<string[]>([]);
  const [assembleError, setAssembleError] = useState<string | null>(null);
  const [assembleWin, setAssembleWin] = useState(false);

  // Stage 3: Bag 25% Shrink Hysteresis
  const [bagItems, setBagItems] = useState<number[]>([12, 25, 38, 44]);
  const [bagCap, setBagCap] = useState<number>(4);
  const [resizeCount25, setResizeCount25] = useState(0);
  const [bagMsg, setBagMsg] = useState('当前 size=4, cap=4（100% 满）。点「插入」将触发 ×2 扩容！');

  const resetShallow = (mode: 'shallow' | 'deep') => {
    setCopyMode(mode);
    setHeapA([10, 20, 30]);
    setHeapB([10, 20, 30]);
    setADestroyed(false);
    setBDestroyed(false);
    setDoubleFreeCrash(false);
    setSimLog(
      mode === 'shallow'
        ? '⚠️ 浅拷贝：a.data_ 与 b.data_ 指向同一个堆地址 0x8010！'
        : '✅ 深拷贝：a.data_ 指 0x8010，b.data_ 拥有独立堆块 0x9040！'
    );
  };

  const mutateB0 = () => {
    if (bDestroyed) return;
    if (copyMode === 'shallow' && aDestroyed) {
      setDoubleFreeCrash(true);
      setSimLog('💥 Use-After-Free！a 已经释放了共享堆块 0x8010，现在通过 b[0] = 999 写入已释放内存触发崩溃！');
      return;
    }
    if (copyMode === 'shallow') {
      setHeapA([999, 20, 30]);
      setSimLog('😱 污染事故！你只改了 b[0] = 999，但因为共享堆指针，a[0] 也瞬间被改成了 999！');
    } else {
      setHeapB([999, 20, 30]);
      setSimLog('✅ 完全隔离！b[0] 变成 999，a[0] 依然完好无损保持 10！');
    }
  };

  const destroyB = () => {
    if (bDestroyed) return;
    setBDestroyed(true);
    if (copyMode === 'shallow' && aDestroyed) {
      setDoubleFreeCrash(true);
      setSimLog('💥 DOUBLE FREE 蓝屏崩溃！b 试图第二次释放已经被 a 释放过的 0x8010！');
    } else {
      setSimLog(
        copyMode === 'shallow'
          ? '🔥 ~GArray(b) 执行 delete[] 0x8010！现在 a.data_ 已经成了指向废墟的悬空指针！'
          : '✅ ~GArray(b) 安全释放 0x9040，a 的 0x8010 毫发无伤！'
      );
    }
  };

  const destroyA = () => {
    if (aDestroyed) return;
    setADestroyed(true);
    if (copyMode === 'shallow' && bDestroyed) {
      setDoubleFreeCrash(true);
      setSimLog('💥 DOUBLE FREE 蓝屏崩溃！a 试图第二次释放已经被 b 释放过的 0x8010！');
    } else if (copyMode === 'shallow') {
      setSimLog('🔥 ~GArray(a) 执行 delete[] 0x8010！现在 b.data_ 成了指向废墟的悬空指针！');
    } else {
      setSimLog('✅ ~GArray(a) 安全释放 0x8010，程序优雅退出！');
    }
  };

  const pickStep = (step: string) => {
    const expected = CORRECT_OP_EQ_ORDER[assembled.length];
    if (step === expected) {
      const next = [...assembled, step];
      setAssembled(next);
      setAssembleError(null);
      if (next.length === CORRECT_OP_EQ_ORDER.length) {
        setAssembleWin(true);
        recordGameLabDone('w60-bigthree', 3);
      }
    } else {
      setAssembleError(
        `顺序不对！第 ${assembled.length + 1} 步应该先做「${expected.split('//')[1]?.trim() ?? expected}」，否则可能自赋值炸毁源数据或内存泄漏！`
      );
    }
  };

  const bagInsert = () => {
    const val = Math.floor(Math.random() * 90) + 10;
    const nextItems = [...bagItems, val];
    let nextCap = bagCap;
    if (nextItems.length > bagCap) {
      nextCap = Math.max(1, bagCap * 2);
      setResizeCount25((c) => c + 1);
      setBagMsg(`🚀 满格触发 ×2 扩容！cap ${bagCap} → ${nextCap}，搬家复制完成并插入 ${val}。`);
    } else {
      setBagMsg(`插入 ${val}，当前负载 ${nextItems.length}/${nextCap} (${Math.round((nextItems.length / nextCap) * 100)}%)。`);
    }
    setBagItems(nextItems);
    setBagCap(nextCap);
  };

  const bagErase = () => {
    if (bagItems.length === 0) return;
    const removed = bagItems[bagItems.length - 1];
    const nextItems = bagItems.slice(0, -1);
    let nextCap = bagCap;
    if (nextCap > 2 && nextItems.length <= nextCap / 4) {
      nextCap = Math.floor(nextCap / 2);
      setResizeCount25((c) => c + 1);
      setBagMsg(`📉 删除 ${removed} 后跌至 ≤ 25% 阈值！触发 ÷2 安全缩容：cap ${bagCap} → ${nextCap}（新负载 50%，防止抖动！）。`);
    } else {
      setBagMsg(`删除 ${removed}，负载 ${nextItems.length}/${nextCap}（未跌破 25% 不缩容，避免临界点抖动）。`);
    }
    setBagItems(nextItems);
    setBagCap(nextCap);
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap gap-2">
        {(
          [
            { id: 'shallow', label: '1. 浅拷贝灾难模拟' },
            { id: 'assemble', label: '2. 组装 operator= 拆弹' },
            { id: 'bag', label: '3. HW7 Bag 25% 缩容滞回' },
          ] as const
        ).map((t) => (
          <button
            key={t.id}
            onClick={() => setTab(t.id)}
            className={`px-4 py-2 rounded-xl text-xs font-semibold border transition ${
              tab === t.id
                ? 'bg-indigo-600 border-indigo-400 text-white'
                : 'bg-slate-900 border-slate-800 text-slate-300 hover:border-slate-600'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* STAGE 1 */}
      {tab === 'shallow' && (
        <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex gap-2">
              <button
                onClick={() => resetShallow('shallow')}
                className={`px-3.5 py-2 rounded-xl text-xs font-semibold border ${
                  copyMode === 'shallow'
                    ? 'bg-rose-600/30 border-rose-400 text-rose-100'
                    : 'bg-slate-800 border-slate-700 text-slate-300'
                }`}
              >
                ⚠️ 默认浅拷贝（危险）
              </button>
              <button
                onClick={() => resetShallow('deep')}
                className={`px-3.5 py-2 rounded-xl text-xs font-semibold border ${
                  copyMode === 'deep'
                    ? 'bg-emerald-600/30 border-emerald-400 text-emerald-100'
                    : 'bg-slate-800 border-slate-700 text-slate-300'
                }`}
              >
                🛡️ 自定义深拷贝（Big Three）
              </button>
            </div>
            <div className="flex flex-wrap gap-2">
              <button
                onClick={mutateB0}
                disabled={bDestroyed}
                className="px-3 py-2 rounded-lg bg-amber-600 hover:bg-amber-500 disabled:opacity-40 text-xs font-semibold text-white"
              >
                修改 b[0] = 999
              </button>
              <button
                onClick={destroyB}
                disabled={bDestroyed}
                className="px-3 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 disabled:opacity-40 text-xs font-semibold text-rose-300 border border-slate-700"
              >
                析构 b (~GArray)
              </button>
              <button
                onClick={destroyA}
                disabled={aDestroyed}
                className="px-3 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 disabled:opacity-40 text-xs font-semibold text-rose-300 border border-slate-700"
              >
                析构 a (~GArray)
              </button>
            </div>
          </div>

          <div
            className={`p-4 rounded-xl border text-sm font-medium ${
              doubleFreeCrash
                ? 'bg-rose-950/60 border-rose-500 text-rose-200 animate-pulse'
                : 'bg-slate-950/80 border-slate-800 text-slate-200'
            }`}
          >
            {simLog}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Objects */}
            <div className="space-y-3">
              <div
                className={`p-4 rounded-xl bg-slate-950 border ${
                  aDestroyed ? 'border-dashed border-slate-700 opacity-50' : 'border-indigo-500/40'
                }`}
              >
                <div className="text-xs font-mono text-indigo-300">
                  对象 a（栈）{aDestroyed ? '· 已析构' : ''}
                </div>
                <div className="text-sm font-mono text-white mt-1">
                  data_ = <span className="text-amber-300">0x8010</span>
                </div>
              </div>
              <div
                className={`p-4 rounded-xl bg-slate-950 border ${
                  bDestroyed ? 'border-dashed border-slate-700 opacity-50' : 'border-emerald-500/40'
                }`}
              >
                <div className="text-xs font-mono text-emerald-300">
                  对象 b（栈）{bDestroyed ? '· 已析构' : ''}
                </div>
                <div className="text-sm font-mono text-white mt-1">
                  data_ ={' '}
                  <span className={copyMode === 'shallow' ? 'text-rose-400 font-bold' : 'text-emerald-300'}>
                    {copyMode === 'shallow' ? '0x8010 (与 a 撞地址!)' : '0x9040 (独立堆块)'}
                  </span>
                </div>
              </div>
            </div>

            {/* Heap */}
            <div className="space-y-3">
              <div
                className={`p-4 rounded-xl border ${
                  (copyMode === 'shallow' && (aDestroyed || bDestroyed)) || (copyMode === 'deep' && aDestroyed)
                    ? 'bg-rose-950/40 border-rose-500'
                    : 'bg-slate-950 border-slate-700'
                }`}
              >
                <div className="text-xs font-mono text-slate-400">
                  Heap @ 0x8010{' '}
                  {copyMode === 'shallow' && (aDestroyed || bDestroyed)
                    ? '🔥 已被释放！'
                    : copyMode === 'deep' && aDestroyed
                    ? '✓ 已安全释放'
                    : ''}
                </div>
                <div className="flex gap-2 mt-2">
                  {heapA.map((v, i) => (
                    <div
                      key={i}
                      className="flex-1 py-2 rounded-lg bg-slate-900 border border-slate-700 text-center font-mono text-sm font-bold text-white"
                    >
                      {(copyMode === 'shallow' && (aDestroyed || bDestroyed)) || (copyMode === 'deep' && aDestroyed)
                        ? '☠️'
                        : v}
                    </div>
                  ))}
                </div>
              </div>

              {copyMode === 'deep' && (
                <div
                  className={`p-4 rounded-xl border ${
                    bDestroyed ? 'border-dashed border-slate-700 opacity-50' : 'bg-slate-950 border-emerald-500/40'
                  }`}
                >
                  <div className="text-xs font-mono text-emerald-300">
                    Heap @ 0x9040 {bDestroyed ? '✓ 已安全释放' : ''}
                  </div>
                  <div className="flex gap-2 mt-2">
                    {heapB.map((v, i) => (
                      <div
                        key={i}
                        className="flex-1 py-2 rounded-lg bg-slate-900 border border-emerald-500/30 text-center font-mono text-sm font-bold text-emerald-200"
                      >
                        {bDestroyed ? 'FREED' : v}
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* STAGE 2: Assemble operator= */}
      {tab === 'assemble' && (
        <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-6 space-y-5">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-base font-bold text-white">
                按正确顺序点击下方代码块，组装安全的 <code className="text-indigo-300">GArray& operator=(const GArray& rhs)</code>
              </h3>
              <p className="text-xs text-slate-400 mt-1">
                注意自赋值防线和 Mike 在 HW6 Parity 曾漏写的末尾 return *this;！
              </p>
            </div>
            <button
              onClick={() => {
                setAssembled([]);
                setAssembleError(null);
                setAssembleWin(false);
              }}
              className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-slate-300"
            >
              <RotateCcw className="w-3.5 h-3.5" /> 重来
            </button>
          </div>

          {assembleError && (
            <div className="p-3.5 rounded-xl bg-rose-950/40 border border-rose-500/50 text-xs text-rose-200 flex items-center gap-2">
              <Flame className="w-4 h-4 shrink-0" />
              {assembleError}
            </div>
          )}

          {assembleWin && (
            <div className="p-4 rounded-xl bg-emerald-950/40 border border-emerald-400 text-sm text-emerald-200 flex items-center gap-2 font-semibold">
              <CheckCircle2 className="w-5 h-5 text-emerald-400" />
              拆弹成功！你的 operator= 完美防御自赋值、零内存泄漏、支持链式赋值！已解锁本关 3 星徽章！
            </div>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <div className="space-y-2">
              <div className="text-xs font-mono text-slate-400">待选语句块（点击依次装配）</div>
              {SHUFFLED_STEPS.map((st) => {
                const used = assembled.includes(st);
                return (
                  <button
                    key={st}
                    disabled={used}
                    onClick={() => pickStep(st)}
                    className={`w-full text-left p-3 rounded-xl border font-mono text-xs transition ${
                      used
                        ? 'bg-slate-950/30 border-slate-800 text-slate-600 line-through'
                        : 'bg-slate-950 border-slate-700 text-slate-200 hover:border-indigo-400'
                    }`}
                  >
                    {st}
                  </button>
                );
              })}
            </div>

            <div className="rounded-xl bg-slate-950 border border-indigo-500/30 p-4 font-mono text-xs space-y-2">
              <div className="text-indigo-300">GArray& GArray::operator=(const GArray& rhs) {'{'}</div>
              {assembled.length === 0 && (
                <div className="text-slate-600 pl-4 py-6">// 从左侧点击第 1 步开始组装...</div>
              )}
              {assembled.map((st, idx) => (
                <div
                  key={st}
                  className="pl-4 py-1.5 rounded bg-emerald-500/10 border-l-2 border-emerald-400 text-emerald-200"
                >
                  <span className="opacity-50 mr-2">{idx + 1}.</span>
                  {st}
                </div>
              ))}
              <div className="text-indigo-300">{'}'}</div>
            </div>
          </div>
        </div>
      )}

      {/* STAGE 3: Bag 25% Shrink */}
      {tab === 'bag' && (
        <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="text-base font-bold text-white flex items-center gap-2">
                <Layers className="w-4 h-4 text-indigo-400" />
                HW7 <code className="text-indigo-300">Bag&lt;T&gt;</code> 翻倍扩容 & 25% 滞回缩容沙盒
              </h3>
              <p className="text-xs text-slate-400 mt-1">
                Mike 笔记：「插入时翻倍，删除到 1/4 再缩一半，防止在临界点反复扩容缩容！」
              </p>
            </div>
            <div className="flex gap-2">
              <button
                onClick={bagInsert}
                className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-xs font-semibold text-white"
              >
                <Plus className="w-4 h-4" /> insert()
              </button>
              <button
                onClick={bagErase}
                disabled={bagItems.length === 0}
                className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-rose-600 hover:bg-rose-500 disabled:opacity-40 text-xs font-semibold text-white"
              >
                <Trash2 className="w-4 h-4" /> erase_one()
              </button>
            </div>
          </div>

          <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 text-sm text-indigo-200 flex items-center justify-between">
            <span>{bagMsg}</span>
            <span className="font-mono text-xs text-amber-300 shrink-0 ml-3">
              累计搬家次数：{resizeCount25}
            </span>
          </div>

          {/* Capacity Grid */}
          <div className="space-y-2">
            <div className="flex justify-between text-xs font-mono text-slate-400">
              <span>size_ = {bagItems.length}</span>
              <span>25% 缩容线 = {(bagCap / 4).toFixed(1)}</span>
              <span>cap_ = {bagCap}</span>
            </div>
            <div className="grid grid-cols-4 sm:grid-cols-8 gap-2">
              {Array.from({ length: bagCap }).map((_, idx) => {
                const filled = idx < bagItems.length;
                return (
                  <div
                    key={idx}
                    className={`py-3 rounded-xl border text-center font-mono text-sm font-bold transition ${
                      filled
                        ? 'bg-indigo-600/30 border-indigo-400 text-white'
                        : 'bg-slate-950/60 border-dashed border-slate-800 text-slate-600'
                    }`}
                  >
                    {filled ? bagItems[idx] : '空'}
                  </div>
                );
              })}
            </div>
          </div>

          <div className="p-3 rounded-xl bg-emerald-950/20 border border-emerald-500/30 text-xs text-emerald-200 flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 shrink-0" />
            试着把容量扩到 8，然后在 4 个和 5 个元素之间来回插删——你会发现 25% 滞回策略 0 次搬家！
          </div>
        </div>
      )}
    </div>
  );
};
