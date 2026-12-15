import React, { useState } from 'react';
import {
  AlertTriangle,
  ArrowDownToLine,
  ArrowUpFromLine,
  CheckCircle2,
  Flame,
  Plus,
  RotateCcw,
  Send,
  Trash2,
} from 'lucide-react';
import { useProgress } from '../../store/progress';

const LEVELS = [
  { id: 'l1', name: '第 1 关：优先级入门', tokens: ['A', '+', 'B', '*', 'C'], expected: 'A B C * +' },
  { id: 'l2', name: '第 2 关：括号拦截', tokens: ['(', 'A', '+', 'B', ')', '*', 'C'], expected: 'A B + C *' },
  { id: 'l3', name: 'Boss 关：右结合 ^ 陷阱', tokens: ['2', '^', '3', '^', '2'], expected: '2 3 2 ^ ^' },
];

function prec(op: string): number {
  if (op === '^') return 3;
  if (op === '*' || op === '/') return 2;
  if (op === '+' || op === '-') return 1;
  return 0;
}

function isOperand(tok: string): boolean {
  return /^[A-Za-z0-9]+$/.test(tok);
}

export const World61ShuntingQueueLab: React.FC = () => {
  const [mode, setMode] = useState<'shunting' | 'circular'>('shunting');
  const { recordGameLabDone } = useProgress();

  const [lvlIdx, setLvlIdx] = useState(0);
  const [pos, setPos] = useState(0);
  const [opStack, setOpStack] = useState<string[]>([]);
  const [output, setOutput] = useState<string[]>([]);
  const [msg, setMsg] = useState('观察当前队首 Token，决定送入输出轨道、压入运算符栈，还是先弹出栈顶！');
  const [isErr, setIsErr] = useState(false);
  const [cleared, setCleared] = useState<Record<string, boolean>>({});

  const CAP = 6;
  const [ring, setRing] = useState<(string | null)[]>(['A', 'B', 'C', null, null, null]);
  const [head, setHead] = useState(0);
  const [tail, setTail] = useState(2);
  const [qSize, setQSize] = useState(3);
  const [nextItemIdx, setNextItemIdx] = useState(3);
  const [qMsg, setQMsg] = useState(
    '当前 head=0, tail=2, size=3。试着多次出队再入队，观察 tail 如何通过 (tail+1)%6 回绕到索引 0！'
  );

  const level = LEVELS[lvlIdx];
  const currentTok = pos < level.tokens.length ? level.tokens[pos] : null;
  const topOp = opStack.length > 0 ? opStack[opStack.length - 1] : null;
  const finished = currentTok === null && opStack.length === 0;

  const resetShunting = (idx = lvlIdx) => {
    setLvlIdx(idx);
    setPos(0);
    setOpStack([]);
    setOutput([]);
    setIsErr(false);
    setMsg(`已加载「${LEVELS[idx].name}」：请决定每个 Token 的轨道！`);
  };

  const checkWin = (nextPos: number, nextStack: string[]) => {
    if (nextPos === level.tokens.length && nextStack.length === 0) {
      const nextCleared = { ...cleared, [level.id]: true };
      setCleared(nextCleared);
      setMsg(`🏆 完美调度！产出 Postfix：${level.expected}`);
      if (Object.keys(nextCleared).length === LEVELS.length) {
        recordGameLabDone('w61-shunting', 3);
      }
    }
  };

  const actSendOutput = () => {
    if (!currentTok) return;
    if (!isOperand(currentTok)) {
      setIsErr(true);
      setMsg(`⚠️ ${currentTok} 是运算符或括号，不能直接送入输出轨道！`);
      return;
    }
    setIsErr(false);
    const nextPos = pos + 1;
    setOutput((o) => [...o, currentTok]);
    setPos(nextPos);
    setMsg(`✓ 操作数 ${currentTok} 直接进入输出轨道！`);
    checkWin(nextPos, opStack);
  };

  const actPushStack = () => {
    if (!currentTok) return;
    if (isOperand(currentTok)) {
      setIsErr(true);
      setMsg(`⚠️ 操作数 ${currentTok} 不需要进运算符栈，直接送输出轨道！`);
      return;
    }
    if (currentTok === ')') {
      setIsErr(true);
      setMsg('⚠️ 遇到右括号 ) 不压栈！必须不断「弹出栈顶」直到遇见并消掉左括号 ( ！');
      return;
    }
    if (currentTok !== '(' && topOp && topOp !== '(') {
      const topP = prec(topOp);
      const curP = prec(currentTok);
      const mustPop = currentTok === '^' ? topP > curP : topP >= curP;
      if (mustPop) {
        setIsErr(true);
        setMsg(
          `⚠️ 栈顶 ${topOp} 优先级 (${topP}) ${
            topP === curP ? '等于且左结合' : '高于'
          } 当前 ${currentTok} (${curP})，必须先弹出栈顶 ${topOp}！`
        );
        return;
      }
    }
    setIsErr(false);
    const nextStack = [...opStack, currentTok];
    const nextPos = pos + 1;
    setOpStack(nextStack);
    setPos(nextPos);
    if (currentTok === '^' && topOp === '^') {
      setMsg('🔥 漂亮！^ 是右结合运算，同级不弹出，直接压栈（实现 2^(3^2)）！');
    } else {
      setMsg(`✓ 将 ${currentTok} 压入运算符栈！`);
    }
    checkWin(nextPos, nextStack);
  };

  const actPopStack = () => {
    if (!topOp) {
      setIsErr(true);
      setMsg('⚠️ 运算符栈为空，无法弹出！');
      return;
    }
    if (!currentTok) {
      setIsErr(false);
      const nextStack = opStack.slice(0, -1);
      setOpStack(nextStack);
      setOutput((o) => [...o, topOp]);
      setMsg(`✓ 输入已结束，清空栈顶 ${topOp} 到输出轨道！`);
      checkWin(pos, nextStack);
      return;
    }
    if (currentTok === ')') {
      setIsErr(false);
      const nextStack = opStack.slice(0, -1);
      setOpStack(nextStack);
      if (topOp === '(') {
        const nextPos = pos + 1;
        setPos(nextPos);
        setMsg('✓ 遇到匹配的左括号 ( ，成对消除并丢弃！');
        checkWin(nextPos, nextStack);
      } else {
        setOutput((o) => [...o, topOp]);
        setMsg(`✓ 为匹配 )，弹出栈顶 ${topOp} 到输出轨道！`);
      }
      return;
    }
    if (isOperand(currentTok) || currentTok === '(') {
      setIsErr(true);
      setMsg(`⚠️ 当前是 ${currentTok}，不需要提前弹出栈顶！`);
      return;
    }
    if (topOp === '(') {
      setIsErr(true);
      setMsg('⚠️ 栈顶是 ( ，只有遇到 ) 才能弹出它！现在应压入当前运算符。');
      return;
    }
    const topP = prec(topOp);
    const curP = prec(currentTok);
    const shouldPop = currentTok === '^' ? topP > curP : topP >= curP;
    if (!shouldPop) {
      setIsErr(true);
      setMsg(
        currentTok === '^' && topOp === '^'
          ? '🔥 陷阱拦截！^ 是右结合运算，遇到同级 ^ 不能弹出，必须直接压栈！'
          : `⚠️ 当前 ${currentTok} 优先级高于栈顶 ${topOp}，应直接压栈而不是弹出！`
      );
      return;
    }
    setIsErr(false);
    const nextStack = opStack.slice(0, -1);
    setOpStack(nextStack);
    setOutput((o) => [...o, topOp]);
    setMsg(`✓ 弹出更高/同级左结合栈顶 ${topOp} 到输出轨道！`);
  };

  const enqueueRing = () => {
    if (qSize === CAP) {
      setQMsg('🚨 Queue Overflow！6 个环形槽位全满，请先 Dequeue！');
      return;
    }
    const label = String.fromCharCode(65 + (nextItemIdx % 26));
    const nextTail = qSize === 0 ? 0 : (tail + 1) % CAP;
    const nextHead = qSize === 0 ? 0 : head;
    const copy = [...ring];
    copy[nextTail] = label;
    setRing(copy);
    setHead(nextHead);
    setTail(nextTail);
    setQSize(qSize + 1);
    setNextItemIdx(nextItemIdx + 1);
    setQMsg(
      qSize === 0
        ? `✅ 空队列首元素 Enqueue('${label}')：初始化 head = 0, tail = 0`
        : `✅ Enqueue('${label}')：tail = (${tail} + 1) % ${CAP} = ${nextTail}${
            nextTail < tail ? '（触发环形回绕 Wrap-around!）' : ''
          }`
    );
  };

  const dequeueRing = () => {
    if (qSize === 0) {
      setQMsg('🚨 Queue Underflow！队列为空！');
      return;
    }
    const removed = ring[head];
    const copy = [...ring];
    copy[head] = null;
    const nextSize = qSize - 1;
    const nextHead = nextSize === 0 ? 0 : (head + 1) % CAP;
    setRing(copy);
    setHead(nextHead);
    setQSize(nextSize);
    if (nextSize === 0) setTail(0);
    setQMsg(
      nextSize === 0
        ? `✅ Dequeue() 取出最后一个元素 '${removed}'：队列已空，重置 head = 0, tail = 0`
        : `✅ Dequeue() 取出 '${removed}'：head = (${head} + 1) % ${CAP} = ${nextHead}`
    );
  };

  const hotPotatoStep = () => {
    if (qSize === 0) {
      setQMsg('🚨 队列为空，请先 Enqueue 加入玩家再开始传土豆！');
      return;
    }
    if (qSize === 1) {
      setQMsg('🥔 只剩最后 1 名幸存者啦，游戏结束！');
      return;
    }
    const frontVal = ring[head];
    const copy = [...ring];
    copy[head] = null;
    const newHead = (head + 1) % CAP;
    const newTail = (tail + 1) % CAP;
    copy[newTail] = frontVal;
    setRing(copy);
    setHead(newHead);
    setTail(newTail);
    setQMsg(`🥔 传土豆！把队头 '${frontVal}' 出队后立刻重新入队到 tail=${newTail}！`);
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap gap-2">
        <button
          onClick={() => setMode('shunting')}
          className={`px-4 py-2 rounded-xl text-xs font-semibold border transition ${
            mode === 'shunting'
              ? 'bg-emerald-600 border-emerald-400 text-white'
              : 'bg-slate-900 border-slate-800 text-slate-300'
          }`}
        >
          1. Infix → Postfix 符号调车场
        </button>
        <button
          onClick={() => setMode('circular')}
          className={`px-4 py-2 rounded-xl text-xs font-semibold border transition ${
            mode === 'circular'
              ? 'bg-emerald-600 border-emerald-400 text-white'
              : 'bg-slate-900 border-slate-800 text-slate-300'
          }`}
        >
          2. Circular Queue 循环数组 & 热土豆
        </button>
      </div>

      {mode === 'shunting' && (
        <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap gap-2">
              {LEVELS.map((l, i) => (
                <button
                  key={l.id}
                  onClick={() => resetShunting(i)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-semibold border flex items-center gap-1.5 transition ${
                    i === lvlIdx
                      ? 'bg-indigo-600 border-indigo-400 text-white'
                      : 'bg-slate-950 border-slate-800 text-slate-300 hover:border-slate-600'
                  }`}
                >
                  {l.name}
                  {cleared[l.id] && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-300" />}
                </button>
              ))}
            </div>
            <button
              onClick={() => resetShunting(lvlIdx)}
              className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-slate-300"
            >
              <RotateCcw className="w-3.5 h-3.5" /> 重置
            </button>
          </div>

          <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
            <div className="text-xs font-mono text-slate-400">待处理中缀传送带（队首高亮）</div>
            <div className="flex flex-wrap gap-2">
              {level.tokens.map((tok, i) => (
                <div
                  key={i}
                  className={`w-11 h-11 rounded-xl border font-mono text-base font-bold flex items-center justify-center transition ${
                    i === pos
                      ? 'bg-amber-500/25 border-amber-400 text-amber-200 scale-110 shadow-lg'
                      : i < pos
                      ? 'bg-slate-900/40 border-slate-800 text-slate-600 line-through'
                      : 'bg-slate-900 border-slate-700 text-slate-200'
                  }`}
                >
                  {tok}
                </div>
              ))}
              {pos >= level.tokens.length && (
                <span className="self-center text-xs font-mono text-emerald-400 ml-2">
                  （输入流已空，请弹出栈内剩余运算符）
                </span>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 rounded-xl bg-slate-950 border border-indigo-500/35 min-h-[150px] flex flex-col justify-between">
              <div className="text-xs font-mono text-indigo-300">运算符侧线栈（Operator Stack · 栈顶在右）</div>
              <div className="flex flex-wrap gap-2 py-3">
                {opStack.length === 0 ? (
                  <span className="text-xs font-mono text-slate-600">（空栈）</span>
                ) : (
                  opStack.map((op, i) => (
                    <div
                      key={i}
                      className={`px-3.5 py-2 rounded-lg font-mono text-sm font-bold border ${
                        i === opStack.length - 1
                          ? 'bg-indigo-600 border-indigo-300 text-white'
                          : 'bg-slate-900 border-slate-700 text-slate-300'
                      }`}
                    >
                      {op} {i === opStack.length - 1 && <span className="text-[10px] opacity-80">TOP</span>}
                    </div>
                  ))
                )}
              </div>
            </div>

            <div className="p-4 rounded-xl bg-slate-950 border border-emerald-500/35 min-h-[150px] flex flex-col justify-between">
              <div className="text-xs font-mono text-emerald-300">Postfix 输出轨道</div>
              <div className="flex flex-wrap gap-2 py-3">
                {output.length === 0 ? (
                  <span className="text-xs font-mono text-slate-600">（暂无输出）</span>
                ) : (
                  output.map((tok, i) => (
                    <div
                      key={i}
                      className="px-3.5 py-2 rounded-lg font-mono text-sm font-bold bg-emerald-500/20 border border-emerald-400/50 text-emerald-100"
                    >
                      {tok}
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <button
              onClick={actSendOutput}
              disabled={finished || !currentTok}
              className="py-3 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 disabled:opacity-40 text-white text-xs font-semibold flex items-center justify-center gap-2 transition"
            >
              <Send className="w-4 h-4" /> 直接送输出轨道
            </button>
            <button
              onClick={actPushStack}
              disabled={finished || !currentTok}
              className="py-3 px-4 rounded-xl bg-indigo-600 hover:bg-indigo-500 disabled:opacity-40 text-white text-xs font-semibold flex items-center justify-center gap-2 transition"
            >
              <ArrowDownToLine className="w-4 h-4" /> 压入运算符栈
            </button>
            <button
              onClick={actPopStack}
              disabled={finished || opStack.length === 0}
              className="py-3 px-4 rounded-xl bg-amber-600 hover:bg-amber-500 disabled:opacity-40 text-white text-xs font-semibold flex items-center justify-center gap-2 transition"
            >
              <ArrowUpFromLine className="w-4 h-4" /> 弹出栈顶
            </button>
          </div>

          <div
            className={`p-3.5 rounded-xl border text-sm flex items-center gap-2 ${
              isErr
                ? 'bg-rose-950/40 border-rose-500 text-rose-200'
                : finished
                ? 'bg-emerald-950/40 border-emerald-400 text-emerald-200 font-semibold'
                : 'bg-slate-950 border-slate-800 text-slate-200'
            }`}
          >
            {isErr ? <AlertTriangle className="w-4 h-4 shrink-0" /> : null}
            <span>{msg}</span>
          </div>
        </div>
      )}

      {mode === 'circular' && (
        <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="text-base font-bold text-white">Circular Queue 环形数组控制台（CAP = 6）</h3>
              <p className="text-xs text-slate-400 mt-0.5">
                直观观察取模回绕 (tail + 1) % 6 如何消除普通数组的“假溢出”！
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <button
                onClick={enqueueRing}
                className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-xs font-semibold text-white"
              >
                <Plus className="w-4 h-4" /> Enqueue
              </button>
              <button
                onClick={dequeueRing}
                className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-rose-600 hover:bg-rose-500 text-xs font-semibold text-white"
              >
                <Trash2 className="w-4 h-4" /> Dequeue
              </button>
              <button
                onClick={hotPotatoStep}
                className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-amber-600 hover:bg-amber-500 text-xs font-semibold text-white"
              >
                <Flame className="w-4 h-4" /> 热土豆传一次
              </button>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-6 gap-3">
            {ring.map((val, i) => {
              const isHead = qSize > 0 && i === head;
              const isTail = qSize > 0 && i === tail;
              return (
                <div
                  key={i}
                  className={`p-4 rounded-2xl border text-center transition ${
                    val !== null
                      ? 'bg-indigo-600/20 border-indigo-400/60'
                      : 'bg-slate-950/70 border-dashed border-slate-800'
                  }`}
                >
                  <div className="text-[11px] font-mono text-slate-500">idx [{i}]</div>
                  <div className="text-2xl font-mono font-bold text-white my-2">{val ?? '·'}</div>
                  <div className="flex justify-center gap-1 min-h-[20px]">
                    {isHead && (
                      <span className="px-1.5 py-0.5 rounded bg-emerald-500/30 text-emerald-200 text-[10px] font-mono font-bold">
                        HEAD
                      </span>
                    )}
                    {isTail && (
                      <span className="px-1.5 py-0.5 rounded bg-amber-500/30 text-amber-200 text-[10px] font-mono font-bold">
                        TAIL
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 text-sm text-indigo-200 flex flex-wrap justify-between gap-2">
            <span>{qMsg}</span>
            <span className="font-mono text-xs text-slate-400">
              head={head} · tail={tail} · size={qSize}/{CAP}
            </span>
          </div>
        </div>
      )}
    </div>
  );
};
