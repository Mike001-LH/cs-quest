import React, { useEffect, useState } from 'react';
import {
  ChevronDown,
  ChevronUp,
  FileCode2,
  FolderGit2,
  Image as ImageIcon,
  Sparkles,
} from 'lucide-react';
import type { MikeShowcaseItem } from '../data/mikeTeachingShowcase';
import { MaterialViewer } from './MaterialViewer';
import { useLang } from '../store/language';
import { renderRichInline } from '../utils/renderRichInline';
import { IS_PUBLIC_BUILD, isPublicBundled } from '../utils/publicBundle';

interface MikeSourceDockProps {
  unitId: string;
  items: MikeShowcaseItem[];
}

export const MikeSourceDock: React.FC<MikeSourceDockProps> = ({ unitId, items }) => {
  const [activeItem, setActiveItem] = useState<MikeShowcaseItem | null>(null);
  const { lang, t } = useLang();
  const isEn = lang === 'en';

  useEffect(() => {
    setActiveItem(null);
  }, [unitId]);

  const visibleItems = IS_PUBLIC_BUILD ? items.filter((it) => isPublicBundled(it.path)) : items;
  if (visibleItems.length === 0) return null;

  const iconFor = (kind: MikeShowcaseItem['kind']) => {
    switch (kind) {
      case 'diagram':
        return <ImageIcon className="w-4 h-4 text-emerald-400 shrink-0" />;
      case 'github':
        return <FolderGit2 className="w-4 h-4 text-indigo-400 shrink-0" />;
      default:
        return <FileCode2 className="w-4 h-4 text-amber-400 shrink-0" />;
    }
  };

  return (
    <div className="rounded-2xl border border-amber-500/40 bg-amber-950/15 p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="space-y-0.5">
          <div className="flex items-center gap-2 text-xs font-bold text-amber-300 uppercase tracking-wider">
            <Sparkles className="w-4 h-4" />
            {t(
              '本节直接调用 · Mike 原创批注源码、手绘图与 GitHub 补全 Lab（100% 自有心血，无版权风险）',
              'Embedded From Mike’s Original Files · Annotated Code, Hand-Drawn Diagrams & GitHub Labs'
            )}
          </div>
          <p className="text-xs text-slate-400">
            {t(
              '点击下方任意一张原始文件卡片，即可在当前课堂直接原地展开阅读（自动高亮 Mike 写给初学者的中文批注与手绘图）：',
              'Click any original file card below to inspect Mike’s real annotated code, diagrams, or notebooks inline right inside this lesson:'
            )}
          </p>
        </div>

        {activeItem && (
          <button
            onClick={() => setActiveItem(null)}
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-slate-200 border border-slate-700 transition"
          >
            <ChevronUp className="w-3.5 h-3.5" />
            {t('收起原文件预览', 'Collapse Preview')}
          </button>
        )}
      </div>

      {/* Clickable Mike Original File Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
        {visibleItems.map((item) => {
          const isSelected = activeItem?.path === item.path;
          return (
            <button
              key={item.path}
              onClick={() => setActiveItem(isSelected ? null : item)}
              className={`text-left p-3.5 rounded-xl border transition flex flex-col justify-between gap-2 ${
                isSelected
                  ? 'bg-indigo-600/20 border-indigo-400 shadow-md'
                  : 'bg-slate-900/90 border-slate-800 hover:border-amber-400/70'
              }`}
            >
              <div className="space-y-1.5">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5 min-w-0">
                    {iconFor(item.kind)}
                    <span className="px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 text-[10px] font-mono font-bold shrink-0">
                      {isEn ? item.badgeEn : item.badgeZh}
                    </span>
                  </div>
                  {isSelected ? (
                    <ChevronUp className="w-4 h-4 text-indigo-300 shrink-0" />
                  ) : (
                    <ChevronDown className="w-4 h-4 text-slate-400 shrink-0" />
                  )}
                </div>
                <div className="text-xs sm:text-sm font-bold text-white leading-snug break-all">
                  {isEn ? item.titleEn : item.titleZh}
                </div>
                <p className="text-[11px] text-slate-300 leading-relaxed">
                  {renderRichInline(isEn ? item.whyEn : item.whyZh)}
                </p>
              </div>
              <div className="text-[10px] font-mono text-indigo-300 font-semibold pt-1">
                {isSelected
                  ? t('▼ 正在下方展开阅读', '▼ Open below')
                  : t('点击原地展开阅读 →', 'Click to read inline →')}
              </div>
            </button>
          );
        })}
      </div>

      {/* Inline Live Reader for Mike’s Original File */}
      {activeItem && (
        <div className="pt-1">
          <MaterialViewer
            materialPath={activeItem.path}
            title={isEn ? activeItem.titleEn : activeItem.titleZh}
            sourceKind="mike-own"
            compact
          />
        </div>
      )}
    </div>
  );
};
