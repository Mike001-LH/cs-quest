import React, { useEffect, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  FileCode2,
  FileText,
  Film,
  Image as ImageIcon,
  Presentation,
  Sparkles,
  Star,
  X,
} from 'lucide-react';
import { useProgress } from '../store/progress';
import { useLang } from '../store/language';
import { getPublicStaticUrl, IS_PUBLIC_BUILD } from '../utils/publicBundle';

interface ParsedResponse {
  type: 'pdf' | 'image' | 'video' | 'pptx' | 'docx' | 'ipynb' | 'code' | 'unsupported';
  rawUrl: string;
  path: string;
  slides?: Array<{ index: number; title: string; paragraphs: string[] }>;
  paragraphs?: string[];
  cells?: Array<{ index: number; cell_type: string; source: string; outputs: string[] }>;
  language?: string;
  content?: string;
  cjkLines?: number[];
  note?: string;
  error?: string;
}

interface MaterialViewerProps {
  materialPath: string;
  title?: string;
  onClose?: () => void;
  compact?: boolean;
  /** 'mike-own' customizes static-mode guidance when viewing Mike's own files */
  sourceKind?: 'third-party' | 'mike-own';
}

export const MaterialViewer: React.FC<MaterialViewerProps> = ({
  materialPath,
  title,
  onClose,
  compact = false,
  sourceKind = 'third-party',
}) => {
  const [data, setData] = useState<ParsedResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [slideIdx, setSlideIdx] = useState(0);
  const [highlightCjk, setHighlightCjk] = useState(true);
  const { progress, toggleBookmark } = useProgress();
  const { t } = useLang();

  const isBookmarked = progress.bookmarkedMaterials.includes(materialPath);

  useEffect(() => {
    const controller = new AbortController();
    let active = true;
    setLoading(true);
    setError(null);
    setData(null);
    setSlideIdx(0);

    const staticUrl = getPublicStaticUrl(materialPath);
    // In production static builds (or whenever viewing /mike-files/* directly), load statically with zero server!
    if (staticUrl && (IS_PUBLIC_BUILD || materialPath.startsWith('/mike-files/'))) {
      const ext = staticUrl.split('.').pop()?.toLowerCase() ?? '';
      if (['jpg', 'jpeg', 'png', 'gif'].includes(ext)) {
        setData({ type: 'image', rawUrl: staticUrl, path: materialPath });
        setLoading(false);
        return () => {
          active = false;
          controller.abort();
        };
      }

      fetch(staticUrl, { signal: controller.signal })
        .then(async (res) => {
          if (!res.ok) throw new Error(`HTTP ${res.status}`);
          const text = await res.text();
          if (ext === 'ipynb') {
            const raw = JSON.parse(text);
            const cells = (raw.cells ?? []).map((cell: any, idx: number) => {
              const source = Array.isArray(cell.source) ? cell.source.join('') : String(cell.source ?? '');
              const outputs: string[] = [];
              if (Array.isArray(cell.outputs)) {
                for (const out of cell.outputs) {
                  if (out.text) outputs.push(Array.isArray(out.text) ? out.text.join('') : String(out.text));
                  else if (out.data?.['text/plain']) {
                    const tp = out.data['text/plain'];
                    outputs.push(Array.isArray(tp) ? tp.join('') : String(tp));
                  }
                }
              }
              return {
                index: idx + 1,
                cell_type: cell.cell_type ?? 'code',
                source,
                outputs: outputs.slice(0, 3),
              };
            });
            return { type: 'ipynb' as const, rawUrl: staticUrl, path: materialPath, cells };
          }

          const lines = text.split(/\r?\n/);
          const cjkLines: number[] = [];
          lines.forEach((line, idx) => {
            if (/[\u4e00-\u9fff]/.test(line)) cjkLines.push(idx + 1);
          });
          return {
            type: 'code' as const,
            rawUrl: staticUrl,
            path: materialPath,
            language: ext === 'py' ? 'python' : ext === 'txt' ? 'text' : 'cpp',
            content: text,
            cjkLines,
          };
        })
        .then((parsed) => {
          if (active) setData(parsed);
        })
        .catch((err) => {
          if (err?.name === 'AbortError') return;
          if (active) setError(err?.message ?? 'Failed to load static file');
        })
        .finally(() => {
          if (active) setLoading(false);
        });

      return () => {
        active = false;
        controller.abort();
      };
    }

    fetch(`/api/materials/parse?path=${encodeURIComponent(materialPath)}`, {
      signal: controller.signal,
    })
      .then(async (res) => {
        const contentType = res.headers.get('content-type') || '';
        if (!contentType.includes('application/json')) {
          throw new Error('STATIC_PUBLIC_MODE');
        }
        const json = (await res.json()) as ParsedResponse;
        if (!res.ok || json.error) {
          throw new Error(json.error || `HTTP ${res.status}`);
        }
        return json;
      })
      .then((json: ParsedResponse) => {
        if (!active) return;
        setData(json);
      })
      .catch((err) => {
        if (err?.name === 'AbortError') return;
        if (active) setError(err?.message ?? 'Failed to load file');
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
      controller.abort();
    };
  }, [materialPath]);

  const displayName = title || materialPath.split('/').pop() || materialPath;

  const renderIcon = () => {
    switch (data?.type) {
      case 'pptx':
      case 'pdf':
        return <Presentation className="w-4 h-4 text-indigo-400" />;
      case 'video':
        return <Film className="w-4 h-4 text-rose-400" />;
      case 'image':
        return <ImageIcon className="w-4 h-4 text-emerald-400" />;
      case 'code':
      case 'ipynb':
        return <FileCode2 className="w-4 h-4 text-amber-400" />;
      default:
        return <FileText className="w-4 h-4 text-slate-400" />;
    }
  };

  return (
    <div
      className={`flex flex-col bg-slate-900/95 border border-slate-700/70 rounded-2xl overflow-hidden shadow-2xl ${
        compact ? 'h-[620px]' : 'h-[78vh]'
      }`}
    >
      {/* Header */}
      <div className="flex items-center justify-between gap-3 px-4 py-3 bg-slate-950/90 border-b border-slate-800">
        <div className="flex items-center gap-2.5 min-w-0">
          {renderIcon()}
          <div className="min-w-0">
            <div className="text-sm font-semibold text-slate-100 truncate">{displayName}</div>
            <div className="text-[11px] font-mono text-slate-400 truncate">{materialPath}</div>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          {data?.type === 'code' && (data.cjkLines?.length ?? 0) > 0 && (
            <button
              onClick={() => setHighlightCjk((v) => !v)}
              className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-medium border transition ${
                highlightCjk
                  ? 'bg-amber-500/20 border-amber-400/50 text-amber-200'
                  : 'bg-slate-800 border-slate-700 text-slate-300 hover:bg-slate-700'
              }`}
              title={t('高亮 Mike 在源码里写的中文批注', 'Highlight Mike’s annotated study comments')}
            >
              <Sparkles className="w-3.5 h-3.5" />
              {t('Mike 批注', 'Mike Notes')} ({data.cjkLines?.length})
            </button>
          )}
          <button
            onClick={() => toggleBookmark(materialPath)}
            className={`p-1.5 rounded-lg border transition ${
              isBookmarked
                ? 'bg-amber-500/20 border-amber-400/50 text-amber-300'
                : 'bg-slate-800/80 border-slate-700 text-slate-400 hover:text-slate-200'
            }`}
            title={t('收藏此原始资料', 'Bookmark this file')}
            aria-label={t('收藏此原始资料', 'Bookmark this file')}
          >
            <Star className={`w-4 h-4 ${isBookmarked ? 'fill-amber-300' : ''}`} />
          </button>
          {data?.rawUrl && (
            <a
              href={data.rawUrl}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-medium bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 transition"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              {t('原文件', 'Raw File')}
            </a>
          )}
          {onClose && (
            <button
              onClick={onClose}
              className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 transition"
              aria-label="关闭"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {/* Body */}
      <div className="flex-1 overflow-auto bg-slate-950/60">
        {loading && (
          <div className="h-full flex items-center justify-center text-slate-400 text-sm">
            {t('正在只读加载原始资料...', 'Loading original material (read-only)...')}
          </div>
        )}

        {error && (
          error === 'STATIC_PUBLIC_MODE' ? (
            <div className="p-6 md:p-8 flex flex-col items-center justify-center text-center h-full max-w-lg mx-auto space-y-3">
              <div className="w-11 h-11 rounded-2xl bg-indigo-500/20 border border-indigo-400/35 flex items-center justify-center">
                <Presentation className="w-5 h-5 text-indigo-400" />
              </div>
              <h4 className="text-base font-bold text-white">
                {sourceKind === 'mike-own'
                  ? t('本地文件预览需运行本地开发服务', 'Local Dev Server Required for Raw File Preview')
                  : t('公开静态部署模式（版权保护）', 'Public Static Mode (Copyright Protection)')}
              </h4>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                {sourceKind === 'mike-own'
                  ? t(
                      '当前为纯静态预览环境，本地 1,032 份原始源码与手绘图需在项目目录运行 npm run dev 后实时读取；线上版已完整内置全部 15 套图文双语讲义、逐步写代码、互动实验与 37 题刷题库！',
                      'This static build does not bundle local filesystem files. Run `npm run dev` locally to read all 1,032 raw files & hand-drawn images; all 15 illustrated decks, live coding walkthroughs, interactive labs & 37 LeetCode drills work fully online!'
                    )
                  : t(
                      '为严格保护第三方课程文件版权，原始本地课件仅在本地开发模式（npm run dev）下开放只读预览。公开线上版已内置全部 15 套 100% 原创双语讲义、习题、考试与互动解谜实验室，请切换上方「原创双语互动讲义」直接学习！',
                      'To protect third-party course copyrights, raw local course files are only available in local dev mode (npm run dev). This public build includes all 15 100%-original bilingual slide decks, drills, exams, and interactive labs — switch to "Original Bilingual Slides" above to study!'
                    )}
              </p>
            </div>
          ) : (
            <div className="p-6 text-rose-300 text-sm">
              {t('无法读取文件：', 'Unable to load file: ')}
              {error}
            </div>
          )
        )}

        {!loading && !error && data && (
          <>
            {data.type === 'pdf' && (
              <iframe
                src={data.rawUrl}
                title={displayName}
                className="w-full h-full border-0 bg-white"
              />
            )}

            {data.type === 'image' && (
              <div className="h-full flex items-center justify-center p-4 bg-slate-950">
                <img
                  src={data.rawUrl}
                  alt={displayName}
                  className="max-w-full max-h-full object-contain rounded-lg border border-slate-800 shadow-lg"
                />
              </div>
            )}

            {data.type === 'video' && (
              <div className="h-full flex items-center justify-center p-4 bg-black">
                <video
                  src={data.rawUrl}
                  controls
                  className="max-w-full max-h-full rounded-lg shadow-xl"
                />
              </div>
            )}

            {data.type === 'pptx' && data.slides && (
              <div className="h-full flex flex-col">
                <div className="flex-1 p-6 md:p-10 flex items-center justify-center overflow-auto">
                  {data.slides.length === 0 ? (
                    <div className="text-slate-400 text-sm">
                      {t('该幻灯片没有可提取文本。', 'No extractable text in this slide deck.')}
                    </div>
                  ) : (
                    <div className="w-full max-w-3xl bg-gradient-to-br from-slate-900 via-slate-900 to-indigo-950/40 border border-indigo-500/30 rounded-2xl p-8 shadow-2xl">
                      <div className="text-xs font-mono uppercase tracking-wider text-indigo-400 mb-2">
                        Slide {data.slides[slideIdx]?.index} / {data.slides.length}
                      </div>
                      <h3 className="text-2xl font-bold text-white mb-6 leading-snug">
                        {data.slides[slideIdx]?.title}
                      </h3>
                      <ul className="space-y-3">
                        {data.slides[slideIdx]?.paragraphs.map((p, i) => (
                          <li
                            key={i}
                            className="flex items-start gap-3 text-slate-200 text-sm md:text-base leading-relaxed"
                          >
                            <span className="mt-2 w-1.5 h-1.5 rounded-full bg-indigo-400 shrink-0" />
                            <span>{p}</span>
                          </li>
                        ))}
                        {data.slides[slideIdx]?.paragraphs.length === 0 && (
                          <li className="text-slate-400 text-sm italic">
                            {t('（封面页或图示页）', '(Title or diagram slide)')}
                          </li>
                        )}
                      </ul>
                    </div>
                  )}
                </div>

                {/* Slide controls */}
                {data.slides.length > 0 && (
                  <div className="px-4 py-3 bg-slate-900/90 border-t border-slate-800 flex items-center justify-between gap-4">
                    <button
                      onClick={() => setSlideIdx((i) => Math.max(0, i - 1))}
                      disabled={slideIdx === 0}
                      className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 disabled:opacity-40 text-sm text-slate-200 transition"
                    >
                      <ChevronLeft className="w-4 h-4" /> {t('上一页', 'Prev')}
                    </button>
                    <div className="flex items-center gap-1.5 overflow-x-auto max-w-md py-1">
                      {data.slides.map((s, idx) => (
                        <button
                          key={s.index}
                          onClick={() => setSlideIdx(idx)}
                          className={`px-2 py-0.5 rounded text-xs font-mono transition ${
                            idx === slideIdx
                              ? 'bg-indigo-500 text-white'
                              : 'bg-slate-800 text-slate-400 hover:text-slate-200'
                          }`}
                        >
                          {s.index}
                        </button>
                      ))}
                    </div>
                    <button
                      onClick={() => setSlideIdx((i) => Math.min(data.slides!.length - 1, i + 1))}
                      disabled={slideIdx === data.slides.length - 1}
                      className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 disabled:opacity-40 text-sm text-slate-200 transition"
                    >
                      {t('下一页', 'Next')} <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                )}
              </div>
            )}

            {data.type === 'docx' && (
              <div className="max-w-3xl mx-auto p-6 md:p-8 space-y-3">
                {(data.paragraphs ?? []).map((p, idx) => (
                  <p
                    key={idx}
                    className={`leading-relaxed ${
                      p.length < 48 && idx < 4
                        ? 'text-lg font-semibold text-indigo-200 pt-2'
                        : 'text-sm text-slate-200'
                    }`}
                  >
                    {p}
                  </p>
                ))}
              </div>
            )}

            {data.type === 'ipynb' && (
              <div className="max-w-4xl mx-auto p-6 space-y-4">
                {(data.cells ?? []).map((cell) => (
                  <div
                    key={cell.index}
                    className={`rounded-xl border overflow-hidden ${
                      cell.cell_type === 'markdown'
                        ? 'bg-slate-900/70 border-slate-800 p-4'
                        : 'bg-slate-950 border-indigo-500/25'
                    }`}
                  >
                    {cell.cell_type === 'markdown' ? (
                      <div className="text-sm text-slate-200 whitespace-pre-wrap leading-relaxed">
                        {cell.source}
                      </div>
                    ) : (
                      <>
                        <div className="px-3 py-1.5 text-[11px] font-mono text-indigo-300 bg-slate-900/80 border-b border-slate-800">
                          In [{cell.index}] · Python
                        </div>
                        <pre className="p-4 text-xs text-slate-200 overflow-x-auto leading-relaxed">
                          <code>{cell.source}</code>
                        </pre>
                        {cell.outputs.length > 0 && (
                          <div className="px-4 py-2.5 bg-slate-900/50 border-t border-slate-800 text-xs font-mono text-emerald-300 whitespace-pre-wrap">
                            {cell.outputs.join('\n').slice(0, 600)}
                          </div>
                        )}
                      </>
                    )}
                  </div>
                ))}
              </div>
            )}

            {data.type === 'code' && (
              <div className="font-mono text-xs leading-6 p-3">
                <div className="min-w-max">
                  {(data.content ?? '').split(/\r?\n/).map((line, idx) => {
                    const lineNo = idx + 1;
                    const isCjk = highlightCjk && (data.cjkLines?.includes(lineNo) ?? false);
                    return (
                      <div
                        key={lineNo}
                        className={`flex gap-4 px-2 rounded ${
                          isCjk ? 'bg-amber-500/15 border-l-2 border-amber-400' : 'hover:bg-slate-800/40'
                        }`}
                      >
                        <span className="w-10 text-right text-slate-500 select-none shrink-0">
                          {lineNo}
                        </span>
                        <span className={`whitespace-pre ${isCjk ? 'text-amber-100' : 'text-slate-200'}`}>
                          {line || ' '}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {data.type === 'unsupported' && (
              <div className="h-full flex flex-col items-center justify-center p-8 text-center gap-4">
                <FileText className="w-12 h-12 text-slate-500" />
                <p className="text-slate-300 text-sm max-w-md">{data.note}</p>
                <a
                  href={data.rawUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-medium transition"
                >
                  {t('下载 / 打开原始文件', 'Download / Open Raw File')}
                </a>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};
