import React, { useState } from 'react';
import { AlertTriangle, CheckCircle2, Flame, RotateCcw, TreePine } from 'lucide-react';
import { useProgress } from '../../store/progress';
import { useLang } from '../../store/language';
import { useTheme } from '../../store/theme';

interface BstNodeVisual {
  val: number;
  x: number;
  y: number;
  left?: number;
  right?: number;
}

// Classic CSCI 61 BST:
//         50
//       /    \
//     30      70
//    /  \    /  \
//   20  40  60  80
//             \
//             65
const TREE_NODES: BstNodeVisual[] = [
  { val: 50, x: 240, y: 36, left: 30, right: 70 },
  { val: 30, x: 130, y: 102, left: 20, right: 40 },
  { val: 70, x: 350, y: 102, left: 60, right: 80 },
  { val: 20, x: 75, y: 170 },
  { val: 40, x: 185, y: 170 },
  { val: 60, x: 295, y: 170, right: 65 },
  { val: 80, x: 405, y: 170 },
  { val: 65, x: 335, y: 232 },
];

const EXPECTED_ORDERS: Record<'pre' | 'in' | 'post' | 'level', number[]> = {
  pre: [50, 30, 20, 40, 70, 60, 65, 80],
  in: [20, 30, 40, 50, 60, 65, 70, 80],
  post: [20, 40, 30, 65, 60, 80, 70, 50],
  level: [50, 30, 70, 20, 40, 60, 80, 65],
};

export const World61BstTraversalLab: React.FC = () => {
  const { t } = useLang();
  const { theme } = useTheme();
  const isLight = theme === 'light';
  const { recordGameLabDone } = useProgress();

  const [tab, setTab] = useState<'traverse' | 'delete' | 'skew'>('traverse');

  // Tab 1: Traversal Click Challenge
  const [orderType, setOrderType] = useState<'pre' | 'in' | 'post' | 'level'>('in');
  const [clicked, setClicked] = useState<number[]>([]);
  const [tMsg, setTMsg] = useState('');
  const [tErr, setTErr] = useState(false);

  // Tab 2: BST Delete Case 3 (Inorder Successor for deleting 50!)
  const [delStep, setDelStep] = useState<'pick' | 'done'>('pick');
  const [delMsg, setDelMsg] = useState('');
  const [delErr, setDelErr] = useState(false);

  // Tab 3: Sorted Insert Degeneration
  const [skewList, setSkewList] = useState<number[]>([50]);

  const expected = EXPECTED_ORDERS[orderType];
  const nodeMap = new Map(TREE_NODES.map((n) => [n.val, n]));

  const switchOrder = (next: 'pre' | 'in' | 'post' | 'level') => {
    setOrderType(next);
    setClicked([]);
    setTErr(false);
    setTMsg('');
  };

  const handleTraverseClick = (val: number) => {
    if (clicked.length >= expected.length) return;
    const target = expected[clicked.length];
    if (val === target) {
      const next = [...clicked, val];
      setClicked(next);
      setTErr(false);
      if (next.length === expected.length) {
        setTMsg(
          t(
            `🏆 完美通关！这就是完整的 ${orderType.toUpperCase()}-Order 遍历序列！`,
            `🏆 Cleared! Complete ${orderType.toUpperCase()}-Order traversal verified!`
          )
        );
        recordGameLabDone('w61-bst', 3);
      } else {
        setTMsg(
          t(
            `✓ 正确点亮 ${val}！（进度 ${next.length}/${expected.length}）`,
            `✓ Correct: ${val}! (${next.length}/${expected.length})`
          )
        );
      }
    } else {
      setTErr(true);
      const hintMap = {
        pre: t('Pre-Order 口诀：先根 → 再左子树 → 再右子树！', 'Pre-Order: Root → Left → Right!'),
        in: t('In-Order 口诀：先一路向左到底 → 再根 → 再右（BST 必得升序）！', 'In-Order: Left → Root → Right (always ascending in BST)!'),
        post: t('Post-Order 口诀：先左子树 → 再右子树 → 最后才轮到父节点！', 'Post-Order: Left → Right → Root (children before parent)!'),
        level: t('Level-Order（BFS 队列）：一层一层从左到右访问！', 'Level-Order (BFS Queue): top to bottom, left to right!'),
      };
      setTMsg(
        t(
          `⚠️ 选了 ${val}，但下一个应是 ${target}。提示：${hintMap[orderType]}`,
          `⚠️ Clicked ${val}, expected ${target}. Hint: ${hintMap[orderType]}`
        )
      );
    }
  };

  const handleDeletePick = (val: number) => {
    if (delStep === 'done') return;
    if (val === 60) {
      setDelStep('done');
      setDelErr(false);
      setDelMsg(
        t(
          '🏆 精准抓住 Inorder Successor（60）！60 替换 50，且 60 原位置的右孩子 65 自动接回 70 的左指针，整棵 BST 依然严格有序！',
          '🏆 Found the exact Inorder Successor (60)! 60 replaces 50, and 60’s right child (65) reattaches as 70’s left child — BST invariant preserved!'
        )
      );
      recordGameLabDone('w61-bst', 3);
    } else if (val === 40) {
      setDelErr(false);
      setDelMsg(
        t(
          '💡 40 是左子树最大值（Inorder Predecessor），理论上也可替换；但课堂课件标准用的是右子树最小值（Inorder Successor），再往右子树最左下找找看！',
          '💡 40 is the Inorder Predecessor (also valid in theory), but the lecture slides standard uses the Inorder Successor — minimum in the RIGHT subtree!'
        )
      );
    } else {
      setDelErr(true);
      setDelMsg(
        t(
          `❌ ${val} 不是 50 的 Inorder Successor！去 50 的右子树（70）里一路向左找到最小值！`,
          `❌ ${val} is not 50’s Inorder Successor! Go to 50’s right subtree (70) and walk all the way left!`
        )
      );
    }
  };

  const insertSkew = (v: number) => {
    if (skewList.includes(v) || skewList.length >= 6) return;
    setSkewList((prev) => [...prev, v]);
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap gap-2">
        <button
          onClick={() => setTab('traverse')}
          className={`px-4 py-2 rounded-xl text-xs font-semibold border transition ${
            tab === 'traverse'
              ? 'bg-emerald-600 border-emerald-400 text-white'
              : 'bg-slate-900 border-slate-800 text-slate-300'
          }`}
        >
          {t('1. 四大遍历点击闯关 (4B)', '1. Traversal Click Challenge (4B)')}
        </button>
        <button
          onClick={() => setTab('delete')}
          className={`px-4 py-2 rounded-xl text-xs font-semibold border transition ${
            tab === 'delete'
              ? 'bg-emerald-600 border-emerald-400 text-white'
              : 'bg-slate-900 border-slate-800 text-slate-300'
          }`}
        >
          {t('2. BST 双孩子删除抓 Inorder Successor (4C)', '2. BST 2-Child Delete: Inorder Successor (4C)')}
        </button>
        <button
          onClick={() => setTab('skew')}
          className={`px-4 py-2 rounded-xl text-xs font-semibold border transition ${
            tab === 'skew'
              ? 'bg-emerald-600 border-emerald-400 text-white'
              : 'bg-slate-900 border-slate-800 text-slate-300'
          }`}
        >
          {t('3. 有序插入退化链表演示 (Lec 25 / 4C)', '3. Sorted-Insert Skew Degeneration')}
        </button>
      </div>

      {/* TAB 1: TRAVERSALS */}
      {tab === 'traverse' && (
        <div className="rounded-2xl border border-slate-800 bg-slate-900/85 p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap gap-2">
              {(
                [
                  { id: 'pre', label: 'Pre-Order (根左右)' },
                  { id: 'in', label: 'In-Order (左根右)' },
                  { id: 'post', label: 'Post-Order (左右根)' },
                  { id: 'level', label: 'Level-Order (BFS)' },
                ] as const
              ).map((o) => (
                <button
                  key={o.id}
                  onClick={() => switchOrder(o.id)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition ${
                    orderType === o.id
                      ? 'bg-indigo-600 border-indigo-400 text-white'
                      : 'bg-slate-950 border-slate-800 text-slate-300'
                  }`}
                >
                  {o.label}
                </button>
              ))}
            </div>
            <button
              onClick={() => switchOrder(orderType)}
              className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-slate-300"
            >
              <RotateCcw className="w-3.5 h-3.5" /> {t('重置', 'Reset')}
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
            <div className="lg:col-span-7 rounded-2xl bg-slate-950 border border-slate-800 p-4 flex justify-center">
              <svg viewBox="0 0 480 265" className="w-full max-w-[480px] h-auto select-none">
                {TREE_NODES.map((n) => (
                  <React.Fragment key={`edges-${n.val}`}>
                    {n.left !== undefined && (
                      <line
                        x1={n.x}
                        y1={n.y}
                        x2={nodeMap.get(n.left)!.x}
                        y2={nodeMap.get(n.left)!.y}
                        stroke={isLight ? '#94a3b8' : '#334155'}
                        strokeWidth={2}
                      />
                    )}
                    {n.right !== undefined && (
                      <line
                        x1={n.x}
                        y1={n.y}
                        x2={nodeMap.get(n.right)!.x}
                        y2={nodeMap.get(n.right)!.y}
                        stroke={isLight ? '#94a3b8' : '#334155'}
                        strokeWidth={2}
                      />
                    )}
                  </React.Fragment>
                ))}
                {TREE_NODES.map((n) => {
                  const visitIdx = clicked.indexOf(n.val);
                  const visited = visitIdx !== -1;
                  return (
                    <g
                      key={n.val}
                      onClick={() => handleTraverseClick(n.val)}
                      className="cursor-pointer"
                    >
                      <circle
                        cx={n.x}
                        cy={n.y}
                        r={22}
                        fill={
                          visited
                            ? '#059669'
                            : isLight
                            ? '#ffffff'
                            : '#1e293b'
                        }
                        stroke={visited ? '#34d399' : isLight ? '#475569' : '#64748b'}
                        strokeWidth={2.5}
                      />
                      <text
                        x={n.x}
                        y={n.y + 4}
                        textAnchor="middle"
                        fill={visited ? '#ffffff' : isLight ? '#0f172a' : '#ffffff'}
                        fontSize="13"
                        fontWeight="bold"
                        fontFamily="monospace"
                      >
                        {n.val}
                      </text>
                      {visited && (
                        <text
                          x={n.x + 24}
                          y={n.y - 12}
                          fill="#10b981"
                          fontSize="11"
                          fontWeight="bold"
                          fontFamily="monospace"
                        >
                          #{visitIdx + 1}
                        </text>
                      )}
                    </g>
                  );
                })}
              </svg>
            </div>

            <div className="lg:col-span-5 space-y-3">
              <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
                <div className="text-xs font-mono text-indigo-300">
                  {t('你的点击遍历序列：', 'Your Traversal Output:')}
                </div>
                <div className="flex flex-wrap gap-1.5 min-h-[36px]">
                  {clicked.length === 0 ? (
                    <span className="text-xs text-slate-500 font-mono">
                      {t('请按顺序点击左侧树节点...', 'Click nodes on the tree in exact order...')}
                    </span>
                  ) : (
                    clicked.map((v, i) => (
                      <span
                        key={i}
                        className="px-2.5 py-1 rounded-lg bg-emerald-500/20 border border-emerald-400/50 font-mono text-xs font-bold text-emerald-200"
                      >
                        {v}
                      </span>
                    ))
                  )}
                </div>
              </div>

              {tMsg && (
                <div
                  className={`p-3.5 rounded-xl border text-xs leading-relaxed flex items-start gap-2 ${
                    tErr
                      ? 'bg-rose-950/40 border-rose-500 text-rose-200'
                      : 'bg-emerald-950/35 border-emerald-400 text-emerald-200 font-semibold'
                  }`}
                >
                  {tErr ? <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" /> : <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />}
                  <span>{tMsg}</span>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: DELETE 50 -> INORDER SUCCESSOR */}
      {tab === 'delete' && (
        <div className="rounded-2xl border border-slate-800 bg-slate-900/85 p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="text-base font-bold text-white flex items-center gap-2">
                <TreePine className="w-5 h-5 text-emerald-400" />
                {t('任务：删除双孩子根节点 50！点击它的 Inorder Successor 完成替换', 'Mission: Delete 2-child root 50! Click its Inorder Successor to promote')}
              </h3>
              <p className="text-xs text-slate-400 mt-0.5">
                {t('注意 60 还挂着一个右孩子 65，替换后 65 会自动接回 70 的左孩子！', 'Notice 60 has a right child (65) — promoting 60 reattaches 65 to 70->left!')}
              </p>
            </div>
            <button
              onClick={() => {
                setDelStep('pick');
                setDelMsg('');
                setDelErr(false);
              }}
              className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-slate-300"
            >
              <RotateCcw className="w-3.5 h-3.5" /> {t('重置', 'Reset')}
            </button>
          </div>

          <div className="rounded-2xl bg-slate-950 border border-slate-800 p-4 flex justify-center">
            <svg viewBox="0 0 480 265" className="w-full max-w-[480px] h-auto select-none">
              {TREE_NODES.filter((n) => !(delStep === 'done' && n.val === 65)).map((n) => {
                const displayVal = delStep === 'done' && n.val === 50 ? 60 : delStep === 'done' && n.val === 60 ? 65 : n.val;
                return (
                  <React.Fragment key={`del-e-${n.val}`}>
                    {n.left !== undefined && (
                      <line
                        x1={n.x}
                        y1={n.y}
                        x2={nodeMap.get(n.left)!.x}
                        y2={nodeMap.get(n.left)!.y}
                        stroke={isLight ? '#94a3b8' : '#334155'}
                        strokeWidth={2}
                      />
                    )}
                    {n.right !== undefined && !(delStep === 'done' && n.val === 60) && (
                      <line
                        x1={n.x}
                        y1={n.y}
                        x2={nodeMap.get(n.right)!.x}
                        y2={nodeMap.get(n.right)!.y}
                        stroke={isLight ? '#94a3b8' : '#334155'}
                        strokeWidth={2}
                      />
                    )}
                    <g onClick={() => handleDeletePick(n.val)} className="cursor-pointer">
                      <circle
                        cx={n.x}
                        cy={n.y}
                        r={22}
                        fill={
                          n.val === 50 && delStep === 'pick'
                            ? '#e11d48'
                            : delStep === 'done' && (n.val === 50 || n.val === 60)
                            ? '#059669'
                            : isLight
                            ? '#ffffff'
                            : '#1e293b'
                        }
                        stroke={
                          n.val === 50 && delStep === 'pick'
                            ? '#fb7185'
                            : delStep === 'done' && (n.val === 50 || n.val === 60)
                            ? '#34d399'
                            : isLight
                            ? '#475569'
                            : '#64748b'
                        }
                        strokeWidth={2.5}
                      />
                      <text
                        x={n.x}
                        y={n.y + 4}
                        textAnchor="middle"
                        fill={
                          (n.val === 50 && delStep === 'pick') || (delStep === 'done' && (n.val === 50 || n.val === 60))
                            ? '#ffffff'
                            : isLight
                            ? '#0f172a'
                            : '#ffffff'
                        }
                        fontSize="13"
                        fontWeight="bold"
                        fontFamily="monospace"
                      >
                        {displayVal}
                      </text>
                    </g>
                  </React.Fragment>
                );
              })}
            </svg>
          </div>

          {delMsg && (
            <div
              className={`p-4 rounded-xl border text-sm ${
                delErr
                  ? 'bg-rose-950/40 border-rose-500 text-rose-200'
                  : 'bg-emerald-950/35 border-emerald-400 text-emerald-200 font-semibold'
              }`}
            >
              {delMsg}
            </div>
          )}
        </div>
      )}

      {/* TAB 3: SORTED INSERT DEGENERATION */}
      {tab === 'skew' && (
        <div className="rounded-2xl border border-slate-800 bg-slate-900/85 p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="text-base font-bold text-white flex items-center gap-2">
                <Flame className="w-5 h-5 text-amber-400" />
                {t('亲眼目睹：按升序插入如何把 BST 彻底拉成 O(n) 单链表！', 'Watch Sorted Inserts Degenerate a BST Into an O(n) Linked List!')}
              </h3>
              <p className="text-xs text-slate-400 mt-0.5">
                {t('这正是为什么 CSCI 61 必须引入自平衡 B-Tree 的根本动机！', 'This is the exact motivation for balanced B-Trees in CSCI 61!')}
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              {[60, 70, 80, 90, 100].map((v, idx) => {
                const nextAllowed = idx === skewList.length - 1;
                const alreadyIn = skewList.includes(v);
                return (
                  <button
                    key={v}
                    disabled={alreadyIn || !nextAllowed}
                    onClick={() => insertSkew(v)}
                    className="px-3 py-1.5 rounded-lg bg-amber-600 hover:bg-amber-500 disabled:opacity-40 text-white text-xs font-mono font-bold"
                  >
                    + insert({v})
                  </button>
                );
              })}
              <button
                onClick={() => setSkewList([50])}
                className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-slate-300"
              >
                {t('重置', 'Reset')}
              </button>
            </div>
          </div>

          <div className="rounded-2xl bg-slate-950 border border-slate-800 p-5 overflow-x-auto">
            <div className="flex flex-col gap-2 font-mono text-xs">
              {skewList.map((val, i) => (
                <div
                  key={val}
                  style={{ marginLeft: `${i * 52}px` }}
                  className="inline-flex items-center gap-2"
                >
                  {i > 0 && <span className="text-rose-400">↘ right →</span>}
                  <span className="px-3.5 py-2 rounded-xl bg-rose-950/40 border border-rose-500/60 text-white font-bold">
                    {val} (depth={i})
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="p-3.5 rounded-xl bg-amber-950/20 border border-amber-500/35 text-xs text-amber-200">
            {t(
              `当前节点数 n = ${skewList.length}，树高 h = ${skewList.length - 1}（退化为 O(n)！平衡 BST 只需 h ≈ ${Math.floor(Math.log2(skewList.length))}）`,
              `Nodes n = ${skewList.length}, Height h = ${skewList.length - 1} (O(n) worst-case! A balanced tree only needs h ≈ ${Math.floor(Math.log2(skewList.length))})`
            )}
          </div>
        </div>
      )}
    </div>
  );
};
