import React, { useMemo, useState } from 'react';
import { CheckCircle2, Scissors, Sliders, Sparkles } from 'lucide-react';
import { useProgress } from '../../store/progress';
import { useTheme } from '../../store/theme';

// Deterministic 36 points in [0,1]^2 labeled by HW6 Part 2 boundary: X1 + X2 > 1
const POINTS = Array.from({ length: 36 }, (_, i) => {
  const row = Math.floor(i / 6);
  const col = i % 6;
  const x = Number(((col + 0.5) / 6 + ((i * 17) % 5 - 2) * 0.025).toFixed(2));
  const y = Number(((row + 0.5) / 6 + ((i * 13) % 5 - 2) * 0.025).toFixed(2));
  return { x: Math.min(0.96, Math.max(0.04, x)), y: Math.min(0.96, Math.max(0.04, y)), label: x + y > 1 ? 1 : 0 };
});

export const World62PolyMlLab: React.FC = () => {
  const [tab, setTab] = useState<'slicing' | 'ml'>('slicing');
  const { recordGameLabDone } = useProgress();
  const { theme } = useTheme();
  const isLight = theme === 'light';

  // Stage 1: Object Slicing X-Ray
  const [container, setContainer] = useState<'value' | 'pointer'>('value');
  const [isVirtual, setIsVirtual] = useState(false);

  // Stage 2: 2D Linear vs Decision Tree Playground
  const [modelType, setModelType] = useState<'linear' | 'tree'>('tree');
  const [linBias, setLinBias] = useState(1.0); // x + y > linBias
  const [treeX, setTreeX] = useState(0.5);
  const [treeY, setTreeY] = useState(0.5);

  const slicingPerfect = container === 'pointer' && isVirtual;

  const evalResult = useMemo(() => {
    let correct = 0;
    for (const p of POINTS) {
      let pred: number;
      if (modelType === 'linear') {
        pred = p.x + p.y > linBias ? 1 : 0;
      } else {
        // max_depth=2 axis-aligned tree: if x > treeX -> 1 else (y > treeY ? 1 : 0)
        pred = p.x > treeX ? (p.y > 0.25 ? 1 : 0) : p.y > treeY ? 1 : 0;
      }
      if (pred === p.label) correct++;
    }
    return { correct, total: POINTS.length, acc: Math.round((correct / POINTS.length) * 100) };
  }, [modelType, linBias, treeX, treeY]);

  const checkWinMl = (nextType: 'linear' | 'tree', nextBias: number) => {
    if (nextType === 'linear' && Math.abs(nextBias - 1.0) <= 0.05) {
      recordGameLabDone('w62-polyml', 3);
    }
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap gap-2">
        <button
          onClick={() => setTab('slicing')}
          className={`px-4 py-2 rounded-xl text-xs font-semibold border transition ${
            tab === 'slicing'
              ? 'bg-rose-600 border-rose-400 text-white'
              : 'bg-slate-900 border-slate-800 text-slate-300'
          }`}
        >
          1. HW3 对象切片 X 光机（Post / IncomingPost）
        </button>
        <button
          onClick={() => setTab('ml')}
          className={`px-4 py-2 rounded-xl text-xs font-semibold border transition ${
            tab === 'ml'
              ? 'bg-rose-600 border-rose-400 text-white'
              : 'bg-slate-900 border-slate-800 text-slate-300'
          }`}
        >
          2. HW6 2D 分类边界画板（线性 vs 决策树）
        </button>
      </div>

      {/* STAGE 1: Object Slicing X-Ray */}
      {tab === 'slicing' && (
        <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h3 className="text-base font-bold text-white flex items-center gap-2">
                <Scissors className="w-4 h-4 text-rose-400" />
                把子类 <code className="text-amber-300">IncomingPost</code> 存入容器并调用 <code className="text-indigo-300">toString()</code>
              </h3>
              <p className="text-xs text-slate-400 mt-1">
                切换下方两个开关，亲眼透视 Object Slicing 与 virtual 动态派发！
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => {
                  const nextContainer = container === 'value' ? 'pointer' : 'value';
                  setContainer(nextContainer);
                  if (nextContainer === 'pointer' && isVirtual) recordGameLabDone('w62-polyml', 3);
                }}
                className={`px-3.5 py-2 rounded-xl text-xs font-mono font-semibold border transition ${
                  container === 'pointer'
                    ? 'bg-emerald-600/30 border-emerald-400 text-emerald-100'
                    : 'bg-rose-600/30 border-rose-400 text-rose-100'
                }`}
              >
                容器：{container === 'value' ? 'vector<Post>（按值）' : 'vector<Post*>（指针）'}
              </button>
              <button
                onClick={() => {
                  const next = !isVirtual;
                  setIsVirtual(next);
                  if (container === 'pointer' && next) recordGameLabDone('w62-polyml', 3);
                }}
                className={`px-3.5 py-2 rounded-xl text-xs font-mono font-semibold border transition ${
                  isVirtual
                    ? 'bg-indigo-600/30 border-indigo-400 text-indigo-100'
                    : 'bg-slate-800 border-slate-700 text-slate-300'
                }`}
              >
                基类方法：{isVirtual ? 'virtual toString()' : '非虚 toString()'}
              </button>
            </div>
          </div>

          {/* X-Ray Memory View */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="p-5 rounded-2xl bg-slate-950 border border-slate-800 space-y-3">
              <div className="text-xs font-mono text-slate-400">内存 X 光透视图</div>
              <div className="rounded-xl border border-indigo-500/40 bg-indigo-950/20 p-3 font-mono text-xs space-y-1">
                <div className="text-indigo-300 font-bold">Post 基类部分（保留）</div>
                <div className="text-slate-200">message_ = "Hi Aled!"</div>
                <div className="text-slate-200">likes_ = 5</div>
              </div>

              <div
                className={`rounded-xl border p-3 font-mono text-xs space-y-1 transition-all ${
                  container === 'value'
                    ? 'border-dashed border-rose-500 bg-rose-950/35 opacity-60 line-through'
                    : 'border-emerald-500/50 bg-emerald-950/25'
                }`}
              >
                <div className={container === 'value' ? 'text-rose-300 font-bold' : 'text-emerald-300 font-bold'}>
                  {container === 'value'
                    ? '✂️ IncomingPost 子类字段已被一刀切片丢弃！'
                    : '✅ IncomingPost 子类字段完整保留在堆上！'}
                </div>
                <div className="text-slate-200">author_ = "Sandhya"</div>
                <div className="text-slate-200">isPublic_ = false</div>
              </div>
            </div>

            <div className="p-5 rounded-2xl bg-slate-950 border border-slate-800 flex flex-col justify-between gap-4">
              <div className="space-y-2">
                <div className="text-xs font-mono text-slate-400">运行时调用输出：p-&gt;toString()</div>
                <div
                  className={`p-4 rounded-xl border font-mono text-sm ${
                    slicingPerfect
                      ? 'bg-emerald-950/35 border-emerald-400 text-emerald-100'
                      : 'bg-amber-950/25 border-amber-500/40 text-amber-200'
                  }`}
                >
                  {slicingPerfect
                    ? '"Sandhya wrote (private): Hi Aled! (Liked by 5 people)"'
                    : '"Hi Aled! (Liked by 5 people)"   // ❌ 丢失作者与私密标记！'}
                </div>
              </div>

              <div className="text-xs text-slate-300 leading-relaxed">
                {container === 'value' ? (
                  <span>
                    <strong className="text-rose-300">诊断：</strong>按值存入 vector&lt;Post&gt; 触发了对象切片！就算加上 virtual 也救不回已经切掉的子类字段！
                  </span>
                ) : !isVirtual ? (
                  <span>
                    <strong className="text-amber-300">诊断：</strong>堆对象虽完好无损，但基类缺少 <code className="text-indigo-300">virtual</code>，编译器走静态绑定依然调了 Post::toString()！
                  </span>
                ) : (
                  <span className="text-emerald-300 font-semibold flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 shrink-0" />
                    双条件齐备（指针容器 + virtual vtable），完美实现运行时多态！
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* STAGE 2: 2D Linear vs Decision Tree */}
      {tab === 'ml' && (
        <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="text-base font-bold text-white flex items-center gap-2">
                <Sliders className="w-4 h-4 text-emerald-400" />
                HW6 Part 2 实验：真实斜线边界 <code className="text-amber-300">X₁ + X₂ &gt; 1</code>
              </h3>
              <p className="text-xs text-slate-400 mt-0.5">
                对比轴对齐决策树（max_depth=2）与线性分类器（LogisticRegression），秒懂维度灾难！
              </p>
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => setModelType('tree')}
                className={`px-3.5 py-2 rounded-xl text-xs font-semibold border ${
                  modelType === 'tree'
                    ? 'bg-amber-600 border-amber-400 text-white'
                    : 'bg-slate-950 border-slate-800 text-slate-300'
                }`}
              >
                🌳 浅层决策树（轴对齐切分）
              </button>
              <button
                onClick={() => {
                  setModelType('linear');
                  checkWinMl('linear', linBias);
                }}
                className={`px-3.5 py-2 rounded-xl text-xs font-semibold border ${
                  modelType === 'linear'
                    ? 'bg-emerald-600 border-emerald-400 text-white'
                    : 'bg-slate-950 border-slate-800 text-slate-300'
                }`}
              >
                📈 线性分类器（斜线切分）
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
            {/* 2D Scatter Canvas */}
            <div className="lg:col-span-7 rounded-2xl bg-slate-950 border border-slate-800 p-4 flex justify-center">
              <svg viewBox="0 0 320 320" className="w-full max-w-[320px] h-auto">
                <rect
                  x="20"
                  y="20"
                  width="280"
                  height="280"
                  fill={isLight ? '#ffffff' : '#090d16'}
                  stroke={isLight ? '#94a3b8' : '#334155'}
                />

                {/* Model Boundary */}
                {modelType === 'linear' ? (
                  <line
                    x1={20 + Math.max(0, linBias - 1) * 280}
                    y1={300 - Math.min(1, linBias) * 280}
                    x2={20 + Math.min(1, linBias) * 280}
                    y2={300 - Math.max(0, linBias - 1) * 280}
                    stroke="#34d399"
                    strokeWidth={3}
                  />
                ) : (
                  <>
                    <line
                      x1={20 + treeX * 280}
                      y1={20}
                      x2={20 + treeX * 280}
                      y2={300}
                      stroke="#fbbf24"
                      strokeWidth={2.5}
                      strokeDasharray="6 4"
                    />
                    <line
                      x1={20}
                      y1={300 - treeY * 280}
                      x2={20 + treeX * 280}
                      y2={300 - treeY * 280}
                      stroke="#fbbf24"
                      strokeWidth={2.5}
                      strokeDasharray="6 4"
                    />
                    <line
                      x1={20 + treeX * 280}
                      y1={300 - 0.25 * 280}
                      x2={300}
                      y2={300 - 0.25 * 280}
                      stroke="#fbbf24"
                      strokeWidth={2.5}
                      strokeDasharray="6 4"
                    />
                  </>
                )}

                {POINTS.map((p, idx) => {
                  const cx = 20 + p.x * 280;
                  const cy = 300 - p.y * 280;
                  const pred =
                    modelType === 'linear'
                      ? p.x + p.y > linBias
                        ? 1
                        : 0
                      : p.x > treeX
                      ? p.y > 0.25
                        ? 1
                        : 0
                      : p.y > treeY
                      ? 1
                      : 0;
                  const wrong = pred !== p.label;
                  return (
                    <circle
                      key={idx}
                      cx={cx}
                      cy={cy}
                      r={wrong ? 6.5 : 5}
                      fill={p.label === 1 ? '#6366f1' : '#f43f5e'}
                      stroke={wrong ? '#fde047' : 'none'}
                      strokeWidth={wrong ? 2.5 : 0}
                    />
                  );
                })}
                <text x="160" y="316" textAnchor="middle" fill={isLight ? '#334155' : '#94a3b8'} fontSize="11" fontFamily="monospace">
                  X₁ (0 → 1)
                </text>
                <text x="10" y="160" textAnchor="middle" fill={isLight ? '#334155' : '#94a3b8'} fontSize="11" fontFamily="monospace" transform="rotate(-90 10 160)">
                  X₂ (0 → 1)
                </text>
              </svg>
            </div>

            {/* Controls & Accuracy */}
            <div className="lg:col-span-5 space-y-4">
              <div className="p-4 rounded-xl bg-slate-950 border border-slate-800">
                <div className="text-xs text-slate-400">当前分类准确率（黄圈为分错样本）</div>
                <div
                  className={`text-3xl font-mono font-extrabold mt-1 ${
                    evalResult.acc === 100 ? 'text-emerald-400' : 'text-amber-300'
                  }`}
                >
                  {evalResult.acc}%{' '}
                  <span className="text-sm font-normal text-slate-400">
                    ({evalResult.correct}/{evalResult.total})
                  </span>
                </div>
              </div>

              {modelType === 'linear' ? (
                <div className="p-4 rounded-xl bg-slate-950 border border-emerald-500/35 space-y-2">
                  <div className="flex justify-between text-xs font-mono text-emerald-300">
                    <span>调整截距 b（X₁ + X₂ &gt; b）</span>
                    <span>b = {linBias.toFixed(2)}</span>
                  </div>
                  <input
                    type="range"
                    min="0.4"
                    max="1.6"
                    step="0.05"
                    value={linBias}
                    onChange={(e) => {
                      const v = parseFloat(e.target.value);
                      setLinBias(v);
                      checkWinMl('linear', v);
                    }}
                    className="w-full accent-emerald-500"
                  />
                </div>
              ) : (
                <div className="p-4 rounded-xl bg-slate-950 border border-amber-500/35 space-y-3">
                  <div>
                    <div className="flex justify-between text-xs font-mono text-amber-300">
                      <span>第一刀垂直切分 X₁</span>
                      <span>{treeX.toFixed(2)}</span>
                    </div>
                    <input
                      type="range"
                      min="0.15"
                      max="0.85"
                      step="0.05"
                      value={treeX}
                      onChange={(e) => setTreeX(parseFloat(e.target.value))}
                      className="w-full accent-amber-500"
                    />
                  </div>
                  <div>
                    <div className="flex justify-between text-xs font-mono text-amber-300">
                      <span>左区水平切分 X₂</span>
                      <span>{treeY.toFixed(2)}</span>
                    </div>
                    <input
                      type="range"
                      min="0.15"
                      max="0.85"
                      step="0.05"
                      value={treeY}
                      onChange={(e) => setTreeY(parseFloat(e.target.value))}
                      className="w-full accent-amber-500"
                    />
                  </div>
                </div>
              )}

              <div className="p-3.5 rounded-xl bg-indigo-950/25 border border-indigo-500/30 text-xs text-indigo-200 leading-relaxed flex items-start gap-2">
                <Sparkles className="w-4 h-4 shrink-0 text-amber-300 mt-0.5" />
                <span>
                  Mike HW6 Extra Credit 洞察：在 d 维超立方体中，线性模型只需 d+1 个权重就能一刀切准，而轴对齐决策树需要指数级叶节点 Ω(2ᵈ/√d) 才能贴合斜超平面！
                </span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
