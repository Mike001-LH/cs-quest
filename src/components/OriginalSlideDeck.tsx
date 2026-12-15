import React, { useEffect, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Code2,
  Eye,
  EyeOff,
  HelpCircle,
  Lightbulb,
  Presentation,
  ShieldCheck,
  Tag,
} from 'lucide-react';
import type { OriginalSlideDeck as DeckType } from '../data/originalSlidesTypes';
import { useLang } from '../store/language';
import { SlideDiagram } from './SlideDiagram';
import { renderRichInline } from '../utils/renderRichInline';

interface OriginalSlideDeckProps {
  deck: DeckType;
  onStartLiveCoding?: () => void;
}

export const OriginalSlideDeck: React.FC<OriginalSlideDeckProps> = ({
  deck,
  onStartLiveCoding,
}) => {
  const [idx, setIdx] = useState(0);
  const [showHint, setShowHint] = useState(false);
  const [showAnswer, setShowAnswer] = useState(false);
  const { lang, t } = useLang();
  const isEn = lang === 'en';

  useEffect(() => {
    setIdx(0);
  }, [deck.unitId]);

  // Reset Q&A reveal whenever switching slides so students can think first!
  useEffect(() => {
    setShowHint(false);
    setShowAnswer(false);
  }, [idx, deck.unitId]);

  const total = deck.slides.length;

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      // Do not flip slides behind an open modal/dialog (OnboardingGuide or MaterialViewer modal)
      if (document.querySelector('[aria-modal="true"]')) return;
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable)
      ) {
        return;
      }
      if (e.key === 'ArrowRight') {
        setIdx((i) => Math.min(total - 1, i + 1));
      } else if (e.key === 'ArrowLeft') {
        setIdx((i) => Math.max(0, i - 1));
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [total]);

  const safeIdx = Math.min(idx, total - 1);
  const slide = deck.slides[safeIdx];

  if (!slide) return null;

  return (
    <div className="rounded-2xl border border-indigo-500/35 bg-slate-900/90 overflow-hidden shadow-xl">
      {/* Deck Header */}
      <div className="px-5 py-3.5 bg-slate-950/90 border-b border-slate-800 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5 min-w-0">
          <Presentation className="w-4 h-4 text-indigo-400 shrink-0" />
          <div className="min-w-0">
            <div className="text-sm font-bold text-white truncate">
              {isEn ? deck.deckTitleEn : deck.deckTitleZh}
            </div>
            <div className="text-[11px] text-slate-400 truncate">
              {isEn ? deck.subtitleEn : deck.subtitleZh}
            </div>
          </div>
        </div>

        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-emerald-500/15 border border-emerald-500/35 text-[11px] font-semibold text-emerald-300 shrink-0">
          <ShieldCheck className="w-3.5 h-3.5" />
          {t('100% 原创双语讲义 · 版权无忧', '100% Original Bilingual Deck · Public-Safe')}
        </span>
      </div>

      {/* Slide Stage */}
      <div className="p-6 md:p-8 min-h-[420px] flex flex-col justify-between gap-5 bg-gradient-to-br from-slate-900 via-slate-900 to-indigo-950/35">
        <div className="space-y-5">
          {/* Slide Top Badge + Counter */}
          <div className="flex items-center justify-between gap-2">
            <span className="px-2.5 py-1 rounded-lg bg-indigo-500/20 border border-indigo-400/35 text-xs font-mono font-bold text-indigo-300">
              {isEn ? slide.badgeEn : slide.badgeZh}
            </span>
            <span className="text-xs font-mono text-slate-400">
              Slide {safeIdx + 1} / {total}
            </span>
          </div>

          {/* Slide Title */}
          <h3 className="text-xl md:text-2xl font-extrabold text-white leading-snug">
            {renderRichInline(isEn ? slide.titleEn : slide.titleZh)}
          </h3>

          {/* Custom Vector SVG Illustration */}
          {slide.visualId && <SlideDiagram visualId={slide.visualId} />}

          {/* Bullets */}
          <ul className="space-y-2.5">
            {(isEn ? slide.bulletsEn : slide.bulletsZh).map((b, i) => (
              <li
                key={i}
                className="flex items-start gap-3 text-sm md:text-[15px] text-slate-200 leading-relaxed"
              >
                <span className="mt-2 w-1.5 h-1.5 rounded-full bg-indigo-400 shrink-0" />
                <span>{renderRichInline(b)}</span>
              </li>
            ))}
          </ul>

          {/* Symbol & Term Legend (explains punctuation / math notation for beginners) */}
          {slide.symbols && slide.symbols.length > 0 && (
            <div className="rounded-xl border border-indigo-500/30 bg-indigo-950/20 p-4 space-y-2.5">
              <div className="flex items-center gap-1.5 text-xs font-bold text-indigo-300">
                <Tag className="w-3.5 h-3.5" />
                {t('本页符号与术语小词典（小白必看）', 'Symbol & Notation Guide (Beginner Glossary)')}
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                {slide.symbols.map((sym, sIdx) => (
                  <div
                    key={sIdx}
                    className="p-2.5 rounded-lg bg-slate-950/70 border border-slate-800 flex items-start gap-2.5 text-xs"
                  >
                    <code className="px-2 py-0.5 rounded bg-indigo-500/20 text-indigo-200 font-mono font-bold shrink-0">
                      {sym.symbol}
                    </code>
                    <span className="text-slate-300 leading-relaxed">
                      {renderRichInline(isEn ? sym.en : sym.zh)}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Example Code / Pseudocode / Worked Trace */}
          {slide.codeOrDiagram && (
            <div className="rounded-xl border border-slate-700/80 bg-slate-950 overflow-hidden">
              <div className="px-3.5 py-1.5 bg-slate-900/90 border-b border-slate-800 text-[11px] font-mono text-indigo-300">
                {isEn ? slide.codeOrDiagram.labelEn : slide.codeOrDiagram.labelZh}
              </div>
              <pre className="p-4 text-xs font-mono text-emerald-300 overflow-x-auto leading-relaxed">
                <code>{slide.codeOrDiagram.content}</code>
              </pre>
            </div>
          )}

          {/* Interactive Mid-Slide Professor Quick Check Q&A */}
          {slide.quickCheck && (
            <div className="rounded-xl border border-emerald-500/35 bg-emerald-950/20 p-4 space-y-3">
              <div className="flex items-start gap-2.5">
                <HelpCircle className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <div className="space-y-1 flex-1">
                  <div className="text-xs font-bold text-emerald-300">
                    {t('教授随堂小思考（先停下来想 5 秒，再点开解答！）', 'Professor Quick Check (Pause & Think Before Revealing!)')}
                  </div>
                  <p className="text-sm font-medium text-white leading-relaxed">
                    {renderRichInline(isEn ? slide.quickCheck.questionEn : slide.quickCheck.questionZh)}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2 pl-6">
                {(slide.quickCheck.hintZh || slide.quickCheck.hintEn) && (
                  <button
                    onClick={() => setShowHint((v) => !v)}
                    className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-xs font-semibold text-slate-200 transition"
                  >
                    {showHint ? t('隐藏提示', 'Hide Hint') : t('给个小提示', 'Show Hint')}
                  </button>
                )}
                <button
                  onClick={() => setShowAnswer((v) => !v)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-xs font-semibold text-white transition shadow-sm"
                >
                  {showAnswer ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                  {showAnswer ? t('收起教授解答', 'Hide Answer') : t('查看教授解答', 'Reveal Answer')}
                </button>
              </div>

              {showHint && (slide.quickCheck.hintZh || slide.quickCheck.hintEn) && (
                <div className="ml-6 p-2.5 rounded-lg bg-slate-950/70 border border-slate-800 text-xs text-amber-200 leading-relaxed">
                  <strong>{t('提示：', 'Hint: ')}</strong>
                  {renderRichInline(isEn ? slide.quickCheck.hintEn ?? '' : slide.quickCheck.hintZh ?? '')}
                </div>
              )}

              {showAnswer && (
                <div className="ml-6 p-3.5 rounded-lg bg-slate-950/80 border border-emerald-500/40 text-xs sm:text-sm text-slate-200 leading-relaxed">
                  <strong className="text-emerald-300">{t('教授解答：', 'Professor’s Answer: ')}</strong>
                  {renderRichInline(isEn ? slide.quickCheck.answerEn : slide.quickCheck.answerZh)}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Takeaway Banner */}
        {(slide.takeawayZh || slide.takeawayEn) && (
          <div className="p-3.5 rounded-xl bg-amber-950/25 border border-amber-500/35 flex items-start gap-2.5 text-xs sm:text-sm text-amber-200">
            <Lightbulb className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
            <span>
              <strong>{t('核心要点：', 'Key Takeaway: ')}</strong>
              {renderRichInline(isEn ? slide.takeawayEn ?? '' : slide.takeawayZh ?? '')}
            </span>
          </div>
        )}
      </div>

      {/* Bottom Slide Controls */}
      <div className="px-5 py-3 bg-slate-950/90 border-t border-slate-800 flex items-center justify-between gap-3">
        <button
          onClick={() => setIdx((i) => Math.max(0, i - 1))}
          disabled={safeIdx === 0}
          className="flex items-center gap-1 px-3.5 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 disabled:opacity-40 text-xs font-semibold text-slate-200 transition"
        >
          <ChevronLeft className="w-4 h-4" /> {t('上一页', 'Prev')}
        </button>

        <div className="flex items-center gap-1.5 overflow-x-auto py-0.5">
          {deck.slides.map((_, sIdx) => (
            <button
              key={sIdx}
              onClick={() => setIdx(sIdx)}
              className={`px-2.5 py-1 rounded-lg text-xs font-mono font-bold transition ${
                sIdx === safeIdx
                  ? 'bg-indigo-600 text-white'
                  : 'bg-slate-800 text-slate-400 hover:text-slate-200'
              }`}
            >
              {sIdx + 1}
            </button>
          ))}
        </div>

        {safeIdx < total - 1 ? (
          <button
            onClick={() => setIdx((i) => Math.min(total - 1, i + 1))}
            className="flex items-center gap-1 px-3.5 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-xs font-semibold text-white transition"
          >
            {t('下一页', 'Next')} <ChevronRight className="w-4 h-4" />
          </button>
        ) : onStartLiveCoding ? (
          <button
            onClick={onStartLiveCoding}
            className="flex items-center gap-1.5 px-4 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-xs font-semibold text-white transition shadow-md"
          >
            <Code2 className="w-4 h-4" />
            {t('下一步：跟着教授一行行敲代码', 'Next: Step-by-Step Live Coding')}
            <ChevronRight className="w-4 h-4" />
          </button>
        ) : (
          <button
            disabled
            className="flex items-center gap-1 px-3.5 py-1.5 rounded-xl bg-indigo-600 opacity-40 text-xs font-semibold text-white transition"
          >
            {t('下一页', 'Next')} <ChevronRight className="w-4 h-4" />
          </button>
        )}
      </div>
    </div>
  );
};
