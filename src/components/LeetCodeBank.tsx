import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  BookOpen,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Code2,
  Copy,
  ExternalLink,
  Eye,
  EyeOff,
  Lightbulb,
  Search,
  Star,
  Trophy,
} from 'lucide-react';
import { LEETCODE_BANK, type LeetCodeProblem, type LeetDifficulty } from '../data/leetcodeBank';
import { ALL_CAMPUS_UNITS } from '../data/campusCurriculum';
import { CAMPUS_UNIT_EN } from '../data/enTranslations';
import { useProgress } from '../store/progress';
import { useLang } from '../store/language';
import { renderRichInline } from '../utils/renderRichInline';
import type { CourseId } from '../types';

interface LeetCodeBankProps {
  initialCourse?: CourseId | 'all';
  initialUnitId?: string;
  onJumpToUnit: (course: CourseId, unitId: string) => void;
}

export const LeetCodeBank: React.FC<LeetCodeBankProps> = ({
  initialCourse = 'all',
  initialUnitId,
  onJumpToUnit,
}) => {
  const [courseFilter, setCourseFilter] = useState<CourseId | 'all'>(initialCourse);
  const [unitFilter, setUnitFilter] = useState<string>(initialUnitId ?? 'all');
  const [diffFilter, setDiffFilter] = useState<LeetDifficulty | 'all'>('all');
  const [statusFilter, setStatusFilter] = useState<'all' | 'todo' | 'solved' | 'starred'>('all');
  const [query, setQuery] = useState('');

  const [expandedNum, setExpandedNum] = useState<number | null>(
    initialUnitId
      ? LEETCODE_BANK.find((p) => p.unitId === initialUnitId)?.number ?? null
      : LEETCODE_BANK[0]?.number ?? null
  );
  const [revealedHints, setRevealedHints] = useState<Record<number, boolean>>({});
  const [revealedSolutions, setRevealedSolutions] = useState<Record<number, boolean>>({});
  const [copiedNum, setCopiedNum] = useState<number | null>(null);
  const copyTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) window.clearTimeout(copyTimerRef.current);
    };
  }, []);

  const { progress, toggleLeetCodeSolved, toggleLeetCodeStarred } = useProgress();
  const { lang, t } = useLang();
  const isEn = lang === 'en';

  const unitLabelMap = useMemo(() => {
    const map: Record<string, { zh: string; en: string; week: string }> = {};
    for (const u of ALL_CAMPUS_UNITS) {
      map[u.id] = {
        zh: u.title,
        en: CAMPUS_UNIT_EN[u.id]?.title ?? u.englishTitle,
        week: u.weekLabel,
      };
    }
    return map;
  }, []);

  const availableUnits = useMemo(() => {
    return ALL_CAMPUS_UNITS.filter((u) => courseFilter === 'all' || u.course === courseFilter);
  }, [courseFilter]);

  const filteredProblems = useMemo(() => {
    const q = query.trim().toLowerCase();
    return LEETCODE_BANK.filter((p) => {
      if (courseFilter !== 'all' && p.course !== courseFilter) return false;
      if (unitFilter !== 'all' && p.unitId !== unitFilter) return false;
      if (diffFilter !== 'all' && p.difficulty !== diffFilter) return false;

      const isSolved = progress.solvedLeetCode.includes(p.number);
      const isStarred = progress.starredLeetCode.includes(p.number);
      if (statusFilter === 'solved' && !isSolved) return false;
      if (statusFilter === 'todo' && isSolved) return false;
      if (statusFilter === 'starred' && !isStarred) return false;

      if (q) {
        const hay = `${p.number} ${p.titleZh} ${p.titleEn} ${p.slug} ${p.tags.join(' ')} ${p.whyMatchZh} ${p.whyMatchEn}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [
    courseFilter,
    unitFilter,
    diffFilter,
    statusFilter,
    query,
    progress.solvedLeetCode,
    progress.starredLeetCode,
  ]);

  const stats = useMemo(() => {
    const total = LEETCODE_BANK.length;
    const solved = LEETCODE_BANK.filter((p) => progress.solvedLeetCode.includes(p.number));
    const countBy = (d: LeetDifficulty) => ({
      total: LEETCODE_BANK.filter((p) => p.difficulty === d).length,
      done: solved.filter((p) => p.difficulty === d).length,
    });
    return {
      total,
      done: solved.length,
      pct: total > 0 ? Math.round((solved.length / total) * 100) : 0,
      easy: countBy('Easy'),
      medium: countBy('Medium'),
      hard: countBy('Hard'),
    };
  }, [progress.solvedLeetCode]);

  const diffBadge = (d: LeetDifficulty) => {
    if (d === 'Easy') return 'bg-emerald-500/15 border-emerald-500/40 text-emerald-300';
    if (d === 'Medium') return 'bg-amber-500/15 border-amber-500/40 text-amber-300';
    return 'bg-rose-500/15 border-rose-500/40 text-rose-300';
  };

  const courseLabel = (c: CourseId) => (c === 'csci60' ? 'CSCI 60' : c === 'csci61' ? 'CSCI 61' : 'CSCI 62');

  const handleCopy = async (p: LeetCodeProblem) => {
    let ok = false;
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(p.cppSolution);
        ok = true;
      }
    } catch {
      ok = false;
    }
    if (!ok) {
      try {
        const ta = document.createElement('textarea');
        ta.value = p.cppSolution;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        ok = document.execCommand('copy');
        document.body.removeChild(ta);
      } catch {
        ok = false;
      }
    }
    if (!ok) return;
    if (copyTimerRef.current !== null) window.clearTimeout(copyTimerRef.current);
    setCopiedNum(p.number);
    copyTimerRef.current = window.setTimeout(() => {
      setCopiedNum(null);
      copyTimerRef.current = null;
    }, 1800);
  };

  return (
    <div className="max-w-[1440px] mx-auto px-4 sm:px-6 py-6 space-y-5">
      {/* Top Hero & AC Progress Dashboard */}
      <div className="rounded-2xl border border-slate-800 bg-gradient-to-br from-slate-900 via-slate-900 to-indigo-950/40 p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-5">
        <div className="space-y-1.5 max-w-2xl">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-emerald-500/15 border border-emerald-500/35 text-xs font-semibold text-emerald-300">
            <Trophy className="w-3.5 h-3.5" />
            {t('100% 免费精选 · 精准对齐 CSCI 60 / 61 / 62 全部 15 个单元', '100% Free Curated Problems · Mapped to All 15 Units of CSCI 60 / 61 / 62')}
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            {t('LeetCode 课程同步刷题题库', 'LeetCode Course-Aligned Practice Bank')}
          </h1>
          <p className="text-sm text-slate-300 leading-relaxed">
            {t(
              '学完讲义与代码立刻实战！每道真题都标明了对应的课程知识点、不剧透的思路提示、可折叠的 C++11 标准参考解与复杂度分析，并支持直达 LeetCode 国际站与力扣中文站提交打卡。',
              'Apply every lecture right away! Every real LeetCode problem includes its exact CSCI 60/61/62 concept match, a spoiler-free hint, collapsible C++11 solution & complexity, plus direct links to leetcode.com and leetcode.cn.'
            )}
          </p>
        </div>

        {/* AC Progress Card */}
        <div className="rounded-2xl border border-slate-800 bg-slate-950/75 p-4 min-w-[270px] space-y-3">
          <div className="flex items-center justify-between text-xs">
            <span className="font-semibold text-slate-300">{t('刷题 AC 总进度', 'Overall AC Progress')}</span>
            <span className="font-mono font-bold text-emerald-300">
              {stats.done} / {stats.total} ({stats.pct}%)
            </span>
          </div>
          <div className="h-2 rounded-full bg-slate-800 overflow-hidden">
            <div
              className="h-full bg-emerald-500 transition-all duration-300"
              style={{ width: `${stats.pct}%` }}
            />
          </div>
          <div className="grid grid-cols-3 gap-2 text-center text-[11px] font-mono">
            <div className="p-1.5 rounded-lg bg-emerald-500/15 border border-emerald-500/30 text-emerald-300">
              <div className="font-bold">Easy</div>
              <div>{stats.easy.done}/{stats.easy.total}</div>
            </div>
            <div className="p-1.5 rounded-lg bg-amber-500/15 border border-amber-500/30 text-amber-300">
              <div className="font-bold">Medium</div>
              <div>{stats.medium.done}/{stats.medium.total}</div>
            </div>
            <div className="p-1.5 rounded-lg bg-rose-500/15 border border-rose-500/30 text-rose-300">
              <div className="font-bold">Hard</div>
              <div>{stats.hard.done}/{stats.hard.total}</div>
            </div>
          </div>
        </div>
      </div>

      {/* Filters Toolbar */}
      <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-4 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          {/* Course pills */}
          <div className="flex flex-wrap items-center gap-1.5">
            {(
              [
                { id: 'all', label: t(`全部 (${LEETCODE_BANK.length})`, `All (${LEETCODE_BANK.length})`) },
                { id: 'csci60', label: `CSCI 60 (${LEETCODE_BANK.filter((p) => p.course === 'csci60').length})` },
                { id: 'csci61', label: `CSCI 61 (${LEETCODE_BANK.filter((p) => p.course === 'csci61').length})` },
                { id: 'csci62', label: `CSCI 62 (${LEETCODE_BANK.filter((p) => p.course === 'csci62').length})` },
              ] as const
            ).map((c) => (
              <button
                key={c.id}
                onClick={() => {
                  setCourseFilter(c.id);
                  setUnitFilter('all');
                }}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition ${
                  courseFilter === c.id
                    ? 'bg-indigo-600 border-indigo-400 text-white'
                    : 'bg-slate-950/70 border-slate-800 text-slate-300 hover:border-slate-600'
                }`}
              >
                {c.label}
              </button>
            ))}
          </div>

          {/* Difficulty & Status pills */}
          <div className="flex flex-wrap items-center gap-1.5">
            {(['all', 'Easy', 'Medium', 'Hard'] as const).map((d) => (
              <button
                key={d}
                onClick={() => setDiffFilter(d)}
                className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold border transition ${
                  diffFilter === d
                    ? 'bg-indigo-600 border-indigo-400 text-white'
                    : 'bg-slate-950/70 border-slate-800 text-slate-300 hover:border-slate-600'
                }`}
              >
                {d === 'all' ? t('全部难度', 'Any Diff') : d}
              </button>
            ))}

            <span className="text-slate-700 mx-0.5">|</span>

            {(
              [
                { id: 'all', label: t('全部状态', 'All') },
                { id: 'todo', label: t('未刷', 'To-Do') },
                { id: 'solved', label: t('已 AC', 'Solved') },
                { id: 'starred', label: t(`复习本 (${progress.starredLeetCode.length})`, `Starred (${progress.starredLeetCode.length})`) },
              ] as const
            ).map((st) => (
              <button
                key={st.id}
                onClick={() => setStatusFilter(st.id)}
                className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold border transition ${
                  statusFilter === st.id
                    ? 'bg-emerald-600 border-emerald-400 text-white'
                    : 'bg-slate-950/70 border-slate-800 text-slate-300 hover:border-slate-600'
                }`}
              >
                {st.label}
              </button>
            ))}
          </div>
        </div>

        {/* Search + Unit Selector */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
          <div className="md:col-span-7 relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t(
                '按题号、标题、考点或算法搜索（例如：206、Dijkstra、BFS、B-Tree、链表、栈）...',
                'Search by #number, title, or topic (e.g. 206, Dijkstra, BFS, BST, Stack, RSA)...'
              )}
              className="w-full pl-10 pr-4 py-2 rounded-xl bg-slate-950/80 border border-slate-800 text-xs sm:text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-indigo-500"
            />
          </div>

          <div className="md:col-span-5">
            <select
              value={unitFilter}
              onChange={(e) => setUnitFilter(e.target.value)}
              className="w-full px-3.5 py-2 rounded-xl bg-slate-950/80 border border-slate-800 text-xs sm:text-sm text-slate-200 focus:outline-none focus:border-indigo-500"
            >
              <option value="all">
                {t(
                  `筛选指定单元：全部 ${availableUnits.length} 个教学单元`,
                  `Filter by Unit: All ${availableUnits.length} Units`
                )}
              </option>
              {availableUnits.map((u) => (
                <option key={u.id} value={u.id}>
                  {courseLabel(u.course)} · {u.weekLabel} — {isEn ? CAMPUS_UNIT_EN[u.id]?.title ?? u.englishTitle : u.title}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Problem List */}
      <div className="space-y-3">
        {filteredProblems.length === 0 ? (
          <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-10 text-center text-sm text-slate-400">
            {t('没有找到符合筛选条件的题目，试试清空搜索词或切换课程筛选。', 'No matching problems found. Try clearing the search or switching filters.')}
          </div>
        ) : (
          filteredProblems.map((p) => {
            const isExpanded = expandedNum === p.number;
            const isSolved = progress.solvedLeetCode.includes(p.number);
            const isStarred = progress.starredLeetCode.includes(p.number);
            const showHint = Boolean(revealedHints[p.number]);
            const showSol = Boolean(revealedSolutions[p.number]);
            const unitMeta = unitLabelMap[p.unitId];

            return (
              <div
                key={p.number}
                className={`rounded-2xl border transition overflow-hidden ${
                  isSolved
                    ? 'border-emerald-500/40 bg-slate-900/90'
                    : 'border-slate-800 bg-slate-900/80 hover:border-slate-700'
                }`}
              >
                {/* Compact Row Header */}
                <div className="p-4 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-start sm:items-center gap-3 min-w-0 flex-1">
                    {/* AC Checkbox */}
                    <button
                      onClick={() => toggleLeetCodeSolved(p.number)}
                      title={isSolved ? t('取消已 AC 打卡', 'Unmark AC') : t('标记已 AC 通过', 'Mark as Solved (AC)')}
                      className={`mt-0.5 sm:mt-0 w-7 h-7 rounded-xl border flex items-center justify-center shrink-0 transition ${
                        isSolved
                          ? 'bg-emerald-600 border-emerald-400 text-white'
                          : 'bg-slate-950/70 border-slate-700 text-slate-500 hover:border-emerald-400 hover:text-emerald-300'
                      }`}
                    >
                      <CheckCircle2 className="w-4 h-4" />
                    </button>

                    {/* Title + Badges */}
                    <button
                      onClick={() => setExpandedNum(isExpanded ? null : p.number)}
                      className="text-left min-w-0 flex-1 space-y-1 group"
                    >
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-mono text-xs font-bold text-indigo-300">#{p.number}</span>
                        <span className="text-sm sm:text-base font-bold text-white group-hover:text-indigo-300 transition">
                          {isEn ? p.titleEn : `${p.titleZh} · ${p.titleEn}`}
                        </span>
                        <span className={`px-2 py-0.5 rounded-md border text-[11px] font-mono font-bold ${diffBadge(p.difficulty)}`}>
                          {p.difficulty}
                        </span>
                      </div>

                      <div className="flex flex-wrap items-center gap-1.5 text-[11px]">
                        <span className="px-2 py-0.5 rounded bg-indigo-500/20 text-indigo-300 font-mono font-semibold">
                          {courseLabel(p.course)} · {unitMeta?.week}
                        </span>
                        {p.tags.map((tag) => (
                          <span
                            key={tag}
                            className="px-2 py-0.5 rounded bg-slate-950/70 border border-slate-800 text-slate-400"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </button>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      onClick={() => toggleLeetCodeStarred(p.number)}
                      title={t('加入/移出复习本', 'Toggle Review Star')}
                      className={`p-2 rounded-xl border transition ${
                        isStarred
                          ? 'bg-amber-500/20 border-amber-400/50 text-amber-300'
                          : 'bg-slate-950/70 border-slate-800 text-slate-400 hover:text-amber-300'
                      }`}
                    >
                      <Star className={`w-4 h-4 ${isStarred ? 'fill-amber-400' : ''}`} />
                    </button>

                    <a
                      href={`https://leetcode.com/problems/${p.slug}/`}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-xs font-semibold text-white transition"
                    >
                      LeetCode <ExternalLink className="w-3.5 h-3.5" />
                    </a>

                    <a
                      href={`https://leetcode.cn/problems/${p.slug}/`}
                      target="_blank"
                      rel="noreferrer"
                      className="hidden sm:inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-xs font-semibold text-slate-200 transition"
                    >
                      {t('力扣.cn', 'CN')} <ExternalLink className="w-3 h-3" />
                    </a>

                    <button
                      onClick={() => setExpandedNum(isExpanded ? null : p.number)}
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-xs font-semibold text-slate-200 transition"
                    >
                      {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                      {isExpanded ? t('收起', 'Hide') : t('考点与题解', 'Study')}
                    </button>
                  </div>
                </div>

                {/* Expanded Study Drawer */}
                {isExpanded && (
                  <div className="px-5 pb-5 pt-3 border-t border-slate-800 bg-slate-950/50 space-y-4">
                    {/* Course Mapping Banner */}
                    <div className="p-3.5 rounded-xl bg-indigo-950/25 border border-indigo-500/35 flex flex-wrap items-center justify-between gap-3">
                      <div className="space-y-1 flex-1 min-w-[240px]">
                        <div className="text-xs font-bold text-indigo-300 flex items-center gap-1.5">
                          <BookOpen className="w-3.5 h-3.5" />
                          {t('为什么这道题考的正是本课内容？', 'Course Connection')}
                        </div>
                        <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                          {renderRichInline(isEn ? p.whyMatchEn : p.whyMatchZh)}
                        </p>
                      </div>
                      <button
                        onClick={() => onJumpToUnit(p.course, p.unitId)}
                        className="shrink-0 px-3 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-xs font-semibold text-white transition"
                      >
                        {t('回看对应单元讲义 →', 'Review Unit Slides ->')}
                      </button>
                    </div>

                    {/* Reveal Controls: Hint + C++11 Solution */}
                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        onClick={() =>
                          setRevealedHints((prev) => ({ ...prev, [p.number]: !prev[p.number] }))
                        }
                        className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-amber-950/30 hover:bg-amber-950/50 border border-amber-500/40 text-xs font-semibold text-amber-200 transition"
                      >
                        <Lightbulb className="w-3.5 h-3.5 text-amber-400" />
                        {showHint
                          ? t('隐藏思路提示', 'Hide Hint')
                          : t('先看伪代码思路提示（不剧透）', 'Show Pseudocode Hint (Spoiler-Free)')}
                      </button>

                      <button
                        onClick={() =>
                          setRevealedSolutions((prev) => ({ ...prev, [p.number]: !prev[p.number] }))
                        }
                        className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-xs font-semibold text-white transition"
                      >
                        {showSol ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                        {showSol
                          ? t('收起 C++11 参考代码', 'Hide C++11 Solution')
                          : t('查看 C++11 参考代码 & 复杂度', 'Reveal C++11 Solution & Complexity')}
                      </button>
                    </div>

                    {showHint && (
                      <div className="p-3.5 rounded-xl bg-amber-950/20 border border-amber-500/35 text-xs sm:text-sm text-amber-100 leading-relaxed">
                        <strong className="text-amber-300">{t('思路提示：', 'Hint: ')}</strong>
                        {renderRichInline(isEn ? p.hintEn : p.hintZh)}
                      </div>
                    )}

                    {showSol && (
                      <div className="rounded-xl border border-slate-700/80 bg-slate-950 overflow-hidden">
                        <div className="px-4 py-2 bg-slate-900/90 border-b border-slate-800 flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
                          <div className="flex items-center gap-3">
                            <span className="text-indigo-300 font-bold flex items-center gap-1.5">
                              <Code2 className="w-3.5 h-3.5" /> C++11 Reference
                            </span>
                            <span className="text-emerald-300">Time: {p.timeComplexity}</span>
                            <span className="text-amber-300">Space: {p.spaceComplexity}</span>
                          </div>
                          <button
                            onClick={() => handleCopy(p)}
                            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 transition"
                          >
                            {copiedNum === p.number ? (
                              <>
                                <Check className="w-3.5 h-3.5 text-emerald-400" />
                                {t('已复制', 'Copied')}
                              </>
                            ) : (
                              <>
                                <Copy className="w-3.5 h-3.5" />
                                {t('复制代码', 'Copy')}
                              </>
                            )}
                          </button>
                        </div>
                        <pre className="p-4 text-xs font-mono text-emerald-300 overflow-x-auto leading-relaxed">
                          <code>{p.cppSolution}</code>
                        </pre>
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};
