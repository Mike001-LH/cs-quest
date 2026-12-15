import React, { useState } from 'react';
import { AlertTriangle, CheckCircle2, RotateCcw, Scale } from 'lucide-react';
import { useProgress } from '../../store/progress';

// Real Order-3 B-Tree (MIN = 1, MAX = 2) with interactive Split pause!
interface BNode {
  id: string;
  keys: string[];
  children: BNode[];
}

const INSERT_SEQ = ['F', 'D', 'B', 'A', 'C', 'E']; // Exact sequence from Mike's handwritten HW03/B-TREES.jpg!

let nid = 1;
function makeNode(keys: string[], children: BNode[] = []): BNode {
  return { id: `n-${nid++}`, keys, children };
}

function cloneTree(node: BNode): BNode {
  return { id: node.id, keys: [...node.keys], children: node.children.map(cloneTree) };
}

function looseInsert(node: BNode, key: string): BNode {
  const copy = cloneTree(node);
  if (copy.children.length === 0) {
    copy.keys.push(key);
    copy.keys.sort();
    return copy;
  }
  let idx = 0;
  while (idx < copy.keys.length && key > copy.keys[idx]) idx++;
  copy.children[idx] = looseInsert(copy.children[idx], key);
  return copy;
}

function findOverflowId(node: BNode): string | null {
  if (node.keys.length > 2) return node.id;
  for (const ch of node.children) {
    const found = findOverflowId(ch);
    if (found) return found;
  }
  return null;
}

function splitTarget(node: BNode, targetId: string): { tree: BNode; promoted?: { key: string; left: BNode; right: BNode } } {
  const copy = cloneTree(node);
  if (copy.id === targetId && copy.keys.length === 3) {
    const midKey = copy.keys[1];
    const left = makeNode([copy.keys[0]], copy.children.slice(0, 2));
    const right = makeNode([copy.keys[2]], copy.children.slice(2, 4));
    return { tree: copy, promoted: { key: midKey, left, right } };
  }
  for (let i = 0; i < copy.children.length; i++) {
    const res = splitTarget(copy.children[i], targetId);
    if (res.promoted) {
      copy.keys.splice(i, 0, res.promoted.key);
      copy.children.splice(i, 1, res.promoted.left, res.promoted.right);
      return { tree: copy };
    }
    copy.children[i] = res.tree;
  }
  return { tree: copy };
}

export const World61BTreeCourtLab: React.FC = () => {
  const [tab, setTab] = useState<'insert' | 'court'>('insert');
  const { recordGameLabDone } = useProgress();

  // Stage 1: Interactive Order-3 Insertion (F, D, B, A, C, E)
  const [root, setRoot] = useState<BNode | null>(null);
  const [seqIdx, setSeqIdx] = useState(0);
  const [insertMsg, setInsertMsg] = useState(
    '还原 Mike 手绘作业 B-TREES.jpg！依次插入 F, D, B, A, C, E。每当节点溢出到 3 个键（红框），点击中间键执行 Split 上浮！'
  );

  // Stage 2: Rule 6 Balance Court (Delete 35 trial!)
  const [courtChoice, setCourtChoice] = useState<'none' | 'wrong' | 'right'>('none');

  const overflowId = root ? findOverflowId(root) : null;

  const insertNextKey = () => {
    if (overflowId || seqIdx >= INSERT_SEQ.length) return;
    const key = INSERT_SEQ[seqIdx];
    const nextTree = root ? looseInsert(root, key) : makeNode([key]);
    setRoot(nextTree);
    setSeqIdx(seqIdx + 1);
    const over = findOverflowId(nextTree);
    if (over) {
      setInsertMsg(`🚨 Loose Insert '${key}' 触发节点溢出（3 > MAX=2）！请点击红框节点的「中间键」让它上浮分裂！`);
    } else if (seqIdx + 1 === INSERT_SEQ.length) {
      setInsertMsg('🏆 完美复刻 HW03 B-TREES.jpg！全部 6 个字母 F, D, B, A, C, E 均已平衡入树！快去第 2 幕「Rule 6 删除法庭」通关吧！');
    } else {
      setInsertMsg(`✅ 插入 '${key}' 成功，节点未溢出且所有叶节点同深度！`);
    }
  };

  const handleKeyClick = (node: BNode, keyIdx: number) => {
    if (!root || node.id !== overflowId) return;
    if (keyIdx !== 1) {
      setInsertMsg(`⚠️ 只能让中间键 '${node.keys[1]}' 上浮分裂，不能上浮 '${node.keys[keyIdx]}'！`);
      return;
    }
    const res = splitTarget(root, node.id);
    const nextRoot = res.promoted
      ? makeNode([res.promoted.key], [res.promoted.left, res.promoted.right])
      : res.tree;
    setRoot(nextRoot);
    const stillOver = findOverflowId(nextRoot);
    if (stillOver) {
      setInsertMsg('🔥 级联溢出！父节点也满到 3 个键了，请继续点击它的中间键上浮（根分裂将让树高 +1）！');
    } else if (seqIdx === INSERT_SEQ.length) {
      setInsertMsg('🏆 完美复刻 Mike 的 HW03 B-TREES.jpg！所有 6 个字母全部平衡入树！快去第 2 幕「Rule 6 删除法庭」通关吧！');
    } else {
      setInsertMsg('✅ Split 分裂成功！左右拆分均衡，继续插入下一个字母！');
    }
  };

  const renderNode = (node: BNode, depth = 0): React.ReactNode => {
    const isOver = node.keys.length > 2;
    return (
      <div key={node.id} className="flex flex-col items-center gap-4">
        <div
          className={`flex items-center gap-1.5 px-3 py-2 rounded-xl border-2 font-mono text-sm font-bold transition ${
            isOver
              ? 'bg-rose-950/60 border-rose-500 animate-pulse shadow-lg shadow-rose-950/60'
              : 'bg-slate-900 border-emerald-500/60 text-white'
          }`}
        >
          {node.keys.map((k, idx) => (
            <button
              key={k}
              onClick={() => handleKeyClick(node, idx)}
              className={`w-9 h-9 rounded-lg flex items-center justify-center transition ${
                isOver && idx === 1
                  ? 'bg-amber-500 text-slate-950 hover:bg-amber-400 cursor-pointer ring-2 ring-amber-200'
                  : isOver
                  ? 'bg-rose-900/70 text-rose-200 hover:bg-rose-800 cursor-pointer'
                  : 'bg-slate-800 text-emerald-200'
              }`}
              title={isOver ? '点击中间键执行 Split 上浮' : `Depth ${depth}`}
            >
              {k}
            </button>
          ))}
        </div>

        {node.children.length > 0 && (
          <div className="flex items-start justify-center gap-5 pt-2 border-t border-slate-700/80">
            {node.children.map((ch) => renderNode(ch, depth + 1))}
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap gap-2">
        <button
          onClick={() => setTab('insert')}
          className={`px-4 py-2 rounded-xl text-xs font-semibold border transition ${
            tab === 'insert'
              ? 'bg-emerald-600 border-emerald-400 text-white'
              : 'bg-slate-900 border-slate-800 text-slate-300'
          }`}
        >
          1. Order-3 插入与 Split 上浮（F,D,B,A,C,E）
        </button>
        <button
          onClick={() => setTab('court')}
          className={`px-4 py-2 rounded-xl text-xs font-semibold border transition ${
            tab === 'court'
              ? 'bg-emerald-600 border-emerald-400 text-white'
              : 'bg-slate-900 border-slate-800 text-slate-300'
          }`}
        >
          2. Rule 6 删除法庭（Mike 期末删 35 经典审判！）
        </button>
      </div>

      {/* STAGE 1: Interactive Insert & Split */}
      {tab === 'insert' && (
        <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              {INSERT_SEQ.map((k, i) => (
                <span
                  key={k}
                  className={`w-8 h-8 rounded-lg font-mono text-xs font-bold flex items-center justify-center border ${
                    i < seqIdx
                      ? 'bg-emerald-500/20 border-emerald-500/50 text-emerald-200'
                      : i === seqIdx
                      ? 'bg-amber-500/25 border-amber-400 text-amber-200'
                      : 'bg-slate-950 border-slate-800 text-slate-500'
                  }`}
                >
                  {k}
                </span>
              ))}
            </div>

            <div className="flex gap-2">
              <button
                onClick={insertNextKey}
                disabled={Boolean(overflowId) || seqIdx >= INSERT_SEQ.length}
                className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 disabled:opacity-40 text-white text-xs font-semibold transition"
              >
                {seqIdx < INSERT_SEQ.length ? `插入下一个：${INSERT_SEQ[seqIdx]}` : '全部已插入'}
              </button>
              <button
                onClick={() => {
                  setRoot(null);
                  setSeqIdx(0);
                  setInsertMsg('已清空树，请重新依次插入 F, D, B, A, C, E！');
                }}
                className="flex items-center gap-1 px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs text-slate-300"
              >
                <RotateCcw className="w-3.5 h-3.5" /> 重置
              </button>
            </div>
          </div>

          <div className="min-h-[240px] rounded-2xl bg-slate-950 border border-slate-800 p-6 flex items-center justify-center overflow-x-auto">
            {root ? renderNode(root) : <div className="text-xs font-mono text-slate-500">点击右上角插入首个键 F！</div>}
          </div>

          <div
            className={`p-4 rounded-xl border text-sm ${
              overflowId
                ? 'bg-rose-950/40 border-rose-500 text-rose-200 font-semibold'
                : 'bg-slate-950 border-slate-800 text-slate-200'
            }`}
          >
            {insertMsg}
          </div>
        </div>
      )}

      {/* STAGE 2: Rule 6 Balance Court */}
      {tab === 'court' && (
        <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-6 space-y-5">
          <div className="flex items-center gap-2 text-white font-bold">
            <Scale className="w-5 h-5 text-amber-400" />
            Rule 6 审判庭：删除叶节点 <code className="text-rose-300">35</code> 后右叶发生下溢（0 &lt; MIN=1）！
          </div>

          {/* Visual Before / After Diagram */}
          <div className="rounded-2xl bg-slate-950 border border-slate-800 p-6 space-y-4">
            <div className="text-xs font-mono text-slate-400 text-center">
              当前状态：父节点 [30]，左兄弟 [10, 20]（有富余键！），右叶删除 35 后变空 [ 空 ]
            </div>

            {courtChoice === 'none' && (
              <div className="flex flex-col items-center gap-4 font-mono text-sm">
                <div className="px-4 py-2 rounded-xl bg-slate-900 border-2 border-indigo-400 text-white font-bold">
                  30
                </div>
                <div className="flex gap-12 pt-2 border-t border-slate-700">
                  <div className="px-4 py-2 rounded-xl bg-emerald-950/50 border-2 border-emerald-400 text-emerald-200 font-bold">
                    10 | 20
                  </div>
                  <div className="px-4 py-2 rounded-xl bg-rose-950/60 border-2 border-rose-500 text-rose-200 animate-pulse font-bold">
                    [ 下溢空叶! ]
                  </div>
                </div>
              </div>
            )}

            {courtChoice === 'wrong' && (
              <div className="space-y-4">
                <div className="flex flex-col items-center gap-4 font-mono text-sm">
                  <div className="px-4 py-2 rounded-xl bg-rose-950/50 border-2 border-rose-500 text-rose-100 font-bold">
                    10 | 30（深度 0 — 错误提前截短右侧！）
                  </div>
                  <div className="flex gap-12 items-start">
                    <div className="px-4 py-2 rounded-xl bg-slate-900 border border-slate-600 text-slate-300">
                      左叶（深度 1）
                    </div>
                    <div className="px-3 py-1 rounded bg-rose-600/30 border border-rose-500 text-rose-200 text-xs">
                      ❌ 右侧无叶（深度不等！）
                    </div>
                  </div>
                </div>
                <div className="p-4 rounded-xl bg-rose-950/50 border border-rose-500 text-rose-200 text-sm flex items-start gap-2">
                  <AlertTriangle className="w-5 h-5 shrink-0 mt-0.5" />
                  <span>
                    <strong>🚨 RULE 6 违宪警报！</strong> 这正是 Mike 在 Exam 2 模拟 1 中踩过的经典坑：强行把右叶删掉并让父键合并，导致左右叶子深度不一致！只要兄弟有富余键（&gt; MIN），必须优先「旋转借键」！
                  </span>
                </div>
              </div>
            )}

            {courtChoice === 'right' && (
              <div className="space-y-4">
                <div className="flex flex-col items-center gap-4 font-mono text-sm">
                  <div className="px-4 py-2 rounded-xl bg-emerald-950/50 border-2 border-emerald-400 text-emerald-100 font-bold">
                    20（原左兄弟最大键上浮！）
                  </div>
                  <div className="flex gap-12 pt-2 border-t border-emerald-500/50">
                    <div className="px-4 py-2 rounded-xl bg-emerald-950/40 border-2 border-emerald-400 text-emerald-200 font-bold">
                      10（深度 1）
                    </div>
                    <div className="px-4 py-2 rounded-xl bg-emerald-950/40 border-2 border-emerald-400 text-emerald-200 font-bold">
                      30（父键下沉 · 深度 1）
                    </div>
                  </div>
                </div>
                <div className="p-4 rounded-xl bg-emerald-950/40 border border-emerald-400 text-emerald-200 text-sm flex items-center gap-2 font-semibold">
                  <CheckCircle2 className="w-5 h-5 shrink-0" />
                  ⚖️ 判决通过！左兄弟最大键 20 上升接替父位，原父键 30 下沉填补右叶，所有叶节点完美保持同深度且严格有序（10 &lt; 20 &lt; 30）！已解锁 3 星徽章！
                </div>
              </div>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <button
              onClick={() => setCourtChoice('wrong')}
              className="p-4 rounded-xl bg-slate-950 border border-slate-700 hover:border-rose-400 text-left text-sm text-slate-200 transition"
            >
              <div className="font-bold text-rose-300">判决 A：直接删掉空右叶并把父键 30 往上硬合</div>
              <div className="text-xs text-slate-400 mt-1">不管左兄弟有没有多余键，直接裁掉右侧分支</div>
            </button>
            <button
              onClick={() => {
                setCourtChoice('right');
                recordGameLabDone('w61-btree', 3);
              }}
              className="p-4 rounded-xl bg-slate-950 border border-slate-700 hover:border-emerald-400 text-left text-sm text-slate-200 transition"
            >
              <div className="font-bold text-emerald-300">判决 B：向富余左兄弟借键旋转（20 上浮、30 下沉）</div>
              <div className="text-xs text-slate-400 mt-1">严格执行 fix_shortage Case 1，死守 Rule 6 叶同深度！</div>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
