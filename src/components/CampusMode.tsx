import React, { useEffect, useState } from 'react';
import {
  AlertTriangle,
  Award,
  BookOpen,
  CheckCircle2,
  ClipboardCheck,
  Code2,
  ExternalLink,
  Eye,
  FileText,
  FlaskConical,
  FolderOpen,
  Gamepad2,
  GraduationCap,
  Lightbulb,
  ShieldCheck,
  Sparkles,
  Timer,
  Trophy,
  Wrench,
} from 'lucide-react';
import { COURSES_META, getCourseMeta } from '../data/coursesMeta';
import { getUnitsByCourse } from '../data/campusCurriculum';
import { getLabMeta } from '../data/interactiveLabsMeta';
import { CAMPUS_UNIT_EN, COURSE_EN, LAB_EN } from '../data/enTranslations';
import { COURSE_SETUP_GUIDES, getSetupDocRef } from '../data/setupGuides';
import { getOriginalDeck } from '../data/originalSlides';
import { getLiveCodeWalkthrough } from '../data/liveCodeWalkthroughs';
import { getLeetCodeByUnit } from '../data/leetcodeBank';
import { getMikeShowcase } from '../data/mikeTeachingShowcase';
import { useProgress } from '../store/progress';
import { useLang } from '../store/language';
import { usePlatform } from '../store/platform';
import type { CampusUnit, CourseId, MaterialRef } from '../types';
import { MaterialViewer } from './MaterialViewer';
import { OriginalSlideDeck } from './OriginalSlideDeck';
import { LiveCodeWalkthrough } from './LiveCodeWalkthrough';
import { MikeSourceDock } from './MikeSourceDock';
import { IS_PUBLIC_BUILD, isPublicBundled } from '../utils/publicBundle';

type UnitTab = 'lecture' | 'practice' | 'lab' | 'homework' | 'exam';

interface CampusModeProps {
  initialCourse?: CourseId;
  initialUnitId?: string;
  onLaunchLab: (labId: string) => void;
  onOpenLeetCode?: (course: CourseId, unitId: string) => void;
}

export const CampusMode: React.FC<CampusModeProps> = ({
  initialCourse = 'csci60',
  initialUnitId,
  onLaunchLab,
  onOpenLeetCode,
}) => {
  const [course, setCourse] = useState<CourseId>(initialCourse);
  const units = getUnitsByCourse(course);
  const [selectedUnitId, setSelectedUnitId] = useState<string>(
    initialUnitId && units.some((u) => u.id === initialUnitId) ? initialUnitId : units[0]?.id ?? ''
  );
  const [activeTab, setActiveTab] = useState<UnitTab>('lecture');
  const [lectureSource, setLectureSource] = useState<'original' | 'livecode' | 'local'>('original');
  const [activeMaterial, setActiveMaterial] = useState<MaterialRef | null>(null);
  const [modalMaterial, setModalMaterial] = useState<MaterialRef | null>(null);

  const [practiceAnswers, setPracticeAnswers] = useState<Record<string, number>>({});
  const [labChecks, setLabChecks] = useState<Record<string, boolean>>({});
  const [labVerifyAns, setLabVerifyAns] = useState<Record<string, number>>({});
  const [hwChoice, setHwChoice] = useState<number | null>(null);
  const [showHwSolution, setShowHwSolution] = useState(false);

  const [examStarted, setExamStarted] = useState(false);
  const [examSubmitted, setExamSubmitted] = useState(false);
  const [examAnswers, setExamAnswers] = useState<Record<string, number>>({});
  const [lastAttemptScore, setLastAttemptScore] = useState<number | null>(null);
  const [secondsLeft, setSecondsLeft] = useState(600);
  const [showSetupDrawer, setShowSetupDrawer] = useState(false);
  const [installedTools, setInstalledTools] = useState<Record<string, boolean>>(() => {
    try {
      return JSON.parse(localStorage.getItem('cs_quest_setup_v1') || '{}');
    } catch {
      return {};
    }
  });

  const { lang, t } = useLang();
  const { os, isMac } = usePlatform();
  const isEn = lang === 'en';
  const courseSetupItems = COURSE_SETUP_GUIDES[course] ?? [];

  const toggleInstalled = (id: string) => {
    setInstalledTools((prev) => {
      const next = { ...prev, [id]: !prev[id] };
      try {
        localStorage.setItem('cs_quest_setup_v1', JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
  };

  const {
    progress,
    markLectureDone,
    markPracticeDone,
    markLabDone,
    markHomeworkDone,
    recordExamScore,
    computeGpa,
  } = useProgress();

  const unit: CampusUnit = units.find((u) => u.id === selectedUnitId) ?? units[0];
  const enUnit = unit ? CAMPUS_UNIT_EN[unit.id] : undefined;
  const originalDeck = unit ? getOriginalDeck(unit.id) : undefined;
  const liveWalkthrough = unit ? getLiveCodeWalkthrough(unit.id) : undefined;
  const unitLeetCode = unit ? getLeetCodeByUnit(unit.id) : [];
  const mikeShowcase = unit ? getMikeShowcase(unit.id) : [];
  const courseMeta = getCourseMeta(course);
  const linkedLab = unit?.linkedLabId ? getLabMeta(unit.linkedLabId) : undefined;
  const { gpa, letter, examsTaken } = computeGpa();

  useEffect(() => {
    const uList = getUnitsByCourse(course);
    if (!uList.some((u) => u.id === selectedUnitId)) {
      setSelectedUnitId(uList[0]?.id ?? '');
    }
  }, [course, selectedUnitId]);

  useEffect(() => {
    if (!unit) return;
    setLectureSource('original');
    setActiveMaterial(unit.lectureMaterials[0] ?? null);
    setPracticeAnswers({});
    setLabChecks({});
    setLabVerifyAns({});
    setHwChoice(null);
    setShowHwSolution(false);
    setExamStarted(false);
    setExamSubmitted(false);
    setExamAnswers({});
    setLastAttemptScore(null);
    setSecondsLeft(unit.exam.durationMinutes * 60);
  }, [unit?.id]);

  // Steady 1s countdown interval (no recreate/drift on every second)
  useEffect(() => {
    if (!examStarted || examSubmitted) return;
    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => Math.max(0, prev - 1));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [examStarted, examSubmitted]);

  // Auto-submit cleanly when timer hits 0
  useEffect(() => {
    if (examStarted && !examSubmitted && secondsLeft === 0) {
      handleSubmitExam();
    }
  }, [examStarted, examSubmitted, secondsLeft]);

  // Close material modal on Escape
  useEffect(() => {
    if (!modalMaterial) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setModalMaterial(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [modalMaterial]);

  if (!unit) return null;

  const formatTime = (s: number) => {
    const m = Math.floor(s / 60);
    const sec = s % 60;
    return `${String(m).padStart(2, '0')}:${String(sec).padStart(2, '0')}`;
  };

  const handlePracticeSelect = (qId: string, optIdx: number) => {
    const next = { ...practiceAnswers, [qId]: optIdx };
    setPracticeAnswers(next);
    if (Object.keys(next).length === unit.practiceQuestions.length) {
      markPracticeDone(unit.id);
    }
  };

  const handleSubmitExam = () => {
    let score = 0;
    for (const q of unit.exam.questions) {
      if (examAnswers[q.id] === q.correctIndex) score++;
    }
    setLastAttemptScore(score);
    recordExamScore(unit.id, score, unit.exam.questions.length);
    setExamSubmitted(true);
  };

  const examRecord = progress.examScores[unit.id];
  const unitTitle = isEn && enUnit ? enUnit.title : unit.title;
  const unitSummary = isEn && enUnit ? enUnit.summary : unit.summary;
  const takeaways = isEn && enUnit ? enUnit.keyTakeaways : unit.keyTakeaways;
  const mikeNotes = isEn && enUnit ? enUnit.mikeNotes : unit.mikeNotes;
  const linkedLabTitle =
    linkedLab && isEn && LAB_EN[linkedLab.id] ? LAB_EN[linkedLab.id].title : linkedLab?.title;

  return (
    <div className="max-w-[1440px] mx-auto px-4 sm:px-6 py-6 space-y-5">
      {/* Top University Course Switcher & GPA Strip */}
      <div className="rounded-2xl border border-slate-800 bg-slate-900/85 p-4 flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center gap-2 mr-2">
            <GraduationCap className="w-5 h-5 text-indigo-400" />
            <span className="text-sm font-bold text-white">{t('大学实境修课', 'Campus Mode')}</span>
          </div>
          {COURSES_META.map((c) => {
            const active = c.id === course;
            return (
              <button
                key={c.id}
                onClick={() => {
                  setCourse(c.id);
                  setActiveTab('lecture');
                }}
                className={`px-3.5 py-2 rounded-xl text-xs font-semibold border transition flex items-center gap-2 ${
                  active
                    ? 'bg-indigo-600 border-indigo-400 text-white shadow-md shadow-indigo-900/40'
                    : 'bg-slate-950/70 border-slate-800 text-slate-300 hover:border-slate-600'
                }`}
              >
                <span className="font-mono">{c.code}</span>
                <span className="hidden sm:inline opacity-90">
                  {isEn ? COURSE_EN[c.id].title : c.title}
                </span>
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-2.5 flex-wrap">
          <button
            onClick={() => setShowSetupDrawer((v) => !v)}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold border flex items-center gap-1.5 transition ${
              showSetupDrawer
                ? 'bg-amber-600 border-amber-400 text-white'
                : 'bg-amber-950/20 border-amber-500/40 text-amber-300 hover:border-amber-400'
            }`}
          >
            <Wrench className="w-3.5 h-3.5" />
            {isMac
              ? t(`🍎 Mac 课前安装清单 (${courseMeta.code})`, `🍎 macOS Setup Guide (${courseMeta.code})`)
              : t(`🪟 Windows 课前安装清单 (${courseMeta.code})`, `🪟 Windows Setup Guide (${courseMeta.code})`)}
          </button>

          <div className="px-3.5 py-1.5 rounded-xl bg-slate-950/80 border border-slate-800 flex items-center gap-2 text-xs">
            <Award className="w-4 h-4 text-amber-400" />
            <span className="text-slate-400">{t('模拟 GPA：', 'Simulated GPA:')}</span>
            <span className="font-bold text-amber-300">
              {examsTaken > 0 ? `${gpa.toFixed(1)} (${letter})` : t('未参加考试', 'Not taken')}
            </span>
          </div>
        </div>
      </div>

      {/* OS-Specific Course Environment Setup Checklist */}
      {showSetupDrawer && (
        <div className="rounded-2xl border border-amber-500/40 bg-amber-950/15 p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <div className="text-xs font-mono text-amber-300 font-bold">
                {isMac ? '🍎 macOS ENVIRONMENT SETUP' : '🪟 WINDOWS (PC) ENVIRONMENT SETUP'}
              </div>
              <h3 className="text-base font-bold text-white mt-0.5">
                {t(
                  `${courseMeta.code} 教授要求安装的软件与环境准备（已根据你的 ${isMac ? 'Mac' : 'Windows'} 自动切换）`,
                  `Required Software for ${courseMeta.code} (Tailored for ${isMac ? 'macOS' : 'Windows'})`
                )}
              </h3>
            </div>
            <span className="text-xs text-slate-400">
              {t('可勾选已安装项，并直接点开教授原版安装指南 PDF', 'Check off installed tools or open the official setup PDFs')}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            {courseSetupItems.map((item) => {
              const checked = Boolean(installedTools[item.id]);
              const docRef = getSetupDocRef(item, os);
              return (
                <div
                  key={item.id}
                  className="rounded-xl border border-slate-800 bg-slate-900/90 p-4 space-y-2.5"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-indigo-500/20 text-indigo-300 font-bold">
                        {isEn ? item.whenEn : item.whenZh}
                      </span>
                      <h4 className="text-sm font-bold text-white mt-1">
                        {isEn ? item.nameEn : item.nameZh}
                      </h4>
                    </div>
                    <button
                      onClick={() => toggleInstalled(item.id)}
                      className={`shrink-0 px-2.5 py-1 rounded-lg text-xs font-semibold border transition ${
                        checked
                          ? 'bg-emerald-500/20 border-emerald-400 text-emerald-200'
                          : 'bg-slate-800 border-slate-700 text-slate-300 hover:bg-slate-700'
                      }`}
                    >
                      {checked ? t('✓ 已装好', '✓ Ready') : t('标记已装', 'Mark Ready')}
                    </button>
                  </div>

                  <p className="text-xs text-slate-300 leading-relaxed">
                    {isMac
                      ? isEn
                        ? item.macStepsEn
                        : item.macStepsZh
                      : isEn
                      ? item.winStepsEn
                      : item.winStepsZh}
                  </p>

                  <pre className="p-2.5 rounded-lg bg-slate-950 border border-slate-800 text-[11px] font-mono text-emerald-300 overflow-x-auto">
                    <code>{isMac ? item.verifyCmdMac : item.verifyCmdWin}</code>
                  </pre>

                  {docRef && !IS_PUBLIC_BUILD && (
                    <button
                      onClick={() => setModalMaterial(docRef)}
                      className="flex items-center gap-1.5 text-xs font-semibold text-indigo-300 hover:underline"
                    >
                      <FileText className="w-3.5 h-3.5" />
                      {t('查看教授原版安装指南：', 'Official Setup PDF: ')}
                      {docRef.title}
                    </button>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Main Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* Left Syllabus Sidebar */}
        <aside className="lg:col-span-3 space-y-3">
          <div className="rounded-2xl border border-slate-800 bg-slate-900/75 p-4">
            <div className="text-xs font-mono text-indigo-300">
              {isEn ? COURSE_EN[courseMeta.id].professor : courseMeta.professor}
            </div>
            <h2 className="text-base font-bold text-white mt-0.5">
              {courseMeta.code} {t('教学大纲', 'Syllabus')}
            </h2>
            <p className="text-xs text-slate-400 mt-1">
              {isEn ? COURSE_EN[courseMeta.id].tagline : courseMeta.tagline}
            </p>

            <div className="mt-4 space-y-2">
              {units.map((u) => {
                const isSelected = u.id === unit.id;
                const uEn = CAMPUS_UNIT_EN[u.id];
                const doneFlags = [
                  progress.completedLectures.includes(u.id),
                  progress.completedPractices.includes(u.id),
                  progress.completedLabs.includes(u.id),
                  progress.completedHomeworks.includes(u.id),
                  Boolean(progress.examScores[u.id]),
                ];
                const doneCount = doneFlags.filter(Boolean).length;
                return (
                  <button
                    key={u.id}
                    onClick={() => {
                      setSelectedUnitId(u.id);
                      setActiveTab('lecture');
                    }}
                    className={`w-full text-left p-3 rounded-xl border transition ${
                      isSelected
                        ? 'bg-indigo-600/20 border-indigo-400/70'
                        : 'bg-slate-950/50 border-slate-800/80 hover:border-slate-700'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11px] font-mono text-indigo-300">{u.weekLabel}</span>
                      <span className="text-[11px] font-mono text-slate-400">{doneCount}/5</span>
                    </div>
                    <div className="text-sm font-semibold text-slate-100 mt-1 leading-snug">
                      {isEn && uEn ? uEn.title : u.title}
                    </div>
                    <div className="flex gap-1 mt-2">
                      {doneFlags.map((done, i) => (
                        <span
                          key={i}
                          className={`h-1.5 flex-1 rounded-full ${
                            done ? 'bg-emerald-400' : 'bg-slate-800'
                          }`}
                        />
                      ))}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </aside>

        {/* Right Main Unit Workspace */}
        <section className="lg:col-span-9 space-y-4">
          {/* Unit Header */}
          <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-5 flex flex-wrap items-start justify-between gap-4">
            <div className="space-y-1 max-w-2xl">
              <div className="flex items-center gap-2 text-xs font-mono text-indigo-300">
                <span>{courseMeta.code}</span>
                <span>·</span>
                <span>{unit.weekLabel}</span>
                {!isEn && (
                  <>
                    <span>·</span>
                    <span className="text-slate-400">{unit.englishTitle}</span>
                  </>
                )}
              </div>
              <h1 className="text-xl md:text-2xl font-bold text-white">{unitTitle}</h1>
              <p className="text-sm text-slate-300 leading-relaxed">{unitSummary}</p>
            </div>

            {linkedLab && (
              <button
                onClick={() => onLaunchLab(linkedLab.id)}
                className="shrink-0 flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold shadow-lg shadow-emerald-950/50 transition animate-pulse-glow"
              >
                <Gamepad2 className="w-4 h-4" />
                {t(`启动互动解谜关：${linkedLabTitle}`, `Launch Lab: ${linkedLabTitle}`)}
              </button>
            )}
          </div>

          {/* 5 University Stage Tabs */}
          <div className="flex flex-wrap gap-2">
            {(
              [
                { id: 'lecture', label: t('1. 听课 (PPT/视频)', '1. Lectures (Slides/Video)'), icon: BookOpen, done: progress.completedLectures.includes(unit.id) },
                { id: 'practice', label: t('2. 课堂练习', '2. Class Practice'), icon: Lightbulb, done: progress.completedPractices.includes(unit.id) },
                { id: 'lab', label: t('3. Lab / MiniLab', '3. Lab / MiniLab'), icon: FlaskConical, done: progress.completedLabs.includes(unit.id) },
                { id: 'homework', label: t('4. 写作业 (HW)', '4. Homework'), icon: Code2, done: progress.completedHomeworks.includes(unit.id) },
                { id: 'exam', label: t('5. Quiz / 考试', '5. Quiz & Exam'), icon: ClipboardCheck, done: Boolean(examRecord) },
              ] as const
            ).map((tab) => {
              const Icon = tab.icon;
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold border transition ${
                    active
                      ? 'bg-indigo-600 border-indigo-400 text-white'
                      : 'bg-slate-900/80 border-slate-800 text-slate-300 hover:border-slate-600'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {tab.label}
                  {tab.done && <CheckCircle2 className="w-4 h-4 text-emerald-300" />}
                </button>
              );
            })}
          </div>

          {/* TAB 1: LECTURE */}
          {activeTab === 'lecture' && (
            <div className="space-y-4">
              <div className="rounded-2xl border border-slate-800 bg-slate-900/75 p-4 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  {/* Guided Human-Centered Lecture Flow: 1A Concepts & Pseudocode -> 1B Live Coding -> Local Ref */}
                  <div className="flex flex-wrap items-center gap-2">
                    {originalDeck && (
                      <button
                        onClick={() => setLectureSource('original')}
                        className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold border transition ${
                          lectureSource === 'original'
                            ? 'bg-indigo-600 border-indigo-400 text-white shadow-sm'
                            : 'bg-slate-950/70 border-slate-800 text-slate-300 hover:border-slate-600'
                        }`}
                      >
                        <ShieldCheck className="w-3.5 h-3.5" />
                        {t('1A. 概念科普 & 伪代码讲义', '1A. Concepts & Pseudocode Slides')}
                      </button>
                    )}
                    {liveWalkthrough && (
                      <button
                        onClick={() => setLectureSource('livecode')}
                        className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold border transition ${
                          lectureSource === 'livecode'
                            ? 'bg-emerald-600 border-emerald-400 text-white shadow-sm'
                            : 'bg-slate-950/70 border-slate-800 text-slate-300 hover:border-emerald-500/60'
                        }`}
                      >
                        <Code2 className="w-3.5 h-3.5" />
                        {t('1B. 教授带你从零一行行写代码', '1B. Step-by-Step Live Coding')}
                      </button>
                    )}
                    {!IS_PUBLIC_BUILD && (
                      <button
                        onClick={() => setLectureSource('local')}
                        className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold border transition ${
                          lectureSource === 'local' || (!originalDeck && !liveWalkthrough)
                            ? 'bg-indigo-600 border-indigo-400 text-white shadow-sm'
                            : 'bg-slate-950/70 border-slate-800 text-slate-300 hover:border-slate-600'
                        }`}
                      >
                        <FolderOpen className="w-3.5 h-3.5" />
                        {t('本地原始课件对照（只读）', 'Local Course Files (Read-Only)')}
                      </button>
                    )}
                  </div>

                  <button
                    onClick={() => markLectureDone(unit.id)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition ${
                      progress.completedLectures.includes(unit.id)
                        ? 'bg-emerald-500/20 border-emerald-400/50 text-emerald-200'
                        : 'bg-indigo-600 hover:bg-indigo-500 border-indigo-400 text-white'
                    }`}
                  >
                    {progress.completedLectures.includes(unit.id)
                      ? t('✓ 本节听课已完成', '✓ Lecture Completed')
                      : t('标记本节已听完', 'Mark Lecture Complete')}
                  </button>
                </div>

                {lectureSource === 'original' && originalDeck ? (
                  <p className="text-xs text-slate-400 leading-relaxed">
                    {t(
                      '推荐学习顺序：先用 1A 的生活类比与伪代码听懂背后的思维逻辑（支持键盘 ← / → 翻页），再点「1B. 教授带你从零一行行写代码」亲眼看代码如何从空白一点点写满，最后再做课堂小练和作业！',
                      'Recommended flow: First build intuition & pseudocode logic in 1A (use ← / → keys), then switch to 1B to watch the code grow line-by-line from a blank file, then test yourself in Class Practice & Homework!'
                    )}
                  </p>
                ) : lectureSource === 'livecode' && liveWalkthrough ? (
                  <p className="text-xs text-slate-400 leading-relaxed">
                    {t(
                      '模仿课堂投影仪“边敲边讲”体验：绿色高亮条标出这一步刚写下的新代码，右侧逐词拆解每个符号与关键字的含义（支持手动一步步敲，或点「自动逐步演示」像看课一样播放）。',
                      'Live classroom coding experience: green highlights mark newly typed lines at each step while the right panel breaks down every symbol & pitfall. Step manually or press Auto-Play!'
                    )}
                  </p>
                ) : (
                  <div className="space-y-2">
                    <div className="text-xs text-slate-400">
                      {t(
                        '本地原始文件只读对照（仅本地开发模式可见，不随公开网站打包）：',
                        'Local read-only reference files (available in local dev mode only; excluded from public static builds):'
                      )}
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {unit.lectureMaterials.map((mat) => {
                        const active = activeMaterial?.path === mat.path;
                        return (
                          <button
                            key={mat.path}
                            onClick={() => setActiveMaterial(mat)}
                            className={`flex items-center gap-2 px-3 py-2 rounded-xl text-xs border transition ${
                              active
                                ? 'bg-indigo-500/25 border-indigo-400 text-white font-semibold'
                                : 'bg-slate-950/60 border-slate-800 text-slate-300 hover:border-slate-600'
                            }`}
                          >
                            <FileText className="w-3.5 h-3.5 text-indigo-400" />
                            <span>{mat.title}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>

              {lectureSource === 'original' && originalDeck ? (
                <OriginalSlideDeck
                  key={originalDeck.unitId}
                  deck={originalDeck}
                  onStartLiveCoding={liveWalkthrough ? () => setLectureSource('livecode') : undefined}
                />
              ) : lectureSource === 'livecode' && liveWalkthrough ? (
                <LiveCodeWalkthrough
                  key={liveWalkthrough.unitId}
                  walkthrough={liveWalkthrough}
                  onGoToPractice={() => {
                    markLectureDone(unit.id);
                    setActiveTab('practice');
                  }}
                />
              ) : (
                activeMaterial && (
                  <MaterialViewer
                    materialPath={activeMaterial.path}
                    title={activeMaterial.title}
                    compact
                  />
                )
              )}

              {/* Embedded Mike Original Annotated Files, Hand-Drawn Diagrams & GitHub Labs */}
              {lectureSource !== 'local' && mikeShowcase.length > 0 && (
                <MikeSourceDock unitId={unit.id} items={mikeShowcase} />
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="rounded-2xl border border-slate-800 bg-slate-900/75 p-5 space-y-3">
                  <h3 className="text-sm font-bold text-indigo-300 flex items-center gap-2">
                    <BookOpen className="w-4 h-4" /> {t('本节核心考点提炼', 'Core Lecture Takeaways')}
                  </h3>
                  <ul className="space-y-2.5 text-sm text-slate-200">
                    {takeaways.map((item, i) => (
                      <li key={i} className="flex items-start gap-2.5 leading-relaxed">
                        <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-indigo-400 shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-2xl border border-amber-500/30 bg-amber-950/15 p-5 space-y-3">
                  <h3 className="text-sm font-bold text-amber-300 flex items-center gap-2">
                    <Sparkles className="w-4 h-4" /> {t('Mike 学长的真实学习笔记', 'Mike’s Real Study Notes')}
                  </h3>
                  <ul className="space-y-2.5 text-sm text-amber-100/90">
                    {mikeNotes.map((n, i) => (
                      <li key={i} className="flex items-start gap-2.5 leading-relaxed">
                        <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-amber-400 shrink-0" />
                        <span>{n}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: CLASS PRACTICE */}
          {activeTab === 'practice' && (
            <div className="space-y-4">
              {(() => {
                const visibleRefs = IS_PUBLIC_BUILD
                  ? unit.practiceCodeRefs.filter((r) => isPublicBundled(r.path))
                  : unit.practiceCodeRefs;
                if (visibleRefs.length === 0) return null;
                return (
                  <div className="rounded-2xl border border-slate-800 bg-slate-900/75 p-4 flex flex-wrap items-center justify-between gap-3">
                    <div className="text-xs text-slate-300">
                      <span className="font-semibold text-white">
                        {t('配套课堂代码参考：', 'Reference Class Code:')}
                      </span>{' '}
                      {t('点击可直接弹窗阅读原文件', 'Click to inspect source code')}
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {visibleRefs.map((ref) => (
                        <button
                          key={ref.path}
                          onClick={() => setModalMaterial(ref)}
                          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-slate-200 border border-slate-700 transition"
                        >
                          <Eye className="w-3.5 h-3.5 text-amber-300" />
                          {ref.title}
                        </button>
                      ))}
                    </div>
                  </div>
                );
              })()}

              {unit.practiceQuestions.map((q, idx) => {
                const enQ = isEn && enUnit ? enUnit.practiceQuestions[idx] : undefined;
                const chosen = practiceAnswers[q.id];
                const answered = chosen !== undefined;
                const isCorrect = chosen === q.correctIndex;
                return (
                  <div
                    key={q.id}
                    className="rounded-2xl border border-slate-800 bg-slate-900/80 p-5 space-y-3"
                  >
                    <div className="text-xs font-mono text-indigo-300">
                      {t(`课堂小练 #${idx + 1}`, `In-Class Drill #${idx + 1}`)}
                    </div>
                    <p className="text-sm md:text-base font-medium text-white leading-relaxed">
                      {enQ ? enQ.prompt : q.prompt}
                    </p>
                    {q.code && (
                      <pre className="p-4 rounded-xl bg-slate-950 border border-slate-800 text-xs font-mono text-indigo-200 overflow-x-auto">
                        <code>{q.code}</code>
                      </pre>
                    )}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
                      {(enQ ? enQ.options : q.options).map((opt, optIdx) => {
                        let cls = 'bg-slate-950/70 border-slate-800 text-slate-200 hover:border-indigo-500/60';
                        if (answered) {
                          if (optIdx === q.correctIndex) {
                            cls = 'bg-emerald-500/20 border-emerald-400 text-emerald-100';
                          } else if (optIdx === chosen) {
                            cls = 'bg-rose-500/20 border-rose-400 text-rose-100';
                          }
                        }
                        return (
                          <button
                            key={optIdx}
                            onClick={() => handlePracticeSelect(q.id, optIdx)}
                            className={`text-left p-3 rounded-xl border text-sm transition ${cls}`}
                          >
                            <span className="font-mono text-xs opacity-60 mr-2">
                              {String.fromCharCode(65 + optIdx)}.
                            </span>
                            {opt}
                          </button>
                        );
                      })}
                    </div>

                    {answered && (
                      <div
                        className={`p-4 rounded-xl border text-sm space-y-1.5 ${
                          isCorrect
                            ? 'bg-emerald-950/30 border-emerald-500/40 text-emerald-100'
                            : 'bg-rose-950/30 border-rose-500/40 text-rose-100'
                        }`}
                      >
                        <div className="font-bold">
                          {isCorrect ? t('✓ 回答正确！', '✓ Correct!') : t('✗ 再看看解析：', '✗ Explanation:')}
                        </div>
                        <p className="text-slate-200 leading-relaxed">
                          {enQ ? enQ.explanation : q.explanation}
                        </p>
                        {(enQ?.mikeTip || q.mikeTip) && (
                          <div className="text-xs text-amber-300 pt-1">
                            💡 {enQ?.mikeTip ?? q.mikeTip}
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}

          {/* TAB 3: LAB / MINILAB */}
          {activeTab === 'lab' && (
            <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-6 space-y-5">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <div className="text-xs font-mono text-emerald-400">HANDS-ON LAB</div>
                  <h2 className="text-xl font-bold text-white mt-0.5">
                    {isEn && enUnit ? enUnit.labTitle : unit.lab.title}
                  </h2>
                  <p className="text-sm text-slate-300 mt-1">
                    {isEn && enUnit ? enUnit.labDescription : unit.lab.description}
                  </p>
                </div>
                <button
                  onClick={() => markLabDone(unit.id)}
                  className={`px-4 py-2 rounded-xl text-xs font-semibold border transition ${
                    progress.completedLabs.includes(unit.id)
                      ? 'bg-emerald-500/20 border-emerald-400/50 text-emerald-200'
                      : 'bg-emerald-600 hover:bg-emerald-500 border-emerald-400 text-white'
                  }`}
                >
                  {progress.completedLabs.includes(unit.id)
                    ? t('✓ Lab 已完成签收', '✓ Lab Completed')
                    : t('完成本次 Lab 打卡', 'Mark Lab Complete')}
                </button>
              </div>

              {(() => {
                const visibleLabRefs = IS_PUBLIC_BUILD
                  ? unit.lab.materialRefs.filter((r) => isPublicBundled(r.path))
                  : unit.lab.materialRefs;
                if (visibleLabRefs.length === 0) return null;
                return (
                  <div className="flex flex-wrap gap-2">
                    {visibleLabRefs.map((ref) => (
                      <button
                        key={ref.path}
                        onClick={() => setModalMaterial(ref)}
                        className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-slate-200 border border-slate-700 transition"
                      >
                        <FileText className="w-3.5 h-3.5 text-emerald-400" />
                        {t('查看实验参考源码：', 'Open Lab File: ')}
                        {ref.title}
                      </button>
                    ))}
                  </div>
                );
              })()}

              <div className="space-y-4">
                {unit.lab.steps.map((step, i) => {
                  const key = `${unit.id}-step-${i}`;
                  const enStep = isEn && enUnit ? enUnit.labSteps[i] : undefined;
                  const checked = Boolean(labChecks[key]);
                  const vAns = labVerifyAns[key];
                  return (
                    <div
                      key={key}
                      className="rounded-xl border border-slate-800 bg-slate-950/65 p-4 space-y-3"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <h3 className="text-sm font-bold text-white">
                            {enStep ? enStep.title : step.title}
                          </h3>
                          <p className="text-sm text-slate-300 mt-1 leading-relaxed">
                            {enStep ? enStep.instruction : step.instruction}
                          </p>
                        </div>
                        <button
                          onClick={() => setLabChecks((prev) => ({ ...prev, [key]: !prev[key] }))}
                          className={`shrink-0 px-3 py-1 rounded-lg text-xs font-semibold border transition ${
                            checked
                              ? 'bg-emerald-500/20 border-emerald-400 text-emerald-200'
                              : 'bg-slate-800 border-slate-700 text-slate-300 hover:bg-slate-700'
                          }`}
                        >
                          {checked ? t('✓ 已完成', '✓ Done') : t('标记完成', 'Check off')}
                        </button>
                      </div>

                      <pre className="p-3 rounded-lg bg-slate-900 border border-slate-800 text-xs font-mono text-emerald-300 overflow-x-auto">
                        <code>{step.commandOrHint}</code>
                      </pre>

                      {step.verifyQuestion && (
                        <div className="pt-2 border-t border-slate-800/80 space-y-2">
                          <div className="text-xs font-semibold text-indigo-300">
                            {t('实验验收自检：', 'Lab Check: ')}
                            {isEn && enStep?.verifyQuestion
                              ? enStep.verifyQuestion.prompt
                              : step.verifyQuestion.prompt}
                          </div>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                            {(isEn && enStep?.verifyQuestion
                              ? enStep.verifyQuestion.options
                              : step.verifyQuestion.options
                            ).map((o, oi) => {
                              let cls = 'bg-slate-900 border-slate-800 text-slate-300 hover:border-indigo-400';
                              if (vAns !== undefined) {
                                if (oi === step.verifyQuestion!.correctIndex) {
                                  cls = 'bg-emerald-500/20 border-emerald-400 text-emerald-100';
                                } else if (oi === vAns) {
                                  cls = 'bg-rose-500/20 border-rose-400 text-rose-100';
                                }
                              }
                              return (
                                <button
                                  key={oi}
                                  onClick={() => setLabVerifyAns((prev) => ({ ...prev, [key]: oi }))}
                                  className={`text-left p-2.5 rounded-lg border text-xs transition ${cls}`}
                                >
                                  {o}
                                </button>
                              );
                            })}
                          </div>
                          {vAns !== undefined && (
                            <p className="text-xs text-slate-300 bg-slate-900/80 p-2.5 rounded-lg">
                              {isEn && enStep?.verifyQuestion
                                ? enStep.verifyQuestion.explanation
                                : step.verifyQuestion.explanation}
                            </p>
                          )}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* TAB 4: HOMEWORK */}
          {activeTab === 'homework' && (
            <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-6 space-y-5">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="space-y-1">
                  <div className="text-xs font-mono text-amber-400">COURSE HOMEWORK</div>
                  <h2 className="text-xl font-bold text-white">
                    {isEn && enUnit ? enUnit.hwTitle : unit.homework.title}
                  </h2>
                  <p className="text-sm text-slate-300 leading-relaxed">
                    {isEn && enUnit ? enUnit.hwScenario : unit.homework.scenario}
                  </p>
                </div>
                {unit.homework.specPath && !IS_PUBLIC_BUILD && (
                  <button
                    onClick={() =>
                      setModalMaterial({
                        title: t('作业原版题面文档', 'Original Homework Spec'),
                        path: unit.homework.specPath!,
                      })
                    }
                    className="shrink-0 flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-slate-100 border border-slate-700 transition"
                  >
                    <FileText className="w-4 h-4 text-amber-400" />
                    {t('查看原版作业题面', 'Open Original HW Spec')}
                  </button>
                )}
              </div>

              <div className="rounded-xl border border-amber-500/35 bg-amber-950/20 p-4 flex items-start gap-3">
                <AlertTriangle className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                <div className="text-sm">
                  <div className="font-bold text-amber-200">
                    {t('Mike 学长真实踩坑预警', 'Mike’s Real Homework Pitfall Warning')}
                  </div>
                  <p className="text-amber-100/85 mt-0.5 leading-relaxed">
                    {isEn && enUnit ? enUnit.hwPitfall : unit.homework.pitfallSummary}
                  </p>
                </div>
              </div>

              <div className="rounded-xl border border-slate-800 bg-slate-950/70 p-4 space-y-3">
                <div className="text-xs font-mono text-indigo-300">
                  {t('核心算法/代码验收题', 'Core Homework Checkpoint')}
                </div>
                <pre className="p-4 rounded-xl bg-slate-900 border border-slate-800 text-xs font-mono text-indigo-100 overflow-x-auto leading-relaxed">
                  <code>{unit.homework.codeSnippet}</code>
                </pre>
                <p className="text-sm font-semibold text-white">
                  {isEn && enUnit ? enUnit.hwPrompt : unit.homework.challengePrompt}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {(isEn && enUnit ? enUnit.hwOptions : unit.homework.options).map((opt, idx) => {
                    let cls = 'bg-slate-900 border-slate-800 text-slate-200 hover:border-indigo-400';
                    if (hwChoice !== null) {
                      if (idx === unit.homework.correctIndex) {
                        cls = 'bg-emerald-500/20 border-emerald-400 text-emerald-100';
                      } else if (idx === hwChoice) {
                        cls = 'bg-rose-500/20 border-rose-400 text-rose-100';
                      }
                    }
                    return (
                      <button
                        key={idx}
                        onClick={() => {
                          setHwChoice(idx);
                          markHomeworkDone(unit.id);
                        }}
                        className={`text-left p-3 rounded-xl border text-sm transition ${cls}`}
                      >
                        <span className="font-mono text-xs opacity-60 mr-2">
                          {String.fromCharCode(65 + idx)}.
                        </span>
                        {opt}
                      </button>
                    );
                  })}
                </div>
                {hwChoice !== null && (
                  <div className="p-3.5 rounded-xl bg-slate-900 border border-slate-700 text-sm text-slate-200">
                    <span className="font-bold text-emerald-300">
                      {hwChoice === unit.homework.correctIndex
                        ? t('✓ 作业核心点通关！', '✓ Checkpoint Cleared!')
                        : t('解析：', 'Explanation:')}
                    </span>{' '}
                    {isEn && enUnit ? enUnit.hwExplanation : unit.homework.explanation}
                  </div>
                )}
              </div>

              {/* Matching LeetCode Practice Strip for this Unit */}
              {unitLeetCode.length > 0 && (
                <div className="rounded-xl border border-emerald-500/35 bg-emerald-950/15 p-4 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2 text-xs sm:text-sm font-bold text-emerald-300">
                      <Trophy className="w-4 h-4" />
                      {t(
                        `本单元配套 LeetCode 精选真题（${unitLeetCode.length} 题 · 学完作业直接刷！）`,
                        `Matching LeetCode Interview Problems (${unitLeetCode.length} Curated for This Unit)`
                      )}
                    </div>
                    {onOpenLeetCode && (
                      <button
                        onClick={() => onOpenLeetCode(course, unit.id)}
                        className="px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-xs font-semibold text-white transition"
                      >
                        {t('去刷题题库看思路 & C++ 题解 →', 'Open Hints & C++ Solutions ->')}
                      </button>
                    )}
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {unitLeetCode.map((lc) => {
                      const solved = progress.solvedLeetCode.includes(lc.number);
                      return (
                        <div
                          key={lc.number}
                          className="p-3 rounded-xl bg-slate-900/90 border border-slate-800 flex items-center justify-between gap-2"
                        >
                          <div className="min-w-0">
                            <div className="flex items-center gap-1.5 text-xs font-bold text-white truncate">
                              {solved && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />}
                              <span className="font-mono text-indigo-300">#{lc.number}</span>
                              <span className="truncate">{isEn ? lc.titleEn : lc.titleZh}</span>
                            </div>
                            <div className="text-[11px] font-mono text-slate-400 mt-0.5">
                              {lc.difficulty} · {lc.tags.slice(0, 2).join(' / ')}
                            </div>
                          </div>
                          <a
                            href={`https://leetcode.com/problems/${lc.slug}/`}
                            target="_blank"
                            rel="noreferrer"
                            className="shrink-0 inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-[11px] font-semibold text-slate-200 border border-slate-700 transition"
                          >
                            LC <ExternalLink className="w-3 h-3" />
                          </a>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {(() => {
                const visibleSol = IS_PUBLIC_BUILD
                  ? unit.homework.solutionPaths.filter((r) => isPublicBundled(r.path))
                  : unit.homework.solutionPaths;
                if (visibleSol.length === 0) return null;
                return (
                  <div className="pt-2 border-t border-slate-800 space-y-3">
                    <button
                      onClick={() => setShowHwSolution((v) => !v)}
                      className="flex items-center gap-2 text-xs font-semibold text-indigo-300 hover:text-indigo-200 transition"
                    >
                      <Eye className="w-4 h-4" />
                      {showHwSolution
                        ? t('收起 Mike 原始提交源码', 'Hide Mike’s Original Submissions')
                        : t('展开对照 Mike 原始提交源码与文档', 'Inspect Mike’s Original Submissions & Code')}
                    </button>
                    {showHwSolution && (
                      <div className="flex flex-wrap gap-2">
                        {visibleSol.map((ref) => (
                          <button
                            key={ref.path}
                            onClick={() => setModalMaterial(ref)}
                            className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-indigo-500/15 hover:bg-indigo-500/25 border border-indigo-400/40 text-xs font-medium text-indigo-100 transition"
                          >
                            <Code2 className="w-4 h-4" />
                            {ref.title}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })()}
            </div>
          )}

          {/* TAB 5: QUIZ & EXAM */}
          {activeTab === 'exam' && (
            <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-6 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <div className="text-xs font-mono text-rose-400">GRADED ASSESSMENT</div>
                  <h2 className="text-xl font-bold text-white mt-0.5">
                    {isEn && enUnit ? enUnit.examTitle : unit.exam.title}
                  </h2>
                  <p className="text-xs text-slate-400 mt-1">
                    {t(
                      `共 ${unit.exam.questions.length} 题 · 建议时长 ${unit.exam.durationMinutes} 分钟 · 成绩计入 4.0 模拟 GPA`,
                      `${unit.exam.questions.length} questions · ${unit.exam.durationMinutes} min timer · Counts toward 4.0 GPA`
                    )}
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  {unit.exam.sourceRef && (!IS_PUBLIC_BUILD || isPublicBundled(unit.exam.sourceRef.path)) && (
                    <button
                      onClick={() => setModalMaterial(unit.exam.sourceRef!)}
                      className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs text-slate-200 border border-slate-700 transition"
                    >
                      <FileText className="w-3.5 h-3.5 text-rose-400" />
                      {unit.exam.sourceRef.title}
                    </button>
                  )}
                  {examStarted && !examSubmitted && (
                    <div className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-rose-500/15 border border-rose-400/40 text-rose-200 text-xs font-mono font-bold">
                      <Timer className="w-4 h-4" />
                      {formatTime(secondsLeft)}
                    </div>
                  )}
                </div>
              </div>

              {examRecord && !examStarted && (
                <div className="p-4 rounded-xl bg-emerald-950/30 border border-emerald-500/35 flex items-center justify-between">
                  <div className="text-sm text-emerald-200">
                    {t('历史最高成绩：', 'Best Score: ')}
                    <span className="font-bold text-white">{examRecord.bestPct}%</span> (
                    {examRecord.score}/{examRecord.total})
                  </div>
                  <button
                    onClick={() => {
                      setExamStarted(true);
                      setExamSubmitted(false);
                      setExamAnswers({});
                      setSecondsLeft(unit.exam.durationMinutes * 60);
                    }}
                    className="px-4 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold transition"
                  >
                    {t('重新刷高分', 'Retake Exam')}
                  </button>
                </div>
              )}

              {!examStarted ? (
                <div className="py-10 text-center space-y-4 bg-slate-950/60 rounded-2xl border border-slate-800">
                  <GraduationCap className="w-10 h-10 text-indigo-400 mx-auto" />
                  <div className="space-y-1">
                    <h3 className="text-lg font-bold text-white">
                      {t('准备好参加本单元测验了吗？', 'Ready to take this assessment?')}
                    </h3>
                    <p className="text-sm text-slate-400">
                      {t(
                        '交卷后自动判分并给出逐题详解，成绩实时同步到你的虚拟 GPA 成绩单。',
                        'Instant grading with detailed explanations and live 4.0 GPA updates.'
                      )}
                    </p>
                  </div>
                  <button
                    onClick={() => setExamStarted(true)}
                    className="px-6 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-semibold transition shadow-lg shadow-indigo-900/40"
                  >
                    {t('开始计时考试', 'Start Timed Exam')}
                  </button>
                </div>
              ) : (
                <div className="space-y-4">
                  {unit.exam.questions.map((q, idx) => {
                    const enEq = isEn && enUnit ? enUnit.examQuestions[idx] : undefined;
                    const chosen = examAnswers[q.id];
                    return (
                      <div
                        key={q.id}
                        className="p-4 rounded-xl border border-slate-800 bg-slate-950/65 space-y-3"
                      >
                        <div className="text-xs font-mono text-rose-300">Question {idx + 1}</div>
                        <p className="text-sm font-medium text-white leading-relaxed">
                          {enEq ? enEq.prompt : q.prompt}
                        </p>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                          {(enEq ? enEq.options : q.options).map((opt, oi) => {
                            let cls =
                              chosen === oi
                                ? 'bg-indigo-600/30 border-indigo-400 text-white'
                                : 'bg-slate-900 border-slate-800 text-slate-300 hover:border-slate-600';
                            if (examSubmitted) {
                              if (oi === q.correctIndex) {
                                cls = 'bg-emerald-500/20 border-emerald-400 text-emerald-100';
                              } else if (oi === chosen) {
                                cls = 'bg-rose-500/20 border-rose-400 text-rose-100';
                              }
                            }
                            return (
                              <button
                                key={oi}
                                disabled={examSubmitted}
                                onClick={() => setExamAnswers((prev) => ({ ...prev, [q.id]: oi }))}
                                className={`text-left p-3 rounded-xl border text-sm transition ${cls}`}
                              >
                                <span className="font-mono text-xs opacity-60 mr-2">
                                  {String.fromCharCode(65 + oi)}.
                                </span>
                                {opt}
                              </button>
                            );
                          })}
                        </div>
                        {examSubmitted && (
                          <div className="p-3 rounded-lg bg-slate-900 text-xs text-slate-200 leading-relaxed">
                            <span className="font-bold text-indigo-300">
                              {t('解析：', 'Explanation: ')}
                            </span>
                            {enEq ? enEq.explanation : q.explanation}
                          </div>
                        )}
                      </div>
                    );
                  })}

                  {!examSubmitted ? (
                    <div className="flex justify-end">
                      <button
                        onClick={handleSubmitExam}
                        disabled={Object.keys(examAnswers).length < unit.exam.questions.length}
                        className="px-6 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-500 disabled:opacity-40 text-white text-sm font-semibold transition"
                      >
                        {t(
                          `交卷并计算成绩 (${Object.keys(examAnswers).length}/${unit.exam.questions.length})`,
                          `Submit & Grade (${Object.keys(examAnswers).length}/${unit.exam.questions.length})`
                        )}
                      </button>
                    </div>
                  ) : (
                    <div className="p-5 rounded-xl bg-indigo-950/40 border border-indigo-400/40 flex flex-wrap items-center justify-between gap-4">
                      <div>
                        <div className="text-xs text-indigo-300 font-semibold">
                          {t('交卷成功 · 已记入成绩单', 'Submitted · Recorded on Transcript')}
                          {examRecord && (
                            <span className="ml-2 font-mono text-amber-300">
                              ({t(`历史最高 ${examRecord.bestPct}%`, `Best ${examRecord.bestPct}%`)})
                            </span>
                          )}
                        </div>
                        <div className="text-2xl font-bold text-white mt-0.5">
                          {t('本次得分：', 'This Attempt: ')}
                          {lastAttemptScore ?? progress.examScores[unit.id]?.score ?? 0} / {unit.exam.questions.length} (
                          {Math.round(
                            ((lastAttemptScore ?? progress.examScores[unit.id]?.score ?? 0) /
                              unit.exam.questions.length) *
                              100
                          )}
                          %)
                        </div>
                      </div>
                      <button
                        onClick={() => {
                          setExamSubmitted(false);
                          setExamAnswers({});
                          setLastAttemptScore(null);
                          setSecondsLeft(unit.exam.durationMinutes * 60);
                        }}
                        className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-white transition"
                      >
                        {t('再考一次', 'Retake')}
                      </button>
                    </div>
                  )}
                </div>
              )}
            </div>
          )}
        </section>
      </div>

      {/* Modal Material Viewer */}
      {modalMaterial && (
        <div
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label={modalMaterial.title}
          onClick={() => setModalMaterial(null)}
        >
          <div className="w-full max-w-5xl" onClick={(e) => e.stopPropagation()}>
            <MaterialViewer
              materialPath={modalMaterial.path}
              title={modalMaterial.title}
              onClose={() => setModalMaterial(null)}
            />
          </div>
        </div>
      )}
    </div>
  );
};
