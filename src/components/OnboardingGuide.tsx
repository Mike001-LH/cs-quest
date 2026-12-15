import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  FolderArchive,
  Gamepad2,
  GraduationCap,
  Keyboard,
  Languages,
  Laptop,
  Moon,
  Sparkles,
  Sun,
  Terminal,
  Wrench,
  X,
} from 'lucide-react';
import type { AppView, CourseId } from '../types';
import { useTheme } from '../store/theme';
import { useLang } from '../store/language';
import { usePlatform } from '../store/platform';
import { IS_PUBLIC_BUILD, MIKE_PUBLIC_DATA } from '../utils/publicBundle';

export const ONBOARDING_SEEN_KEY = 'cs_quest_onboarding_seen_v2';

interface OnboardingGuideProps {
  open: boolean;
  onClose: () => void;
  onQuickLaunch: (view: AppView, opts?: { course?: CourseId; labId?: string }) => void;
}

const TOTAL_STEPS = 5;

export const OnboardingGuide: React.FC<OnboardingGuideProps> = ({
  open,
  onClose,
  onQuickLaunch,
}) => {
  const [step, setStep] = useState(0);
  const { theme, setTheme } = useTheme();
  const { lang, setLang, t } = useLang();
  const { os, setOs, isMac, modKey } = usePlatform();

  useEffect(() => {
    if (open) setStep(0);
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
        return;
      }
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      if (e.key === 'ArrowRight') setStep((s) => Math.min(TOTAL_STEPS - 1, s + 1));
      if (e.key === 'ArrowLeft') setStep((s) => Math.max(0, s - 1));
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  const finishAndGo = (view: AppView, opts?: { course?: CourseId; labId?: string }) => {
    onClose();
    onQuickLaunch(view, opts);
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/65 backdrop-blur-sm flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label={t('新手引导', 'Quick Start Guide')}
    >
      <div className="w-full max-w-2xl rounded-3xl border border-slate-700 bg-slate-900 shadow-2xl overflow-hidden">
        {/* Top Progress Header */}
        <div className="px-5 py-4 bg-slate-950/80 border-b border-slate-800 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-xs font-semibold text-indigo-300 whitespace-nowrap">
            <Sparkles className="w-4 h-4 text-amber-400 shrink-0" />
            <span>
              {t(`新手引导 · 第 ${step + 1} / ${TOTAL_STEPS} 步`, `Quick Guide · Step ${step + 1} / ${TOTAL_STEPS}`)}
            </span>
          </div>

          <div className="flex items-center gap-1.5">
            {Array.from({ length: TOTAL_STEPS }).map((_, i) => (
              <button
                key={i}
                onClick={() => setStep(i)}
                aria-label={`Step ${i + 1}`}
                className={`h-2 rounded-full transition-all ${
                  i === step ? 'w-7 bg-indigo-500' : i < step ? 'w-2.5 bg-emerald-400' : 'w-2.5 bg-slate-700'
                }`}
              />
            ))}
          </div>

          <button
            onClick={onClose}
            className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-slate-300 whitespace-nowrap shrink-0 transition"
          >
            {t('跳过', 'Skip')} <X className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 md:p-8 min-h-[385px] flex flex-col justify-between gap-6">
          {/* STEP 1: Device OS + Language + Theme */}
          {step === 0 && (
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/15 border border-indigo-400/30 text-indigo-300 text-xs font-semibold">
                {t('欢迎来到 CS Quest · 个人偏好初始化', 'Welcome to CS Quest · Setup Your Preferences')}
              </div>
              <h2 className="text-2xl font-extrabold text-white leading-snug">
                {t('第一步：告诉我们你的电脑系统与习惯 👋', 'Step 1: Choose Your Device, Language & Theme 👋')}
              </h2>
              <p className="text-sm text-slate-300 leading-relaxed">
                {t(
                  'Mac 和 Windows 在安装 g++、终端命令（Terminal vs Cygwin/Git Bash）、调试器（lldb vs gdb）与快捷键上都有差异，选好后全站内容会自动为你切换！',
                  'macOS and Windows differ in compiler setup (Xcode vs Cygwin64), terminals, debuggers (lldb vs gdb), and shortcuts — pick yours below to tailor the entire platform!'
                )}
              </p>

              {/* OS Picker (Primary!) */}
              <div className="p-4 rounded-2xl bg-indigo-950/25 border border-indigo-500/35 space-y-2.5">
                <div className="text-xs font-bold text-white flex items-center gap-1.5">
                  <Laptop className="w-4 h-4 text-indigo-400" />
                  {t('你正在使用什么电脑？(Device OS)', 'What computer are you using? (Device OS)')}
                </div>
                <div className="grid grid-cols-2 gap-2.5">
                  <button
                    onClick={() => setOs('mac')}
                    className={`p-3 rounded-xl text-left border transition ${
                      os === 'mac'
                        ? 'bg-indigo-600 border-indigo-400 text-white'
                        : 'bg-slate-900 border-slate-700 text-slate-300 hover:border-indigo-400'
                    }`}
                  >
                    <div className="text-sm font-bold">🍎 macOS (MacBook / iMac)</div>
                    <div className="text-[11px] opacity-85 mt-0.5">
                      Terminal · Xcode · lldb · ⌘ 快捷键
                    </div>
                  </button>
                  <button
                    onClick={() => setOs('windows')}
                    className={`p-3 rounded-xl text-left border transition ${
                      os === 'windows'
                        ? 'bg-indigo-600 border-indigo-400 text-white'
                        : 'bg-slate-900 border-slate-700 text-slate-300 hover:border-indigo-400'
                    }`}
                  >
                    <div className="text-sm font-bold">🪟 Windows (PC)</div>
                    <div className="text-[11px] opacity-85 mt-0.5">
                      Cygwin64 / Git Bash · gdb · Ctrl 快捷键
                    </div>
                  </button>
                </div>
              </div>

              {/* Language & Theme */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="p-3 rounded-2xl bg-slate-950/70 border border-slate-800 space-y-2">
                  <div className="text-xs font-bold text-white flex items-center gap-1.5">
                    <Languages className="w-3.5 h-3.5 text-emerald-400" />
                    {t('语言 (Language)', 'Language')}
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => setLang('en')}
                      className={`flex-1 py-1.5 rounded-xl text-xs font-semibold border transition ${
                        lang === 'en'
                          ? 'bg-emerald-600 border-emerald-400 text-white'
                          : 'bg-slate-800 border-slate-700 text-slate-300'
                      }`}
                    >
                      English (Original)
                    </button>
                    <button
                      onClick={() => setLang('zh')}
                      className={`flex-1 py-1.5 rounded-xl text-xs font-semibold border transition ${
                        lang === 'zh'
                          ? 'bg-indigo-600 border-indigo-400 text-white'
                          : 'bg-slate-800 border-slate-700 text-slate-300'
                      }`}
                    >
                      中文
                    </button>
                  </div>
                </div>

                <div className="p-3 rounded-2xl bg-slate-950/70 border border-slate-800 space-y-2">
                  <div className="text-xs font-bold text-white flex items-center gap-1.5">
                    <Sun className="w-3.5 h-3.5 text-amber-400" />
                    {t('护眼主题 (Theme)', 'Display Theme')}
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => setTheme('light')}
                      className={`flex-1 flex items-center justify-center gap-1 py-1.5 rounded-xl text-xs font-semibold border transition ${
                        theme === 'light'
                          ? 'bg-indigo-600 border-indigo-400 text-white'
                          : 'bg-slate-800 border-slate-700 text-slate-300'
                      }`}
                    >
                      <Sun className="w-3.5 h-3.5" /> {t('浅色护眼', 'Light')}
                    </button>
                    <button
                      onClick={() => setTheme('dark')}
                      className={`flex-1 flex items-center justify-center gap-1 py-1.5 rounded-xl text-xs font-semibold border transition ${
                        theme === 'dark'
                          ? 'bg-indigo-600 border-indigo-400 text-white'
                          : 'bg-slate-800 border-slate-700 text-slate-300'
                      }`}
                    >
                      <Moon className="w-3.5 h-3.5" /> {t('深色', 'Dark')}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* STEP 2: OS-Specific Required CS Software & Shortcuts */}
          {step === 1 && (
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-3">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/15 border border-amber-400/30 text-amber-300 text-xs font-semibold">
                  <Wrench className="w-3.5 h-3.5" />
                  {isMac
                    ? t('🍎 macOS 课前必备安装清单（来自教授官方安装指南）', '🍎 macOS Required Software (From Course Setup Docs)')
                    : t('🪟 Windows 课前必备安装清单（来自教授官方安装指南）', '🪟 Windows Required Software (From Course Setup Docs)')}
                </div>
              </div>

              <h2 className="text-xl font-extrabold text-white">
                {t('修读 CSCI 60 → 62 教授要求安装哪些软件？', 'What CS Software Do Professors Require You to Install?')}
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
                <div className="p-3 rounded-xl bg-slate-950/70 border border-slate-800 space-y-1">
                  <div className="font-bold text-indigo-300">CSCI 60 / 61 · C++ & 编辑器</div>
                  <p className="text-slate-300 leading-relaxed">
                    {isMac
                      ? t(
                          '安装 Sublime Text + Xcode（打开一次同意 License），用自带 Terminal 跑 g++；工作目录不要含空格！',
                          'Install Sublime Text + Xcode (open once to accept license). Use Terminal for g++; no spaces in folder names!'
                        )
                      : t(
                          '安装 Sublime Text + Cygwin64（在 Select Packages → Devel 勾选 g++、make、gdb），文件存 cygwin64/home/<名>/ 下！',
                          'Install Sublime Text + Cygwin64 (Select Packages → Devel: g++, make, gdb). Save code under cygwin64/home/<user>/!'
                        )}
                  </p>
                </div>

                <div className="p-3 rounded-xl bg-slate-950/70 border border-slate-800 space-y-1">
                  <div className="font-bold text-emerald-300">CSCI 62 · Git & Qt Creator</div>
                  <p className="text-slate-300 leading-relaxed">
                    {isMac
                      ? t(
                          'Xcode 已带 git 和 make；Week 4 安装 Qt Creator（预留数小时！），运行前务必核对 Working Directory。',
                          'git & make come with Xcode. Install Qt Creator in Week 4 (allow a few hours!) and verify Working Directory.'
                        )
                      : t(
                          '安装 Git for Windows（用 Git Bash）；Week 4 安装 Qt Creator + MinGW Kit（预留数小时！）。',
                          'Install Git for Windows (use Git Bash); install Qt Creator + MinGW Kit in Week 4 (allow a few hours!).'
                        )}
                  </p>
                </div>

                <div className="p-3 rounded-xl bg-slate-950/70 border border-slate-800 space-y-1">
                  <div className="font-bold text-rose-300">
                    CSCI 62 · {isMac ? 'lldb 调试器' : 'gdb 调试器'} & Jupyter
                  </div>
                  <p className="text-slate-300 leading-relaxed">
                    {isMac
                      ? t(
                          'Terminal 验证 lldb；Data Science 用 pip install notebook ipykernel 或 Anaconda 启动 Jupyter。',
                          'Verify lldb in Terminal; install Jupyter Notebook via pip or Anaconda for Module 4 Data Science.'
                        )
                      : t(
                          'Cygwin 验证 gdb；Data Science 在 cmd 用 pip install notebook ipykernel 或安装 Anaconda。',
                          'Verify gdb in Cygwin; install Jupyter Notebook via pip in cmd or Anaconda Navigator.'
                        )}
                  </p>
                </div>

                <div className="p-3 rounded-xl bg-slate-950/70 border border-slate-800 space-y-1">
                  <div className="font-bold text-amber-300 flex items-center gap-1">
                    <Keyboard className="w-3.5 h-3.5" />
                    {t(`本平台 ${isMac ? 'Mac' : 'Windows'} 快捷键`, `${isMac ? 'macOS' : 'Windows'} Shortcuts Supported`)}
                  </div>
                  <p className="text-slate-300 leading-relaxed font-mono text-[11px]">
                    {modKey}+C/V/A/Z · Alt+1~5 {t('切页面', 'switch views')} · {modKey}+/ {t('开引导', 'guide')} · Tab/↑↓ {t('终端补全与历史', 'CLI autocomplete & history')}
                  </p>
                </div>
              </div>

              <div className="text-xs text-slate-400">
                {t(
                  '💡 进入「大学修课模式」后，每门课顶部都有专属的「环境安装准备清单」，可一键查看教授原版 setup.pdf 与安装文档！',
                  '💡 Every course in Campus Mode also includes a dedicated OS-specific Setup Checklist with direct links to the professors’ official setup PDFs!'
                )}
              </div>
            </div>
          )}

          {/* STEP 3: Campus Mode */}
          {step === 2 && (
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-indigo-500/20 border border-indigo-400/30 flex items-center justify-center text-indigo-300">
                <GraduationCap className="w-6 h-6" />
              </div>
              <h2 className="text-2xl font-extrabold text-white">
                {t('路线一：🎓 大学实境修课模式', 'Path 1: 🎓 Authentic University Campus Mode')}
              </h2>
              <p className="text-sm text-slate-300 leading-relaxed">
                {t(
                  '想系统从头学或考前复习？像真实大学生一样按周完成 5 大环节：',
                  'Take CSCI 60 → 61 → 62 week-by-week like an undergrad, completing all 5 authentic stages per unit:'
                )}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
                <div className="p-3 rounded-xl bg-slate-950/70 border border-slate-800 text-slate-200">
                  {t('1. 听课：内嵌看教授原版 PDF/PPT、视频与 Mike 手绘图', '1. Lectures: Original professor PDF/PPTX decks, videos & hand-drawn diagrams')}
                </div>
                <div className="p-3 rounded-xl bg-slate-950/70 border border-slate-800 text-slate-200">
                  {t('2. 课堂练习：互动概念与输出预测题', '2. Class Practice: Output prediction & concept drills')}
                </div>
                <div className="p-3 rounded-xl bg-slate-950/70 border border-slate-800 text-slate-200">
                  {t('3. Lab & 作业：g++、Qt 项目、踩坑预警与原码对照', '3. Labs & HW: g++ terminal, Qt apps, pitfall warnings & real solutions')}
                </div>
                <div className="p-3 rounded-xl bg-slate-950/70 border border-slate-800 text-slate-200">
                  {t('4. Quiz / 大考：计时交卷并实时算 4.0 模拟 GPA！', '4. Quizzes & Exams: Timed mocks that compute your live 4.0 GPA!')}
                </div>
              </div>
            </div>
          )}

          {/* STEP 4: Interactive Labs */}
          {step === 3 && (
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-emerald-500/20 border border-emerald-400/30 flex items-center justify-center text-emerald-300">
                <Gamepad2 className="w-6 h-6" />
              </div>
              <h2 className="text-2xl font-extrabold text-white">
                {t('路线二：🕹️ 互动解谜实验室（15 关）', 'Path 2: 🕹️ Interactive Puzzle Labs (15 Stages)')}
              </h2>
              <p className="text-sm text-slate-300 leading-relaxed">
                {t(
                  '把最难懂的 CS 核心原理变成真正能上手操作的模拟器，且与修课模式一键互跳：',
                  'Hands-on visual simulations for the hardest CS concepts — linked directly to matching lecture slides:'
                )}
              </p>
              <div className="space-y-2 text-xs">
                <div className="p-3 rounded-xl bg-indigo-950/25 border border-indigo-500/30 text-indigo-200">
                  {t(
                    'World 60：g++ 终端编译工坊 · Stack/Heap 孤儿内存排雷 · 浅拷贝与 Big Three · HW9 双轨链表',
                    'World 60: g++ Terminal Compiler · Stack/Heap Diagrams · Shallow Copy & Rule of 3 · HW9 P_iterator'
                  )}
                </div>
                <div className="p-3 rounded-xl bg-emerald-950/25 border border-emerald-500/30 text-emerald-200">
                  {t(
                    'World 61：Infix→Postfix 调车场 · 循环队列 · 堆与火车站台 · Order-3 B-Tree Rule 6 法庭',
                    'World 61: Shunting-Yard & Circular Queue · Heap & Min-Platforms · Order-3 B-Tree Rule 6 Court'
                  )}
                </div>
                <div className="p-3 rounded-xl bg-rose-950/25 border border-rose-500/30 text-rose-200">
                  {t(
                    'World 62：148 人社交网图论雷达 · 对象切片 & 2D 分类画板 · 栈帧 Buffer Overflow & RSA 42',
                    'World 62: Social Network BFS/DFS · Object Slicing & ML Boundaries · Buffer Overflow & Live RSA 42'
                  )}
                </div>
              </div>
            </div>
          )}

          {/* STEP 5: Quick Launch */}
          {step === 4 && (
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-400/30 text-emerald-300 text-xs font-semibold">
                {t('准备就绪 · 选一个起跑线立刻开始！', 'Ready to Go · Pick Your Starting Point!')}
              </div>
              <h2 className="text-2xl font-extrabold text-white">
                {t('你现在最想先做什么？', 'Where would you like to start?')}
              </h2>

              <div className="grid grid-cols-1 gap-2.5">
                <button
                  onClick={() => finishAndGo('lab', { labId: 'w60-gpp' })}
                  className="group p-3.5 rounded-2xl border border-indigo-500/40 bg-indigo-950/25 hover:border-indigo-400 text-left flex items-center justify-between gap-4 transition"
                >
                  <div className="flex items-center gap-3">
                    <Terminal className="w-5 h-5 text-indigo-400 shrink-0" />
                    <div>
                      <div className="text-sm font-bold text-white">
                        {t(
                          `先练 ${isMac ? 'Mac' : 'Windows'} g++ 终端命令 → 进入「g++ 编译工坊」`,
                          `Master ${isMac ? 'macOS' : 'Windows'} g++ CLI → Launch g++ Compiler Workshop`
                        )}
                      </div>
                      <div className="text-xs text-slate-400 mt-0.5">
                        {t('支持 Tab 自动补全、↑↓ 历史记录与完整快捷键', 'With Tab autocomplete, ↑/↓ command history & OS shortcuts')}
                      </div>
                    </div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-indigo-300 shrink-0 group-hover:translate-x-1 transition-transform" />
                </button>

                <button
                  onClick={() => finishAndGo('campus', { course: 'csci60' })}
                  className="group p-3.5 rounded-2xl border border-emerald-500/40 bg-emerald-950/25 hover:border-emerald-400 text-left flex items-center justify-between gap-4 transition"
                >
                  <div className="flex items-center gap-3">
                    <GraduationCap className="w-5 h-5 text-emerald-400 shrink-0" />
                    <div>
                      <div className="text-sm font-bold text-white">
                        {t('系统修课 / 看安装清单 → 进入 CSCI 60 第一课', 'University Track & Setup Checklist → Start CSCI 60 Unit 1')}
                      </div>
                      <div className="text-xs text-slate-400 mt-0.5">
                        {t('查看对应系统安装指南、原版课件、Lab、作业与模拟考', 'OS-tailored setup checklist, slides, labs, HW & graded exams')}
                      </div>
                    </div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-emerald-300 shrink-0 group-hover:translate-x-1 transition-transform" />
                </button>

                <button
                  onClick={() => finishAndGo('archive')}
                  className="group p-3.5 rounded-2xl border border-amber-500/40 bg-amber-950/20 hover:border-amber-400 text-left flex items-center justify-between gap-4 transition"
                >
                  <div className="flex items-center gap-3">
                    <FolderArchive className="w-5 h-5 text-amber-400 shrink-0" />
                    <div>
                      <div className="text-sm font-bold text-white">
                        {IS_PUBLIC_BUILD
                          ? t(
                              `直接看 Mike 原创代码与手绘图 → 打开 ${MIKE_PUBLIC_DATA.stats.totalFiles} 份精选档案馆`,
                              `Browse Mike’s Code & Hand-Drawn Diagrams → Open ${MIKE_PUBLIC_DATA.stats.totalFiles}-File Showcase`
                            )
                          : t(
                              '直接查原课件与 Qt 项目 → 打开 1,032 份原始档案库',
                              'Browse Original Slides & Qt Projects → Open 1,032-File Archive'
                            )}
                      </div>
                      <div className="text-xs text-slate-400 mt-0.5">
                        {t('含 csci60/61/62 原文件、setup.pdf 与 ClickGame / SocialNetworkWindow', 'All CSCI 60/61/62 files, setup.pdf, ClickGame & SocialNetworkWindow')}
                      </div>
                    </div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-amber-300 shrink-0 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>
          )}

          {/* Footer Navigation */}
          <div className="pt-4 border-t border-slate-800 flex items-center justify-between gap-3">
            <button
              onClick={() => setStep((s) => Math.max(0, s - 1))}
              disabled={step === 0}
              className="flex items-center gap-1 px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 disabled:opacity-35 text-xs font-semibold text-slate-200 transition"
            >
              <ChevronLeft className="w-4 h-4" /> {t('上一步', 'Back')}
            </button>

            {step < TOTAL_STEPS - 1 ? (
              <button
                onClick={() => setStep((s) => s + 1)}
                className="flex items-center gap-1.5 px-5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-xs font-semibold text-white transition"
              >
                {t('下一步', 'Next')} <ChevronRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                onClick={onClose}
                className="px-5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-slate-200 transition"
              >
                {t('留在首页逛逛', 'Explore Home')}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
