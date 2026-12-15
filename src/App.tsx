import React, { useEffect, useState } from 'react';
import {
  Award,
  Code2,
  Compass,
  FolderArchive,
  Gamepad2,
  GraduationCap,
  Home,
  Languages,
  Moon,
  Sun,
  Terminal,
} from 'lucide-react';
import type { AppView, CourseId } from './types';
import { useProgress } from './store/progress';
import { useTheme } from './store/theme';
import { useLang } from './store/language';
import { usePlatform } from './store/platform';
import { INTERACTIVE_LABS } from './data/interactiveLabsMeta';
import { HomeHub } from './components/HomeHub';
import { CampusMode } from './components/CampusMode';
import { InteractiveLabHub } from './components/InteractiveLabHub';
import { LeetCodeBank } from './components/LeetCodeBank';
import { ArchiveExplorer } from './components/ArchiveExplorer';
import { ONBOARDING_SEEN_KEY, OnboardingGuide } from './components/OnboardingGuide';

function isEditableElement(el: EventTarget | null): boolean {
  if (!(el instanceof HTMLElement)) return false;
  const tag = el.tagName.toLowerCase();
  return tag === 'input' || tag === 'textarea' || tag === 'select' || el.isContentEditable;
}

export function App() {
  const [view, setView] = useState<AppView>('home');
  const [campusCourse, setCampusCourse] = useState<CourseId>('csci60');
  const [campusUnitId, setCampusUnitId] = useState<string | undefined>(undefined);
  const [leetcodeCourse, setLeetcodeCourse] = useState<CourseId | 'all'>('all');
  const [leetcodeUnitId, setLeetcodeUnitId] = useState<string | undefined>(undefined);
  const [activeLabId, setActiveLabId] = useState<string | null>(null);
  const [navNonce, setNavNonce] = useState<number>(0);
  const [showOnboarding, setShowOnboarding] = useState<boolean>(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      // Skip initial modal when opening via a resume/demo link (e.g. ?lang=en or ?demo=1)
      if (params.get('lang') === 'en' || params.get('demo') === '1') return false;
      return localStorage.getItem(ONBOARDING_SEEN_KEY) !== '1';
    } catch {
      return true;
    }
  });

  const { computeGpa, progress } = useProgress();
  const { theme, toggleTheme } = useTheme();
  const { lang, toggleLang, t } = useLang();
  const { os, toggleOs, isMac } = usePlatform();
  const { gpa, letter, examsTaken } = computeGpa();
  const labsCleared = Object.keys(progress.completedGameLabs).length;

  const closeOnboarding = () => {
    setShowOnboarding(false);
    try {
      localStorage.setItem(ONBOARDING_SEEN_KEY, '1');
    } catch {
      // ignore
    }
  };

  const navigate = (nextView: AppView, opts?: { course?: CourseId; unitId?: string; labId?: string }) => {
    if (opts?.course) setCampusCourse(opts.course);
    setCampusUnitId(opts?.unitId);
    if (nextView === 'leetcode') {
      setLeetcodeCourse(opts?.course ?? 'all');
      setLeetcodeUnitId(opts?.unitId);
    }
    setActiveLabId(opts?.labId ?? null);
    setNavNonce((n) => n + 1);
    setView(nextView);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Global macOS & Windows keyboard shortcuts (never blocks native Copy/Paste/SelectAll/Undo!)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const mod = isMac ? e.metaKey : e.ctrlKey;

      // Cmd+/ (Mac) or Ctrl+/ (Windows): toggle Quick Guide & Shortcuts
      if (mod && e.key === '/') {
        e.preventDefault();
        setShowOnboarding((v) => !v);
        return;
      }

      if (isEditableElement(e.target)) return;

      // Alt + 1/2/3/4/5: quick view navigation on both Windows & macOS
      if (e.altKey && !e.ctrlKey && !e.metaKey && !e.shiftKey) {
        if (e.code === 'Digit1') { e.preventDefault(); closeOnboarding(); navigate('home'); }
        else if (e.code === 'Digit2') { e.preventDefault(); closeOnboarding(); navigate('campus'); }
        else if (e.code === 'Digit3') { e.preventDefault(); closeOnboarding(); navigate('lab'); }
        else if (e.code === 'Digit4') { e.preventDefault(); closeOnboarding(); navigate('leetcode'); }
        else if (e.code === 'Digit5') { e.preventDefault(); closeOnboarding(); navigate('archive'); }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isMac]);

  return (
    <div className="min-h-screen flex flex-col text-slate-100">
      {/* Persistent Top Navbar */}
      <header className="sticky top-0 z-40 backdrop-blur-md bg-slate-950/85 border-b border-slate-800/80">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-2">
          {/* Brand */}
          <button
            onClick={() => navigate('home')}
            className="flex items-center gap-2.5 text-left group shrink-0"
          >
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-600 to-emerald-500 flex items-center justify-center shadow-lg shadow-indigo-950/50">
              <Terminal className="w-5 h-5 text-white" />
            </div>
            <div>
              <div className="text-sm font-extrabold tracking-tight text-white group-hover:text-indigo-200 transition">
                CS Quest
              </div>
              <div className="text-[10px] font-mono text-slate-400">
                CSCI 60 · 61 · 62
              </div>
            </div>
          </button>

          {/* Primary Navigation */}
          <nav className="flex items-center gap-1 sm:gap-1.5">
            {(
              [
                { id: 'home', label: t('首页', 'Home'), icon: Home, shortcut: 'Alt+1' },
                { id: 'campus', label: t('大学修课模式', 'Campus Mode'), icon: GraduationCap, shortcut: 'Alt+2' },
                { id: 'lab', label: t('互动解谜实验室', 'Interactive Labs'), icon: Gamepad2, shortcut: 'Alt+3' },
                { id: 'leetcode', label: t('刷题题库', 'LeetCode'), icon: Code2, shortcut: 'Alt+4' },
                { id: 'archive', label: t('原始档案库', 'Archive'), icon: FolderArchive, shortcut: 'Alt+5' },
              ] as const
            ).map((item) => {
              const Icon = item.icon;
              const active = view === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => navigate(item.id)}
                  title={`${item.label} (${item.shortcut})`}
                  className={`flex items-center gap-1.5 px-2.5 sm:px-3 py-2 rounded-xl text-xs sm:text-sm font-semibold transition ${
                    active
                      ? 'bg-indigo-600 text-white shadow-md shadow-indigo-950/50'
                      : 'text-slate-300 hover:bg-slate-800/80 hover:text-white'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span className="hidden lg:inline">{item.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Right Utility Controls: OS + Language + Theme + Onboarding Guide + Status */}
          <div className="flex items-center gap-1.5 shrink-0">
            <button
              onClick={toggleOs}
              className="flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-xs font-mono font-semibold text-indigo-300 transition"
              title={
                os === 'mac'
                  ? t('当前设备：macOS（点击切换 Windows）', 'Current OS: macOS (Click for Windows)')
                  : t('当前设备：Windows（点击切换 macOS）', 'Current OS: Windows (Click for macOS)')
              }
            >
              <span>{os === 'mac' ? '🍎 Mac' : '🪟 Win'}</span>
            </button>

            <button
              onClick={toggleLang}
              className="flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-xs font-mono font-bold text-emerald-300 transition"
              title={lang === 'zh' ? 'Switch to Original Course English Mode' : '切换到中文界面'}
            >
              <Languages className="w-3.5 h-3.5" />
              <span>{lang === 'zh' ? 'EN' : '中文'}</span>
            </button>

            <button
              onClick={toggleTheme}
              className="flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-xs font-semibold text-amber-300 transition"
              title={
                theme === 'light'
                  ? t('切换到深色模式', 'Switch to Dark Mode')
                  : t('切换到护眼浅色主题', 'Switch to Eye-Care Light Mode')
              }
            >
              {theme === 'light' ? (
                <>
                  <Moon className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">{t('深色', 'Dark')}</span>
                </>
              ) : (
                <>
                  <Sun className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">{t('浅色', 'Light')}</span>
                </>
              )}
            </button>

            <button
              onClick={() => setShowOnboarding(true)}
              className="flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-xs font-semibold text-indigo-300 transition"
              title={t(`新手引导与快捷键 (${isMac ? '⌘' : 'Ctrl'}+/)`, `Quick Guide & Shortcuts (${isMac ? '⌘' : 'Ctrl'}+/)`)}
            >
              <Compass className="w-3.5 h-3.5" />
              <span className="hidden md:inline">{t('引导', 'Guide')}</span>
            </button>

            <div className="hidden 2xl:flex items-center gap-1.5 text-xs font-mono">
              <div className="px-2.5 py-1.5 rounded-xl bg-slate-900 border border-slate-800 flex items-center gap-1 text-amber-300">
                <Award className="w-3.5 h-3.5" />
                <span>{examsTaken > 0 ? `${gpa.toFixed(1)}` : '--'}</span>
              </div>
              <div className="px-2.5 py-1.5 rounded-xl bg-slate-900 border border-slate-800 text-emerald-300">
                {labsCleared}/{INTERACTIVE_LABS.length}
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1">
        {view === 'home' && (
          <HomeHub onNavigate={navigate} onOpenGuide={() => setShowOnboarding(true)} />
        )}
        {view === 'campus' && (
          <CampusMode
            key={`${campusCourse}-${campusUnitId ?? 'default'}`}
            initialCourse={campusCourse}
            initialUnitId={campusUnitId}
            onLaunchLab={(labId) => navigate('lab', { labId })}
            onOpenLeetCode={(course, unitId) => navigate('leetcode', { course, unitId })}
          />
        )}
        {view === 'lab' && (
          <InteractiveLabHub
            key={`${activeLabId ?? 'hub'}-${navNonce}`}
            initialLabId={activeLabId}
            onJumpToCampus={(course, unitId) => navigate('campus', { course, unitId })}
          />
        )}
        {view === 'leetcode' && (
          <LeetCodeBank
            key={`${leetcodeCourse}-${leetcodeUnitId ?? 'all'}-${navNonce}`}
            initialCourse={leetcodeCourse}
            initialUnitId={leetcodeUnitId}
            onJumpToUnit={(course, unitId) => navigate('campus', { course, unitId })}
          />
        )}
        {view === 'archive' && <ArchiveExplorer />}
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-900 py-5 text-center text-xs text-slate-500">
        {t(
          `CS Quest · ${os === 'mac' ? '🍎 macOS 模式' : '🪟 Windows 模式'} · 原课程目录 100% 只读保留 · 快捷键：Alt+1~5 切页面 / ${isMac ? '⌘' : 'Ctrl'}+/ 开引导`,
          `CS Quest · ${os === 'mac' ? '🍎 macOS Mode' : '🪟 Windows Mode'} · Original folders 100% read-only · Shortcuts: Alt+1~5 views / ${isMac ? '⌘' : 'Ctrl'}+/ guide`
        )}
      </footer>

      {/* Interactive Onboarding Guide */}
      <OnboardingGuide
        open={showOnboarding}
        onClose={closeOnboarding}
        onQuickLaunch={(v, opts) => navigate(v, opts)}
      />
    </div>
  );
}

export default App;
