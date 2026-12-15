import React from 'react';
import {
  ArrowRight,
  Award,
  BookOpen,
  Code2,
  Compass,
  Cpu,
  FolderArchive,
  Gamepad2,
  GraduationCap,
  Layers,
  ShieldCheck,
  Sparkles,
  Trophy,
} from 'lucide-react';
import { COURSES_META } from '../data/coursesMeta';
import { COURSE_EN } from '../data/enTranslations';
import { ALL_CAMPUS_UNITS } from '../data/campusCurriculum';
import { INTERACTIVE_LABS } from '../data/interactiveLabsMeta';
import { LEETCODE_BANK } from '../data/leetcodeBank';
import { useProgress } from '../store/progress';
import { useLang } from '../store/language';
import { IS_PUBLIC_BUILD, MIKE_PUBLIC_DATA } from '../utils/publicBundle';
import type { AppView, CourseId } from '../types';

interface HomeHubProps {
  onNavigate: (view: AppView, opts?: { course?: CourseId; labId?: string }) => void;
  onOpenGuide: () => void;
}

export const HomeHub: React.FC<HomeHubProps> = ({ onNavigate, onOpenGuide }) => {
  const { progress, computeGpa } = useProgress();
  const { lang, t } = useLang();
  const isEn = lang === 'en';
  const { gpa, letter, examsTaken } = computeGpa();
  const completedLabsCount = Object.keys(progress.completedGameLabs).length;
  const totalUnitChecks =
    progress.completedLectures.length +
    progress.completedPractices.length +
    progress.completedLabs.length +
    progress.completedHomeworks.length;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 md:py-12 space-y-10">
      {/* Hero */}
      <section className="relative overflow-hidden rounded-3xl border border-indigo-500/25 bg-gradient-to-br from-slate-900 via-slate-900/95 to-indigo-950/60 p-7 md:p-11 shadow-2xl">
        <div className="relative z-10 max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/15 border border-indigo-400/30 text-indigo-200 text-xs font-medium">
            <Sparkles className="w-3.5 h-3.5 text-amber-300" />
            {t(
              '基于 Mike 真实 CSCI 60 · 61 · 62 全部课程心血构建 · 原文件 100% 保留',
              'Built from Mike’s complete CSCI 60 · 61 · 62 coursework & notes · Original folders 100% untouched'
            )}
          </div>

          <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight text-white leading-tight">
            CS Quest：
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-300 via-emerald-300 to-rose-300">
              {t('从内存字节到系统攻防', 'From Stack Bytes to System Exploits')}
            </span>
          </h1>

          <p className="text-slate-300 text-base md:text-lg leading-relaxed">
            {t(
              '两种学习模式自由切换、中英双语原汁原味：既可以像大学生一样按周听教授原版 PPT/视频、练 g++ 与 Lab、写作业、考期中期末拿 GPA；也可以直接冲进互动解谜实验室，把指针内存图、B-Tree 平衡、多态切片与 Buffer Overflow 亲手玩透！',
              'Two synchronized learning modes in authentic Course English or Chinese: take CSCI 60 → 61 → 62 like an undergrad (professor slides, g++ terminal, Qt apps, homework & GPA exams), or dive straight into 15 hands-on visual puzzle labs!'
            )}
          </p>

          {/* Live Stats Bar */}
          <div className="pt-2 flex flex-wrap gap-3">
            <div className="px-4 py-2 rounded-xl bg-slate-950/70 border border-slate-800 flex items-center gap-2.5">
              <Award className="w-4 h-4 text-amber-400" />
              <div className="text-xs">
                <div className="text-slate-400">{t('当前模拟 GPA', 'Simulated GPA')}</div>
                <div className="text-slate-100 font-bold">
                  {examsTaken > 0 ? `${gpa.toFixed(1)} (${letter})` : t('待首考', 'Not taken')}
                </div>
              </div>
            </div>
            <div className="px-4 py-2 rounded-xl bg-slate-950/70 border border-slate-800 flex items-center gap-2.5">
              <Gamepad2 className="w-4 h-4 text-emerald-400" />
              <div className="text-xs">
                <div className="text-slate-400">{t('解谜关卡进度', 'Labs Cleared')}</div>
                <div className="text-slate-100 font-bold">
                  {completedLabsCount} / {INTERACTIVE_LABS.length}
                </div>
              </div>
            </div>
            <div className="px-4 py-2 rounded-xl bg-slate-950/70 border border-slate-800 flex items-center gap-2.5">
              <BookOpen className="w-4 h-4 text-indigo-400" />
              <div className="text-xs">
                <div className="text-slate-400">{t('大学修课打卡', 'Course Checklist')}</div>
                <div className="text-slate-100 font-bold">
                  {totalUnitChecks} / {ALL_CAMPUS_UNITS.length * 4}
                </div>
              </div>
            </div>
            <button
              onClick={onOpenGuide}
              className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold flex items-center gap-2 transition shadow-md"
            >
              <Compass className="w-4 h-4" />
              {t('第一次来？30 秒新手引导', 'New here? 30s Quick Guide')}
            </button>
          </div>
        </div>
      </section>

      {/* Dual Mode Selection Cards */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Mode 1 */}
        <div className="group relative rounded-3xl border border-indigo-500/30 bg-slate-900/80 hover:border-indigo-400/70 p-7 transition-all duration-200 flex flex-col justify-between shadow-xl">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="w-12 h-12 rounded-2xl bg-indigo-500/20 border border-indigo-400/30 flex items-center justify-center text-indigo-300">
                <GraduationCap className="w-6 h-6" />
              </div>
              <span className="px-3 py-1 rounded-full bg-indigo-500/15 text-indigo-200 text-xs font-semibold">
                {t('模式一 · 大学实境修课', 'Mode 1 · University Campus Track')}
              </span>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-white">
                {t('像大学生一样完整修完三门 CS 核心课', 'Experience CSCI 60 → 61 → 62 Like an Undergrad')}
              </h2>
              <p className="text-sm text-slate-400 mt-1.5 leading-relaxed">
                {t(
                  '还原真实大学教学节奏：每章涵盖 5 大标准环节，内置 15 套图文双语讲义、从零一行行写代码、你的手绘内存图、Qt 项目与 6,817 行中文批注源码！',
                  'Week-by-week syllabus across all 15 units with illustrated bilingual slides, step-by-step live coding, Mike’s Qt projects, 6,817 annotated lines, and timed exams.'
                )}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-2.5 pt-1 text-xs text-slate-300">
              <div className="px-3 py-2 rounded-xl bg-slate-950/60 border border-slate-800">
                {t('📖 听课：原版 PPT/PDF + 视频', '📖 Lectures: Original PPTX/PDF + Video')}
              </div>
              <div className="px-3 py-2 rounded-xl bg-slate-950/60 border border-slate-800">
                {t('✏️ 课堂练习：代码输出预测', '✏️ Class Practice: Output & Concept Drills')}
              </div>
              <div className="px-3 py-2 rounded-xl bg-slate-950/60 border border-slate-800">
                {t('🧪 Lab & MiniLab：g++ / Qt 实战', '🧪 Labs & MiniLabs: g++, Git, Qt & lldb')}
              </div>
              <div className="px-3 py-2 rounded-xl bg-slate-950/60 border border-slate-800">
                {t('💻 作业 + 📝 真题模拟考 GPA', '💻 Homework + 📝 Graded GPA Exams')}
              </div>
            </div>
          </div>

          <div className="mt-6 pt-5 border-t border-slate-800 flex flex-wrap items-center justify-between gap-3">
            <div className="flex gap-2">
              {COURSES_META.map((c) => (
                <button
                  key={c.id}
                  onClick={() => onNavigate('campus', { course: c.id })}
                  className="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-indigo-600/40 text-xs font-mono text-slate-200 border border-slate-700 transition"
                >
                  {c.code}
                </button>
              ))}
            </div>
            <button
              onClick={() => onNavigate('campus', { course: 'csci60' })}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-semibold transition shadow-lg shadow-indigo-900/40"
            >
              {t('进入大学修课模式', 'Enter Campus Mode')}
              <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            </button>
          </div>
        </div>

        {/* Mode 2 */}
        <div className="group relative rounded-3xl border border-emerald-500/30 bg-slate-900/80 hover:border-emerald-400/70 p-7 transition-all duration-200 flex flex-col justify-between shadow-xl">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="w-12 h-12 rounded-2xl bg-emerald-500/20 border border-emerald-400/30 flex items-center justify-center text-emerald-300">
                <Gamepad2 className="w-6 h-6" />
              </div>
              <span className="px-3 py-1 rounded-full bg-emerald-500/15 text-emerald-200 text-xs font-semibold">
                {t('模式二 · 互动解谜实验室', 'Mode 2 · Interactive Puzzle Labs')}
              </span>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-white">
                {t('12 大专属可视化引擎 + 3 个学长 Debug 诊所', '12 Bespoke Visual Engines + 3 Real Debug Clinics')}
              </h2>
              <p className="text-sm text-slate-400 mt-1.5 leading-relaxed">
                {t(
                  '拒绝枯燥套皮刷题！把 g++ 编译、指针内存图、B-Tree 平衡、多态切片与 Buffer Overflow 变成可动手敲命令、调指针、切边界、注入字节的硬核互动谜题！',
                  'No boring quiz skins! Type real g++ commands, trace bottom-up Stack/Heap diagrams, split Order-3 B-Trees, slice C++ objects, and hijack Return Addresses with hex payloads!'
                )}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-1 text-xs">
              <div className="p-2.5 rounded-xl bg-indigo-950/40 border border-indigo-500/25">
                <div className="font-semibold text-indigo-300 flex items-center gap-1">
                  <Cpu className="w-3.5 h-3.5" /> World 60
                </div>
                <div className="text-slate-400 mt-1">
                  {t('g++ 终端 · 内存画布 · Big Three · 双轨链表', 'g++ CLI · Memory · Rule of 3 · P_iterator')}
                </div>
              </div>
              <div className="p-2.5 rounded-xl bg-emerald-950/40 border border-emerald-500/25">
                <div className="font-semibold text-emerald-300 flex items-center gap-1">
                  <Layers className="w-3.5 h-3.5" /> World 61
                </div>
                <div className="text-slate-400 mt-1">
                  {t('调车场 · 堆站台 · B-Tree 法庭', 'Shunting-Yard · Heaps · B-Tree Court')}
                </div>
              </div>
              <div className="p-2.5 rounded-xl bg-rose-950/40 border border-rose-500/25">
                <div className="font-semibold text-rose-300 flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5" /> World 62
                </div>
                <div className="text-slate-400 mt-1">
                  {t('图雷达 · 切片/ML · 溢出黑客', 'Graph BFS · Slicing/ML · Exploits & RSA')}
                </div>
              </div>
            </div>
          </div>

          <div className="mt-6 pt-5 border-t border-slate-800 flex items-center justify-between gap-3">
            <span className="text-xs text-slate-400">
              {t('每关内置「Mike 学长悄悄话」与原文件直达', 'Every lab links directly to source slides & code')}
            </span>
            <button
              onClick={() => onNavigate('lab')}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-semibold transition shadow-lg shadow-emerald-900/40"
            >
              {t('进入互动解谜实验室', 'Launch Interactive Labs')}
              <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            </button>
          </div>
        </div>
      </section>

      {/* Three Course Progression Strip */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {COURSES_META.map((c) => {
          const borderClass =
            c.accent === 'indigo'
              ? 'border-indigo-500/25 hover:border-indigo-400/50'
              : c.accent === 'emerald'
              ? 'border-emerald-500/25 hover:border-emerald-400/50'
              : 'border-rose-500/25 hover:border-rose-400/50';
          const badgeClass =
            c.accent === 'indigo'
              ? 'text-indigo-300 bg-indigo-500/15'
              : c.accent === 'emerald'
              ? 'text-emerald-300 bg-emerald-500/15'
              : 'text-rose-300 bg-rose-500/15';
          const cTitle = isEn ? COURSE_EN[c.id].title : c.title;
          const cTagline = isEn ? COURSE_EN[c.id].tagline : c.tagline;
          return (
            <div
              key={c.id}
              className={`rounded-2xl border ${borderClass} bg-slate-900/65 p-5 flex flex-col justify-between transition`}
            >
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className={`px-2.5 py-0.5 rounded-lg text-xs font-mono font-bold ${badgeClass}`}>
                    {c.code}
                  </span>
                  <span className="text-[11px] text-slate-500">
                    {isEn ? COURSE_EN[c.id].professor : c.professor}
                  </span>
                </div>
                <h3 className="text-lg font-bold text-white">{cTitle}</h3>
                <p className="text-xs text-slate-400 mt-1.5 leading-relaxed">{cTagline}</p>
              </div>
              <div className="mt-4 pt-3 border-t border-slate-800/80 flex gap-2">
                <button
                  onClick={() => onNavigate('campus', { course: c.id })}
                  className="flex-1 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-slate-200 font-medium transition"
                >
                  {t('修课大纲', 'Syllabus')}
                </button>
                <button
                  onClick={() =>
                    onNavigate('lab', {
                      labId: INTERACTIVE_LABS.find((l) => l.course === c.id)?.id,
                    })
                  }
                  className="flex-1 py-1.5 rounded-lg bg-slate-800/70 hover:bg-slate-700 text-xs text-slate-200 font-medium transition"
                >
                  {t('解谜闯关', 'Labs')}
                </button>
                <button
                  onClick={() => onNavigate('leetcode', { course: c.id })}
                  className="flex-1 py-1.5 rounded-lg bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-500/35 text-xs text-emerald-300 font-semibold transition"
                >
                  {t('刷题', 'LeetCode')}
                </button>
              </div>
            </div>
          );
        })}
      </section>

      {/* Curated LeetCode Practice Bank Strip */}
      <section className="rounded-2xl border border-emerald-500/35 bg-emerald-950/15 px-6 py-4 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <Trophy className="w-5 h-5 text-emerald-400 shrink-0" />
          <div className="text-sm text-slate-300">
            <span className="font-semibold text-white">
              {t(
                `LeetCode 课程同步刷题题库（${LEETCODE_BANK.length} 道 100% 免费精选真题 · 已 AC ${progress.solvedLeetCode.length} 题）`,
                `LeetCode Course-Aligned Practice Bank (${LEETCODE_BANK.length} Free Curated Problems · ${progress.solvedLeetCode.length} Solved)`
              )}
            </span>{' '}
            {t(
              '每道题精准绑定 CSCI 60 / 61 / 62 对应单元，内置伪代码思路提示、C++11 标准参考解与 LeetCode / 力扣直达提交。',
              'Mapped to every unit of CSCI 60 / 61 / 62 with spoiler-free hints, C++11 solutions & direct LeetCode links.'
            )}
          </div>
        </div>
        <button
          onClick={() => onNavigate('leetcode')}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-xs font-semibold text-white transition shadow-sm"
        >
          <Code2 className="w-4 h-4" />
          {t('进入刷题题库 →', 'Open LeetCode Bank →')}
        </button>
      </section>

      {/* Original Archive Strip */}
      <section className="rounded-2xl border border-slate-800 bg-slate-900/50 px-6 py-4 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <FolderArchive className="w-5 h-5 text-amber-400 shrink-0" />
          <div className="text-sm text-slate-300">
            <span className="font-semibold text-white">
              {IS_PUBLIC_BUILD
                ? t('想直接翻阅 Mike 的原创源码与手绘图？', 'Want to browse Mike’s original code & diagrams?')
                : t('想直接翻阅全部原始资料？', 'Want to browse every original file?')}
            </span>{' '}
            {IS_PUBLIC_BUILD
              ? t(
                  `精选收录 Mike 亲写的 ${MIKE_PUBLIC_DATA.stats.totalFiles} 份高赞中文批注 C++ 源码、手绘内存/B-Tree 图、Qt 桌面项目与 ML Notebook（含 ${MIKE_PUBLIC_DATA.stats.totalCjkCommentLines.toLocaleString()} 行中文批注），全部支持在线零报错预览！`,
                  `Browse Mike’s ${MIKE_PUBLIC_DATA.stats.totalFiles} curated annotated C++ files, hand-drawn Stack/Heap & B-Tree diagrams, Qt apps & ML notebooks (${MIKE_PUBLIC_DATA.stats.totalCjkCommentLines.toLocaleString()} study notes) live in your browser!`
                )
              : t(
                  '支持按原始文件夹树检索全部 1,032 份原版 PDF、PPTX、视频、Qt 项目、GitHub 补全 Lab/Quiz 与 Mike 批注源码，原目录 100% 只读保留。',
                  'Browse all 1,032 files by original folder tree (PDFs, PPTX decks, videos, Qt projects, GitHub Labs/Quizzes & annotated code) — 100% read-only.'
                )}
          </div>
        </div>
        <button
          onClick={() => onNavigate('archive')}
          className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-slate-100 border border-slate-700 transition"
        >
          {IS_PUBLIC_BUILD
            ? t('打开 Mike 原创源码与手绘图馆 →', 'Open Mike’s Code & Diagram Showcase →')
            : t('打开按目录分类的原始档案库 →', 'Open 1,032-File Folder Archive →')}
        </button>
      </section>
    </div>
  );
};
