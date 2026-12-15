import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  Cpu,
  FileText,
  Gamepad2,
  Layers,
  ShieldCheck,
  Sparkles,
  Star,
} from 'lucide-react';
import { INTERACTIVE_LABS, getLabMeta } from '../data/interactiveLabsMeta';
import { LAB_DIFFICULTY_EN, LAB_EN } from '../data/enTranslations';
import { useProgress } from '../store/progress';
import { useLang } from '../store/language';
import type { CourseId, MaterialRef } from '../types';
import { MaterialViewer } from './MaterialViewer';
import { IS_PUBLIC_BUILD, isPublicBundled } from '../utils/publicBundle';
import { World60GppTerminalLab } from './games/World60GppTerminalLab';
import { World60MemoryLab } from './games/World60MemoryLab';
import { World60BigThreeLab } from './games/World60BigThreeLab';
import { World60LinkedListLab } from './games/World60LinkedListLab';
import { World61ShuntingQueueLab } from './games/World61ShuntingQueueLab';
import { World61HeapPlatformLab } from './games/World61HeapPlatformLab';
import { World61BTreeCourtLab } from './games/World61BTreeCourtLab';
import { World61BstTraversalLab } from './games/World61BstTraversalLab';
import { World61SortHashDijkstraLab } from './games/World61SortHashDijkstraLab';
import { World62GraphRadarLab } from './games/World62GraphRadarLab';
import { World62PolyMlLab } from './games/World62PolyMlLab';
import { World62SecurityLab } from './games/World62SecurityLab';
import { DebugClinic } from './games/DebugClinic';

interface InteractiveLabHubProps {
  initialLabId?: string | null;
  onJumpToCampus: (course: CourseId, unitId: string) => void;
}

const WORLDS: Array<{
  course: CourseId;
  titleZh: string;
  titleEn: string;
  subtitleZh: string;
  subtitleEn: string;
  accent: string;
  icon: React.FC<{ className?: string }>;
}> = [
  {
    course: 'csci60',
    titleZh: 'World 60 · 内存与指针工坊',
    titleEn: 'World 60 · Compiler, Memory & Pointer Foundry',
    subtitleZh: 'g++ 终端编译 · Stack/Heap 画布 · 浅拷贝与 Big Three · 链表手术与 Parity 双轨归并',
    subtitleEn: 'g++ Terminal CLI · Stack/Heap Canvas · Shallow Copy & Rule of 3 · Linked List & P_iterator',
    accent: 'indigo',
    icon: Cpu,
  },
  {
    course: 'csci61',
    titleZh: 'World 61 · 数据结构运转引擎',
    titleEn: 'World 61 · Data Structure Engines',
    subtitleZh: '符号调车场与循环队列 · 堆与火车站台调度 · Order-3 B-Tree 平衡法庭',
    subtitleEn: 'Shunting-Yard & Circular Queue · Heaps & Railway Platforms · Order-3 B-Tree Balance Court',
    accent: 'emerald',
    icon: Layers,
  },
  {
    course: 'csci62',
    titleZh: 'World 62 · 系统、AI 与安全攻防',
    titleEn: 'World 62 · Systems, ML & Security',
    subtitleZh: '社交网络图论雷达 · 对象切片与 ML 边界 · 栈帧溢出黑客与 RSA 42',
    subtitleEn: 'Social Network BFS/DFS · Object Slicing & ML Boundaries · Buffer Overflow & RSA 42',
    accent: 'rose',
    icon: ShieldCheck,
  },
];

export const InteractiveLabHub: React.FC<InteractiveLabHubProps> = ({
  initialLabId = null,
  onJumpToCampus,
}) => {
  const [activeLabId, setActiveLabId] = useState<string | null>(initialLabId);
  const [modalMaterial, setModalMaterial] = useState<MaterialRef | null>(null);

  useEffect(() => {
    if (!modalMaterial) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setModalMaterial(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [modalMaterial]);
  const { progress } = useProgress();
  const { lang, t } = useLang();
  const isEn = lang === 'en';

  const activeLab = activeLabId ? getLabMeta(activeLabId) : undefined;

  const renderEngine = (id: string) => {
    switch (id) {
      case 'w60-gpp':
        return <World60GppTerminalLab />;
      case 'w60-memory':
        return <World60MemoryLab />;
      case 'w60-bigthree':
        return <World60BigThreeLab />;
      case 'w60-linkedlist':
        return <World60LinkedListLab />;
      case 'w61-shunting':
        return <World61ShuntingQueueLab />;
      case 'w61-heap':
        return <World61HeapPlatformLab />;
      case 'w61-btree':
        return <World61BTreeCourtLab />;
      case 'w61-bst':
        return <World61BstTraversalLab />;
      case 'w61-sort-hash':
        return <World61SortHashDijkstraLab />;
      case 'w62-graph':
        return <World62GraphRadarLab />;
      case 'w62-polyml':
        return <World62PolyMlLab />;
      case 'w62-security':
        return <World62SecurityLab />;
      case 'w60-clinic':
      case 'w61-clinic':
      case 'w62-clinic':
        return <DebugClinic key={id} labId={id} />;
      default:
        return null;
    }
  };

  if (activeLab) {
    const done = progress.completedGameLabs[activeLab.id];
    const enMeta = LAB_EN[activeLab.id];
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            onClick={() => setActiveLabId(null)}
            className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-xs font-semibold text-slate-200 transition"
          >
            <ArrowLeft className="w-4 h-4" /> {t('返回三大世界地图', 'Back to World Map')}
          </button>

          <button
            onClick={() => onJumpToCampus(activeLab.course, activeLab.linkedUnitId)}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-indigo-600/20 hover:bg-indigo-600/35 border border-indigo-400/40 text-xs font-semibold text-indigo-200 transition"
          >
            <BookOpen className="w-3.5 h-3.5" />{' '}
            {t('切回大学修课模式看本节 PPT/作业', 'Open Matching Lecture Slides & HW')}
          </button>
        </div>

        <div className="rounded-2xl border border-slate-800 bg-slate-900/85 p-5 space-y-4">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="space-y-1 max-w-3xl">
              <div className="flex items-center gap-2 text-xs font-mono text-emerald-300">
                <span>{isEn && enMeta ? enMeta.worldTitle : activeLab.worldTitle}</span>
                <span>·</span>
                <span>{activeLab.number}</span>
                <span>·</span>
                <span className="px-2 py-0.5 rounded bg-slate-800 text-slate-300">
                  {isEn ? LAB_DIFFICULTY_EN[activeLab.difficulty] : activeLab.difficulty}
                </span>
              </div>
              <h1 className="text-xl md:text-2xl font-bold text-white">
                {isEn && enMeta ? enMeta.title : activeLab.title}
              </h1>
              <p className="text-sm text-slate-300 leading-relaxed">
                {isEn && enMeta ? enMeta.summary : activeLab.summary}
              </p>
            </div>

            {done && (
              <div className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-500/20 border border-emerald-400/50 text-emerald-200 text-xs font-bold">
                <CheckCircle2 className="w-4 h-4" />
                {t('已通关', 'Cleared')} · {'★'.repeat(done.stars)}
              </div>
            )}
          </div>

          <div className="p-3.5 rounded-xl bg-amber-950/20 border border-amber-500/30 text-xs text-amber-100/90 flex items-start gap-2.5 leading-relaxed">
            <Sparkles className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
            <span>
              <strong className="text-amber-300">{t('Mike 学长记忆点：', 'Mike’s Course Note: ')}</strong>
              {isEn && enMeta ? enMeta.mikeMemory : activeLab.mikeMemory}
            </span>
          </div>

          {(() => {
            const visibleSources = IS_PUBLIC_BUILD
              ? activeLab.sourceMaterials.filter((m) => isPublicBundled(m.path))
              : activeLab.sourceMaterials;
            if (visibleSources.length === 0) return null;
            return (
              <div className="flex flex-wrap items-center gap-2 pt-1">
                <span className="text-xs text-slate-500">
                  {t('本关关联原文件：', 'Related Source Files:')}
                </span>
                {visibleSources.map((mat) => (
                  <button
                    key={mat.path}
                    onClick={() => setModalMaterial(mat)}
                    className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-slate-950 hover:bg-slate-800 border border-slate-800 text-xs text-slate-300 transition"
                  >
                    <FileText className="w-3.5 h-3.5 text-indigo-400" />
                    {mat.title}
                  </button>
                ))}
              </div>
            );
          })()}
        </div>

        {renderEngine(activeLab.id)}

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
  }

  const completedCount = Object.keys(progress.completedGameLabs).length;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 space-y-8">
      <div className="rounded-3xl border border-emerald-500/25 bg-gradient-to-br from-slate-900 via-slate-900 to-emerald-950/35 p-6 md:p-8 flex flex-wrap items-center justify-between gap-4">
        <div className="space-y-1.5 max-w-2xl">
          <div className="inline-flex items-center gap-2 text-xs font-semibold text-emerald-300 uppercase tracking-wider">
            <Gamepad2 className="w-4 h-4" />{' '}
            {t('模式二 · 互动解谜实验室', 'Mode 2 · Interactive CS Puzzle Labs')}
          </div>
          <h1 className="text-2xl md:text-3xl font-extrabold text-white">
            {t('CSCI 60 → 61 → 62 三大世界闯关地图', 'CSCI 60 → 61 → 62 Interactive World Map')}
          </h1>
          <p className="text-sm text-slate-300 leading-relaxed">
            {t(
              '覆盖 g++ 终端编译、内存画布、数据结构全套引擎（含 BST/排序/哈希/Dijkstra）、社交网络图论、ML 边界与底层溢出攻防，共 15 个实战关卡，每关均可直达原版课件与源码！',
              '15 hands-on labs spanning terminal g++ compilation, Stack/Heap memory, BST/Sorting/Hashing/Dijkstra, social graphs, ML boundaries, and Buffer Overflow + RSA.'
            )}
          </p>
        </div>

        <div className="px-5 py-3 rounded-2xl bg-slate-950/80 border border-slate-800 text-center">
          <div className="text-xs text-slate-400">{t('总通关进度', 'Labs Cleared')}</div>
          <div className="text-2xl font-mono font-extrabold text-emerald-400 mt-0.5">
            {completedCount} / {INTERACTIVE_LABS.length}
          </div>
        </div>
      </div>

      <div className="space-y-8">
        {WORLDS.map((w) => {
          const Icon = w.icon;
          const labs = INTERACTIVE_LABS.filter((l) => l.course === w.course);
          const headerColor =
            w.accent === 'indigo'
              ? 'text-indigo-300'
              : w.accent === 'emerald'
              ? 'text-emerald-300'
              : 'text-rose-300';
          return (
            <section key={w.course} className="space-y-4">
              <div className="flex flex-wrap items-end justify-between gap-2 border-b border-slate-800 pb-3">
                <div>
                  <h2 className={`text-lg md:text-xl font-bold flex items-center gap-2 ${headerColor}`}>
                    <Icon className="w-5 h-5" />
                    {isEn ? w.titleEn : w.titleZh}
                  </h2>
                  <p className="text-xs text-slate-400 mt-0.5">{isEn ? w.subtitleEn : w.subtitleZh}</p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {labs.map((lab) => {
                  const rec = progress.completedGameLabs[lab.id];
                  const enMeta = LAB_EN[lab.id];
                  return (
                    <button
                      key={lab.id}
                      onClick={() => setActiveLabId(lab.id)}
                      className={`group text-left rounded-2xl border p-5 flex flex-col justify-between transition-all hover:-translate-y-0.5 ${
                        rec
                          ? 'bg-emerald-950/15 border-emerald-500/40 hover:border-emerald-400'
                          : 'bg-slate-900/75 border-slate-800 hover:border-indigo-400/70'
                      }`}
                    >
                      <div className="space-y-2.5">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-[11px] font-mono font-bold px-2 py-0.5 rounded bg-slate-800 text-slate-300">
                            {lab.number}
                          </span>
                          <span
                            className={`text-[11px] px-2 py-0.5 rounded font-medium ${
                              lab.kind === 'clinic'
                                ? 'bg-amber-500/20 text-amber-300'
                                : 'bg-indigo-500/20 text-indigo-300'
                            }`}
                          >
                            {lab.kind === 'clinic' ? t('🩺 诊所', '🩺 Clinic') : t('🎮 引擎', '🎮 Lab')} ·{' '}
                            {isEn ? LAB_DIFFICULTY_EN[lab.difficulty] : lab.difficulty}
                          </span>
                        </div>

                        <h3 className="text-base font-bold text-white group-hover:text-indigo-200 transition">
                          {isEn && enMeta ? enMeta.title : lab.title}
                        </h3>
                        <p className="text-xs text-slate-400 leading-relaxed line-clamp-3">
                          {isEn && enMeta ? enMeta.summary : lab.summary}
                        </p>
                      </div>

                      <div className="mt-4 pt-3 border-t border-slate-800/80 flex items-center justify-between text-xs">
                        {rec ? (
                          <span className="text-emerald-300 font-semibold flex items-center gap-1">
                            <Star className="w-3.5 h-3.5 fill-amber-300 text-amber-300" />
                            {t('已通关', 'Cleared')} ({rec.stars}★)
                          </span>
                        ) : (
                          <span className="text-slate-500">
                            {t(`约 ${lab.estimatedMinutes} 分钟`, `~${lab.estimatedMinutes} min`)}
                          </span>
                        )}
                        <span className="text-indigo-300 font-semibold group-hover:translate-x-0.5 transition-transform">
                          {t('进入关卡 →', 'Launch →')}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
};
