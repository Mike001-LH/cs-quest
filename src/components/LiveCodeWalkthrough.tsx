import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  BookOpen,
  ChevronLeft,
  ChevronRight,
  Code2,
  Pause,
  Play,
  RotateCcw,
  Sparkles,
  Terminal,
} from 'lucide-react';
import type { LiveCodeWalkthrough as WalkthroughType } from '../data/liveCodeTypes';
import { useLang } from '../store/language';
import { renderRichInline } from '../utils/renderRichInline';

interface LiveCodeWalkthroughProps {
  walkthrough: WalkthroughType;
  onGoToPractice?: () => void;
}

/**
 * Computes which 1-based line indices in `curr` are newly added or changed
 * compared to `prev` using a simple LCS diff so newly typed code lights up cleanly!
 */
function computeNewLines(prevCode: string | null, currCode: string): Set<number> {
  const currLines = currCode.split('\n');
  if (prevCode === null) {
    // Step 1: highlight every non-empty line typed from a blank file
    const added = new Set<number>();
    currLines.forEach((line, i) => {
      if (line.trim().length > 0) added.add(i + 1);
    });
    return added;
  }
  const prevLines = prevCode.split('\n');
  const m = prevLines.length;
  const n = currLines.length;

  // DP table for Longest Common Subsequence on lines
  const dp: number[][] = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));
  for (let i = m - 1; i >= 0; --i) {
    for (let j = n - 1; j >= 0; --j) {
      if (prevLines[i] === currLines[j]) {
        dp[i][j] = dp[i + 1][j + 1] + 1;
      } else {
        dp[i][j] = Math.max(dp[i + 1][j], dp[i][j + 1]);
      }
    }
  }

  const matchedCurr = new Set<number>();
  let i = 0;
  let j = 0;
  while (i < m && j < n) {
    if (prevLines[i] === currLines[j]) {
      matchedCurr.add(j + 1);
      i++;
      j++;
    } else if (dp[i + 1][j] >= dp[i][j + 1]) {
      i++;
    } else {
      j++;
    }
  }

  const added = new Set<number>();
  for (let lineNo = 1; lineNo <= n; ++lineNo) {
    if (!matchedCurr.has(lineNo) && currLines[lineNo - 1].trim().length > 0) {
      added.add(lineNo);
    }
  }
  return added;
}

export const LiveCodeWalkthrough: React.FC<LiveCodeWalkthroughProps> = ({
  walkthrough,
  onGoToPractice,
}) => {
  const [stepIdx, setStepIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [showPseudocode, setShowPseudocode] = useState(false);
  const { lang, t } = useLang();
  const isEn = lang === 'en';

  const total = walkthrough.steps.length;

  useEffect(() => {
    setStepIdx(0);
    setIsPlaying(false);
    setShowPseudocode(false);
  }, [walkthrough.unitId]);

  // Auto-play mode: cleanly schedules next step via setTimeout (no impure state updater)
  useEffect(() => {
    if (!isPlaying) return;
    if (stepIdx >= total - 1) {
      setIsPlaying(false);
      return;
    }
    const timer = window.setTimeout(() => {
      setStepIdx((prev) => Math.min(total - 1, prev + 1));
    }, 4500);
    return () => window.clearTimeout(timer);
  }, [isPlaying, stepIdx, total]);

  const safeIdx = Math.min(stepIdx, total - 1);
  const step = walkthrough.steps[safeIdx];
  const prevCode = safeIdx > 0 ? walkthrough.steps[safeIdx - 1].code : null;

  const newLineSet = useMemo(
    () => (step ? computeNewLines(prevCode, step.code) : new Set<number>()),
    [prevCode, step]
  );

  if (!step) return null;
  const codeLines = step.code.split('\n');

  return (
    <div className="rounded-2xl border border-emerald-500/35 bg-slate-900/90 overflow-hidden shadow-xl">
      {/* Studio Header */}
      <div className="px-5 py-3.5 bg-slate-950/90 border-b border-slate-800 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="w-8 h-8 rounded-xl bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center shrink-0">
            <Code2 className="w-4 h-4 text-emerald-400" />
          </div>
          <div className="min-w-0">
            <div className="text-sm font-bold text-white truncate">
              {isEn ? walkthrough.titleEn : walkthrough.titleZh}
            </div>
            <div className="text-[11px] text-slate-400 truncate">
              {isEn ? walkthrough.goalEn : walkthrough.goalZh}
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            onClick={() => setShowPseudocode((v) => !v)}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold border flex items-center gap-1.5 transition ${
              showPseudocode
                ? 'bg-indigo-600 border-indigo-400 text-white'
                : 'bg-slate-800 border-slate-700 text-slate-200 hover:bg-slate-700'
            }`}
          >
            <BookOpen className="w-3.5 h-3.5" />
            {showPseudocode
              ? t('收起伪代码对照', 'Hide Pseudocode')
              : t('对照伪代码蓝图', 'Compare Pseudocode')}
          </button>
          <span className="px-2.5 py-1 rounded-lg bg-emerald-500/15 border border-emerald-500/35 text-[11px] font-mono font-bold text-emerald-300">
            {walkthrough.fileName}
          </span>
        </div>
      </div>

      {/* Collapsible Pseudocode Blueprint Strip */}
      {showPseudocode && (
        <div className="px-5 py-3.5 bg-indigo-950/30 border-b border-indigo-500/30 space-y-1.5">
          <div className="text-xs font-bold text-indigo-300 flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5" />
            {t(
              '先温习伪代码逻辑，再对照下方每一行真实代码是怎么翻译出来的：',
              'Pseudocode Blueprint — Compare how each step below translates logic into real code:'
            )}
          </div>
          <pre className="p-3 rounded-xl bg-slate-950 border border-slate-800 text-xs font-mono text-indigo-200 overflow-x-auto leading-relaxed">
            <code>{walkthrough.pseudocodeRecap}</code>
          </pre>
        </div>
      )}

      {/* Progress Stepper Bar */}
      <div className="px-5 py-2.5 bg-slate-950/60 border-b border-slate-800 flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-1.5">
          {walkthrough.steps.map((s, idx) => {
            const active = idx === safeIdx;
            const done = idx < safeIdx;
            return (
              <button
                key={idx}
                onClick={() => {
                  setIsPlaying(false);
                  setStepIdx(idx);
                }}
                className={`px-2.5 py-1 rounded-lg text-xs font-semibold border transition ${
                  active
                    ? 'bg-emerald-600 border-emerald-400 text-white shadow-sm'
                    : done
                    ? 'bg-emerald-500/15 border-emerald-500/35 text-emerald-300 hover:border-emerald-400'
                    : 'bg-slate-900 border-slate-800 text-slate-400 hover:border-slate-600'
                }`}
                title={isEn ? s.stepTitleEn : s.stepTitleZh}
              >
                {t(`第 ${idx + 1} 步`, `Step ${idx + 1}`)}
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-1.5">
          <button
            onClick={() => {
              setIsPlaying(false);
              setStepIdx(0);
            }}
            className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 transition"
            title={t('回到第 1 步', 'Reset to Step 1')}
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={() => {
              if (!isPlaying && safeIdx === total - 1) setStepIdx(0);
              setIsPlaying((p) => !p);
            }}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold border flex items-center gap-1.5 transition ${
              isPlaying
                ? 'bg-amber-600 border-amber-400 text-white'
                : 'bg-indigo-600 hover:bg-indigo-500 border-indigo-400 text-white'
            }`}
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            {isPlaying ? t('暂停自动演示', 'Pause') : t('自动逐步演示', 'Auto-Play')}
          </button>
        </div>
      </div>

      {/* Main Split Pane: Growing Live Code Editor (Left) + Professor Live Narration (Right) */}
      <div className="grid grid-cols-1 xl:grid-cols-12">
        {/* Left: Live Growing Code Canvas */}
        <div className="xl:col-span-7 border-b xl:border-b-0 xl:border-r border-slate-800 bg-slate-950 flex flex-col">
          <div className="px-4 py-2 bg-slate-900/80 border-b border-slate-800 flex items-center justify-between text-[11px] font-mono">
            <span className="text-slate-300">
              {walkthrough.fileName} ({codeLines.length} {t('行', 'lines')})
            </span>
            <span className="text-emerald-300 font-semibold">
              {t(`绿条 = 本步刚敲下的 ${newLineSet.size} 行新代码`, `Green bar = ${newLineSet.size} newly typed lines`)}
            </span>
          </div>

          <div className="p-3 overflow-x-auto flex-1 max-h-[520px] overflow-y-auto font-mono text-xs leading-6">
            <div className="min-w-max">
              {codeLines.map((line, i) => {
                const lineNo = i + 1;
                const isNew = newLineSet.has(lineNo);
                return (
                  <div
                    key={lineNo}
                    className={`flex items-start px-2 rounded transition-colors ${
                      isNew
                        ? 'bg-emerald-500/15 border-l-2 border-emerald-400'
                        : 'border-l-2 border-transparent opacity-90'
                    }`}
                  >
                    <span className="w-8 shrink-0 select-none text-right pr-3 text-slate-500">
                      {lineNo}
                    </span>
                    <span
                      className={`w-4 shrink-0 select-none font-bold ${
                        isNew ? 'text-emerald-400' : 'text-transparent'
                      }`}
                    >
                      +
                    </span>
                    <pre className={`whitespace-pre flex-1 ${isNew ? 'text-slate-100 font-medium' : 'text-slate-300'}`}>
                      {line || ' '}
                    </pre>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Simulated Terminal Output (shown on runnable step) */}
          {step.terminalOutput && (
            <div className="border-t border-slate-800 bg-slate-900/90 p-4 space-y-1.5">
              <div className="flex items-center gap-1.5 text-[11px] font-mono font-bold text-emerald-300">
                <Terminal className="w-3.5 h-3.5" />
                {t('编译并运行输出（Terminal Output）', 'Compile & Run Output (Terminal)')}
              </div>
              <pre className="p-3 rounded-xl bg-slate-950 border border-slate-800 text-xs font-mono text-emerald-300 overflow-x-auto leading-relaxed">
                <code>{step.terminalOutput}</code>
              </pre>
            </div>
          )}
        </div>

        {/* Right: Professor Live Narration & Token-by-Token Breakdown */}
        <div className="xl:col-span-5 p-5 bg-slate-900/80 flex flex-col justify-between gap-4">
          <div className="space-y-4">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md bg-emerald-500/20 border border-emerald-400/35 text-[11px] font-mono font-bold text-emerald-300">
                {t(`教授边写边讲 · 第 ${safeIdx + 1} / ${total} 步`, `Live Coding · Step ${safeIdx + 1} / ${total}`)}
              </div>
              <h3 className="text-base md:text-lg font-extrabold text-white leading-snug">
                {isEn ? step.stepTitleEn : step.stepTitleZh}
              </h3>
              <p className="text-sm text-slate-200 leading-relaxed">
                {renderRichInline(isEn ? step.explainEn : step.explainZh)}
              </p>
            </div>

            {/* Token-by-Token Beginner Glossary */}
            {step.tokenNotes.length > 0 && (
              <div className="space-y-2">
                <div className="text-xs font-bold text-indigo-300 uppercase tracking-wider">
                  {t('逐词拆解：这一步每个符号/关键字是什么意思？', 'Symbol-by-Symbol Breakdown')}
                </div>
                <div className="space-y-2">
                  {step.tokenNotes.map((note, nIdx) => (
                    <div
                      key={nIdx}
                      className="p-3 rounded-xl bg-slate-950/70 border border-slate-800 space-y-1"
                    >
                      <code className="inline-block px-2 py-0.5 rounded bg-indigo-500/20 text-indigo-200 text-xs font-mono font-bold">
                        {note.token}
                      </code>
                      <p className="text-xs text-slate-300 leading-relaxed">
                        {renderRichInline(isEn ? note.en : note.zh)}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Common Beginner Trap Callout */}
            {(step.trapZh || step.trapEn) && (
              <div className="p-3.5 rounded-xl bg-amber-950/25 border border-amber-500/40 flex items-start gap-2.5 text-xs text-amber-200 leading-relaxed">
                <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                <span>
                  <strong>{t('小白避坑提醒：', 'Common Pitfall: ')}</strong>
                  {renderRichInline(isEn ? step.trapEn ?? '' : step.trapZh ?? '')}
                </span>
              </div>
            )}
          </div>

          {/* Step Navigation Footer */}
          <div className="pt-3 border-t border-slate-800 flex flex-wrap items-center justify-between gap-2">
            <button
              onClick={() => {
                setIsPlaying(false);
                setStepIdx((i) => Math.max(0, i - 1));
              }}
              disabled={safeIdx === 0}
              className="flex items-center gap-1 px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 disabled:opacity-40 text-xs font-semibold text-slate-200 transition"
            >
              <ChevronLeft className="w-4 h-4" />
              {t('上一步', 'Prev Step')}
            </button>

            {safeIdx < total - 1 ? (
              <button
                onClick={() => {
                  setIsPlaying(false);
                  setStepIdx((i) => Math.min(total - 1, i + 1));
                }}
                className="flex items-center gap-1 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-xs font-semibold text-white transition shadow-md"
              >
                {t('敲下一步代码', 'Type Next Step')}
                <ChevronRight className="w-4 h-4" />
              </button>
            ) : onGoToPractice ? (
              <button
                onClick={onGoToPractice}
                className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-xs font-semibold text-white transition shadow-md"
              >
                {t('代码看懂了！去「2. 课堂练习」→', 'Got it! Go to Class Practice ->')}
              </button>
            ) : null}
          </div>
        </div>
      </div>
    </div>
  );
};
