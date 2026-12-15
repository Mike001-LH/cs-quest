import React, { useState } from 'react';
import { AlertTriangle, ArrowRight, CheckCircle2, RotateCcw, Train } from 'lucide-react';
import { useProgress } from '../../store/progress';

const EVEN_TRACK = [2, 6, 10];
const ODD_TRACK = [1, 5, 7, 11];

interface SurgeryStep {
  id: string;
  code: string;
}

const DELETE_HEAD_STEPS: SurgeryStep[] = [
  { id: 'save', code: 'node* temp = head; // 先保存要删的旧头节点' },
  { id: 'move', code: 'head = head->link(); // head 安全跳到下一个节点' },
  { id: 'del', code: 'delete temp; // 安全释放旧头节点，零泄漏！' },
];

export const World60LinkedListLab: React.FC = () => {
  const [tab, setTab] = useState<'surgery' | 'parity'>('surgery');
  const { recordGameLabDone } = useProgress();

  // Stage 1: Linked List Delete-Head Surgery
  const [chosenIds, setChosenIds] = useState<string[]>([]);
  const [surgeryMsg, setSurgeryMsg] = useState(
    '任务：安全删除链表 10 -> 20 -> 30 的头节点 10。请按正确顺序点击右侧 3 条指针操作！'
  );
  const [surgeryStatus, setSurgeryStatus] = useState<'playing' | 'boom' | 'win'>('playing');

  // Stage 2: HW9 Parity Dual-Track Merge P_iterator
  const [idxE, setIdxE] = useState(0);
  const [idxO, setIdxO] = useState(0);
  const [merged, setMerged] = useState<number[]>([]);
  const [parityMsg, setParityMsg] = useState(
    'HW9 Parity 终极关：你是 P_iterator 调度员！每次比较偶轨 currE 与奇轨 currO，发车较小值！'
  );
  const [parityError, setParityError] = useState(false);

  const pickSurgery = (id: string) => {
    if (surgeryStatus !== 'playing') return;
    const expectedOrder = ['save', 'move', 'del'];
    const expected = expectedOrder[chosenIds.length];
    if (id === expected) {
      const next = [...chosenIds, id];
      setChosenIds(next);
      if (next.length === 3) {
        setSurgeryStatus('win');
        setSurgeryMsg('✅ 手术完美成功！head 已安全指向 20，旧节点 10 被干净释放，整条链表毫发无损！');
      } else {
        setSurgeryMsg(`✓ 第 ${next.length} 步正确！请继续选择第 ${next.length + 1} 步。`);
      }
    } else {
      setSurgeryStatus('boom');
      if (id === 'del' && chosenIds.length === 0) {
        setSurgeryMsg('💥 断链惨案！你先 delete 了头节点，再也无法安全读取 head->link() 找到 20 了（Use-After-Free）！');
      } else if (id === 'move' && chosenIds.length === 0) {
        setSurgeryMsg('👻 内存泄漏！你先把 head 移到了 20，节点 10 失去了指针引用变成孤儿内存，永远无法 delete！');
      } else {
        setSurgeryMsg('⚠️ 顺序有误！请确保在 delete temp 之前已经把 head 安全移到了下一个节点！');
      }
    }
  };

  const dispatchTrack = (track: 'even' | 'odd') => {
    const valE = idxE < EVEN_TRACK.length ? EVEN_TRACK[idxE] : Infinity;
    const valO = idxO < ODD_TRACK.length ? ODD_TRACK[idxO] : Infinity;
    if (valE === Infinity && valO === Infinity) return;

    const shouldPick: 'even' | 'odd' = valE < valO ? 'even' : 'odd';
    if (track !== shouldPick) {
      setParityError(true);
      if (track === 'even' && valE === Infinity) {
        setParityMsg('💥 Segfault 警报！偶轨 currE 已经是 nullptr 了！必须先判空再吐出奇轨元素！');
      } else if (track === 'odd' && valO === Infinity) {
        setParityMsg('💥 Segfault 警报！奇轨 currO 已经是 nullptr 了！');
      } else {
        setParityMsg(
          `⚠️ 顺序错了！当前 currE=${valE === Infinity ? 'nullptr' : valE}，currO=${
            valO === Infinity ? 'nullptr' : valO
          }，应该先发车较小值 ${Math.min(valE, valO)}！`
        );
      }
      return;
    }

    setParityError(false);
    const emitted = track === 'even' ? valE : valO;
    const nextMerged = [...merged, emitted];
    const nextE = track === 'even' ? idxE + 1 : idxE;
    const nextO = track === 'odd' ? idxO + 1 : idxO;
    setMerged(nextMerged);
    setIdxE(nextE);
    setIdxO(nextO);

    if (nextE === EVEN_TRACK.length && nextO === ODD_TRACK.length) {
      setParityMsg('🏆 全员升序归并完毕！这就是 HW9 P_iterator 让 for (int x : p) 工作的底层魔法！');
      recordGameLabDone('w60-linkedlist', 3);
    } else {
      setParityMsg(
        `✓ 吐出 ${emitted} 并推进 ${track === 'even' ? 'currE = currE->link()' : 'currO = currO->link()'}！`
      );
    }
  };

  const parityComplete = idxE === EVEN_TRACK.length && idxO === ODD_TRACK.length;

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap gap-2">
        <button
          onClick={() => setTab('surgery')}
          className={`px-4 py-2 rounded-xl text-xs font-semibold border transition ${
            tab === 'surgery'
              ? 'bg-indigo-600 border-indigo-400 text-white'
              : 'bg-slate-900 border-slate-800 text-slate-300'
          }`}
        >
          1. 链表断链手术（删头节点）
        </button>
        <button
          onClick={() => setTab('parity')}
          className={`px-4 py-2 rounded-xl text-xs font-semibold border transition ${
            tab === 'parity'
              ? 'bg-indigo-600 border-indigo-400 text-white'
              : 'bg-slate-900 border-slate-800 text-slate-300'
          }`}
        >
          2. HW9 Parity 双轨归并（P_iterator）
        </button>
      </div>

      {/* STAGE 1: Surgery */}
      {tab === 'surgery' && (
        <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-6 space-y-5">
          {/* Visual Chain */}
          <div className="p-5 rounded-xl bg-slate-950 border border-slate-800 overflow-x-auto">
            <div className="flex items-center gap-3 min-w-[460px]">
              <div className="px-3 py-1.5 rounded-lg bg-indigo-600/30 border border-indigo-400 text-xs font-mono text-indigo-200">
                head {chosenIds.includes('move') ? '→ [20]' : '→ [10]'}
              </div>
              {!chosenIds.includes('del') && (
                <>
                  <div
                    className={`flex items-center rounded-xl border px-4 py-2.5 font-mono text-sm ${
                      chosenIds.includes('save')
                        ? 'bg-amber-500/20 border-amber-400 text-amber-100'
                        : 'bg-slate-900 border-slate-700 text-white'
                    }`}
                  >
                    <span>10</span>
                    <span className="ml-2 text-xs text-slate-400">| link</span>
                  </div>
                  <ArrowRight className="w-4 h-4 text-slate-500" />
                </>
              )}
              <div className="flex items-center rounded-xl border border-emerald-500/50 bg-emerald-950/30 px-4 py-2.5 font-mono text-sm text-white">
                <span>20</span>
                <span className="ml-2 text-xs text-slate-400">| link</span>
              </div>
              <ArrowRight className="w-4 h-4 text-slate-500" />
              <div className="flex items-center rounded-xl border border-slate-700 bg-slate-900 px-4 py-2.5 font-mono text-sm text-white">
                <span>30</span>
                <span className="ml-2 text-xs text-slate-500">| nullptr</span>
              </div>
            </div>
          </div>

          <div
            className={`p-4 rounded-xl border text-sm flex items-center justify-between gap-3 ${
              surgeryStatus === 'boom'
                ? 'bg-rose-950/40 border-rose-500 text-rose-200'
                : surgeryStatus === 'win'
                ? 'bg-emerald-950/40 border-emerald-400 text-emerald-200'
                : 'bg-slate-950 border-slate-800 text-slate-200'
            }`}
          >
            <span>{surgeryMsg}</span>
            <button
              onClick={() => {
                setChosenIds([]);
                setSurgeryStatus('playing');
                setSurgeryMsg('重新开始：请按正确顺序点击 3 条指针操作！');
              }}
              className="shrink-0 flex items-center gap-1 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-slate-200"
            >
              <RotateCcw className="w-3.5 h-3.5" /> 重置
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {[DELETE_HEAD_STEPS[2], DELETE_HEAD_STEPS[0], DELETE_HEAD_STEPS[1]].map((s) => {
              const done = chosenIds.includes(s.id);
              return (
                <button
                  key={s.id}
                  disabled={done || surgeryStatus !== 'playing'}
                  onClick={() => pickSurgery(s.id)}
                  className={`p-4 rounded-xl border text-left font-mono text-xs transition ${
                    done
                      ? 'bg-emerald-500/15 border-emerald-500/50 text-emerald-200'
                      : 'bg-slate-950 border-slate-700 text-slate-200 hover:border-indigo-400'
                  }`}
                >
                  {s.code}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* STAGE 2: HW9 Parity P_iterator */}
      {tab === 'parity' && (
        <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-white font-bold">
              <Train className="w-5 h-5 text-indigo-400" />
              HW9 Parity 奇偶双轨发车调度（P_iterator）
            </div>
            <button
              onClick={() => {
                setIdxE(0);
                setIdxO(0);
                setMerged([]);
                setParityError(false);
                setParityMsg('已重置双轨！点击较小的一轨发车。');
              }}
              className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-slate-300"
            >
              <RotateCcw className="w-3.5 h-3.5" /> 重置轨道
            </button>
          </div>

          {/* Two Tracks */}
          <div className="space-y-3">
            {/* Even Track */}
            <div className="p-4 rounded-xl bg-slate-950 border border-indigo-500/35 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-2.5 flex-wrap">
                <span className="text-xs font-mono font-bold text-indigo-300 w-24">偶链 headE:</span>
                {EVEN_TRACK.map((val, i) => (
                  <React.Fragment key={val}>
                    <div
                      className={`px-3.5 py-2 rounded-lg font-mono text-sm font-bold border transition ${
                        i === idxE
                          ? 'bg-indigo-600 border-indigo-300 text-white scale-105 shadow-lg'
                          : i < idxE
                          ? 'bg-slate-900 border-slate-800 text-slate-600 line-through'
                          : 'bg-slate-900 border-slate-700 text-slate-300'
                      }`}
                    >
                      {val}
                      {i === idxE && <span className="ml-1.5 text-[10px] text-amber-200">←currE</span>}
                    </div>
                    <ArrowRight className="w-3.5 h-3.5 text-slate-600" />
                  </React.Fragment>
                ))}
                <span
                  className={`text-xs font-mono px-2 py-1 rounded ${
                    idxE >= EVEN_TRACK.length ? 'bg-amber-500/20 text-amber-300 font-bold' : 'text-slate-500'
                  }`}
                >
                  nullptr {idxE >= EVEN_TRACK.length ? '←currE' : ''}
                </span>
              </div>

              <button
                onClick={() => dispatchTrack('even')}
                disabled={parityComplete}
                className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 disabled:opacity-40 text-xs font-semibold text-white transition"
              >
                吐出 currE 并推进
              </button>
            </div>

            {/* Odd Track */}
            <div className="p-4 rounded-xl bg-slate-950 border border-emerald-500/35 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-2.5 flex-wrap">
                <span className="text-xs font-mono font-bold text-emerald-300 w-24">奇链 headO:</span>
                {ODD_TRACK.map((val, i) => (
                  <React.Fragment key={val}>
                    <div
                      className={`px-3.5 py-2 rounded-lg font-mono text-sm font-bold border transition ${
                        i === idxO
                          ? 'bg-emerald-600 border-emerald-300 text-white scale-105 shadow-lg'
                          : i < idxO
                          ? 'bg-slate-900 border-slate-800 text-slate-600 line-through'
                          : 'bg-slate-900 border-slate-700 text-slate-300'
                      }`}
                    >
                      {val}
                      {i === idxO && <span className="ml-1.5 text-[10px] text-amber-200">←currO</span>}
                    </div>
                    <ArrowRight className="w-3.5 h-3.5 text-slate-600" />
                  </React.Fragment>
                ))}
                <span
                  className={`text-xs font-mono px-2 py-1 rounded ${
                    idxO >= ODD_TRACK.length ? 'bg-amber-500/20 text-amber-300 font-bold' : 'text-slate-500'
                  }`}
                >
                  nullptr {idxO >= ODD_TRACK.length ? '←currO' : ''}
                </span>
              </div>

              <button
                onClick={() => dispatchTrack('odd')}
                disabled={parityComplete}
                className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 disabled:opacity-40 text-xs font-semibold text-white transition"
              >
                吐出 currO 并推进
              </button>
            </div>
          </div>

          {/* Output Stream */}
          <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
            <div className="text-xs font-mono text-slate-400">
              for (int x : parity) 升序输出流（{merged.length} / {EVEN_TRACK.length + ODD_TRACK.length}）：
            </div>
            <div className="flex flex-wrap gap-2 min-h-[38px] items-center">
              {merged.length === 0 ? (
                <span className="text-xs text-slate-600 font-mono">等待发车...</span>
              ) : (
                merged.map((v, i) => (
                  <span
                    key={i}
                    className="px-3 py-1 rounded-lg bg-amber-500/20 border border-amber-400/50 font-mono text-sm font-bold text-amber-200"
                  >
                    {v}
                  </span>
                ))
              )}
            </div>
          </div>

          <div
            className={`p-3.5 rounded-xl border text-sm flex items-center gap-2 ${
              parityError
                ? 'bg-rose-950/40 border-rose-500 text-rose-200'
                : parityComplete
                ? 'bg-emerald-950/40 border-emerald-400 text-emerald-200 font-semibold'
                : 'bg-slate-950 border-slate-800 text-slate-200'
            }`}
          >
            {parityError ? (
              <AlertTriangle className="w-4 h-4 shrink-0" />
            ) : parityComplete ? (
              <CheckCircle2 className="w-4 h-4 shrink-0" />
            ) : null}
            <span>{parityMsg}</span>
          </div>
        </div>
      )}
    </div>
  );
};
