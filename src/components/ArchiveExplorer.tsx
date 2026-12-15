import React, { useEffect, useMemo, useState } from 'react';
import {
  ChevronDown,
  ChevronRight,
  FileCode2,
  FileText,
  Film,
  Folder,
  FolderOpen,
  FolderTree,
  Image as ImageIcon,
  List,
  Presentation,
  Search,
  Sparkles,
  Star,
} from 'lucide-react';
import type { CourseId, MaterialIndexEntry } from '../types';
import { MaterialViewer } from './MaterialViewer';
import { useProgress } from '../store/progress';
import { useLang } from '../store/language';
import { IS_PUBLIC_BUILD, MIKE_PUBLIC_DATA, type ArchiveDataset } from '../utils/publicBundle';

const KIND_LABELS: Record<string, string> = {
  all: '全部类型',
  slides: 'PPT / 课件',
  code: '源码 / Notebook',
  doc: '文档 / PDF',
  image: '手绘 / 截图',
  video: '教学 / Demo 视频',
};

const COURSE_ROOT_LABELS: Record<CourseId, { zh: string; en: string }> = {
  csci60: { zh: 'CSCI 60 · C++ OOP 与内存底层', en: 'CSCI 60 · C++ OOP & Memory' },
  csci61: { zh: 'CSCI 61 · 数据结构与算法', en: 'CSCI 61 · Data Structures & Algorithms' },
  csci62: { zh: 'CSCI 62 · 系统工程、Qt、AI 与安全', en: 'CSCI 62 · Systems, Qt, ML & Security' },
};

interface FolderNode {
  key: string;
  name: string;
  depth: number;
  subfolders: FolderNode[];
  files: MaterialIndexEntry[];
  totalFiles: number;
  totalCjk: number;
  isCourseRoot?: boolean;
}

const naturalCompare = (a: string, b: string) =>
  a.localeCompare(b, undefined, { numeric: true, sensitivity: 'base' });

function buildFolderTree(entries: MaterialIndexEntry[], isEn: boolean): FolderNode[] {
  const courseOrder: CourseId[] = ['csci60', 'csci61', 'csci62'];
  const roots: FolderNode[] = [];

  for (const cid of courseOrder) {
    const courseEntries = entries.filter((e) => e.course === cid);
    if (courseEntries.length === 0) continue;

    const rootNode: FolderNode = {
      key: cid,
      name: isEn ? COURSE_ROOT_LABELS[cid].en : COURSE_ROOT_LABELS[cid].zh,
      depth: 0,
      subfolders: [],
      files: [],
      totalFiles: 0,
      totalCjk: 0,
      isCourseRoot: true,
    };

    const folderMap = new Map<string, FolderNode>();
    folderMap.set(cid, rootNode);

    for (const entry of courseEntries) {
      // Normalize folder segments; skip redundant single '.' or redundant nested same-name folder like csci60/CSCI60
      let rawSegments =
        entry.folder && entry.folder !== '.'
          ? entry.folder.split('/').filter((seg) => seg && seg !== '.')
          : [];

      // Flatten redundant top wrapper like `csci60/CSCI60/...` -> `...` so the user's real subfolders sit right at Level 1!
      if (
        rawSegments.length > 0 &&
        rawSegments[0].toLowerCase() === cid.toLowerCase()
      ) {
        rawSegments = rawSegments.slice(1);
      }

      let parent = rootNode;
      let accKey: string = cid;

      for (let i = 0; i < rawSegments.length; i++) {
        const seg = rawSegments[i];
        accKey = `${accKey}/${seg}`;
        let child = folderMap.get(accKey);
        if (!child) {
          child = {
            key: accKey,
            name: seg,
            depth: parent.depth + 1,
            subfolders: [],
            files: [],
            totalFiles: 0,
            totalCjk: 0,
          };
          folderMap.set(accKey, child);
          parent.subfolders.push(child);
        }
        parent = child;
      }

      parent.files.push(entry);
    }

    // Recursively sort subfolders & files naturally (1-, 2-, 3- ... 10-, 11-) and aggregate counts
    const finalize = (node: FolderNode): { files: number; cjk: number } => {
      node.subfolders.sort((a, b) => naturalCompare(a.name, b.name));
      node.files.sort((a, b) => naturalCompare(a.name, b.name));

      let totalFiles = node.files.length;
      let totalCjk = node.files.reduce((sum, f) => sum + f.cjkComments, 0);

      for (const sub of node.subfolders) {
        const subTotals = finalize(sub);
        totalFiles += subTotals.files;
        totalCjk += subTotals.cjk;
      }

      node.totalFiles = totalFiles;
      node.totalCjk = totalCjk;
      return { files: totalFiles, cjk: totalCjk };
    };

    finalize(rootNode);
    roots.push(rootNode);
  }

  return roots;
}

function collectAllFolderKeys(nodes: FolderNode[]): string[] {
  const keys: string[] = [];
  const visit = (node: FolderNode) => {
    keys.push(node.key);
    node.subfolders.forEach(visit);
  };
  nodes.forEach(visit);
  return keys;
}

export const ArchiveExplorer: React.FC<{ initialCourse?: CourseId | 'all' }> = ({
  initialCourse = 'all',
}) => {
  const [materialsData, setMaterialsData] = useState<ArchiveDataset>(MIKE_PUBLIC_DATA);
  const [courseFilter, setCourseFilter] = useState<CourseId | 'all'>(initialCourse);
  const [kindFilter, setKindFilter] = useState<string>('all');
  const [onlyMikeNotes, setOnlyMikeNotes] = useState(false);
  const [onlyBookmarked, setOnlyBookmarked] = useState(false);
  const [viewMode, setViewMode] = useState<'tree' | 'flat'>('tree');
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState<MaterialIndexEntry | null>(
    MIKE_PUBLIC_DATA.entries.find((e) => e.name.includes('memory diagram画法')) ??
      MIKE_PUBLIC_DATA.entries[0] ??
      null
  );

  // In local dev mode ONLY, load the full 1,032-file local index via optional Vite glob.
  // Production builds tree-shake this out completely & work even when materialsIndex.json is gitignored!
  useEffect(() => {
    if (!import.meta.env.DEV) return;
    let active = true;
    const loaders = import.meta.glob('../data/materialsIndex.json');
    const loader = loaders['../data/materialsIndex.json'];
    if (!loader) return;
    loader()
      .then((mod) => {
        if (!active) return;
        const full = (mod as { default: ArchiveDataset }).default;
        setMaterialsData(full);
        setSelected(
          full.entries.find((e) => e.path.includes('memory diagram画法')) ??
            full.entries[0] ??
            null
        );
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  // Default expanded: course roots so every real top-level folder is immediately visible!
  const [expandedFolders, setExpandedFolders] = useState<Record<string, boolean>>({
    csci60: true,
    csci61: true,
    csci62: true,
  });

  const { progress } = useProgress();
  const { lang, t } = useLang();
  const isEn = lang === 'en';

  const kindLabels: Record<string, string> = isEn
    ? {
        all: 'All Types',
        slides: 'Slides (PPT/PDF)',
        code: 'Source / Notebooks',
        doc: 'Docs / PDFs',
        image: 'Diagrams / Screenshots',
        video: 'Videos / Demos',
      }
    : KIND_LABELS;

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return materialsData.entries
      .filter((e) => {
        if (courseFilter !== 'all' && e.course !== courseFilter) return false;
        if (kindFilter !== 'all' && e.kind !== kindFilter) return false;
        if (onlyMikeNotes && e.cjkComments === 0) return false;
        if (onlyBookmarked && !progress.bookmarkedMaterials.includes(e.path)) return false;
        if (q && !e.name.toLowerCase().includes(q) && !e.folder.toLowerCase().includes(q)) return false;
        return true;
      })
      .sort((a, b) => naturalCompare(`${a.course}/${a.folder}/${a.name}`, `${b.course}/${b.folder}/${b.name}`));
  }, [materialsData.entries, courseFilter, kindFilter, onlyMikeNotes, onlyBookmarked, query, progress.bookmarkedMaterials]);

  const folderTree = useMemo(() => buildFolderTree(filtered, isEn), [filtered, isEn]);

  const autoExpandActive =
    query.trim().length > 0 || onlyMikeNotes || onlyBookmarked || kindFilter !== 'all';

  // Auto-expand matching folders when filters/search activate, while STILL allowing manual collapse!
  useEffect(() => {
    if (!autoExpandActive) return;
    const next: Record<string, boolean> = {};
    for (const k of collectAllFolderKeys(folderTree)) next[k] = true;
    setExpandedFolders(next);
  }, [autoExpandActive, folderTree]);

  const toggleFolder = (key: string) => {
    setExpandedFolders((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const expandAll = () => {
    const next: Record<string, boolean> = {};
    for (const k of collectAllFolderKeys(folderTree)) next[k] = true;
    setExpandedFolders(next);
  };

  const collapseAll = () => {
    // Keep only course roots open so top-level category folders remain neatly visible
    setExpandedFolders({ csci60: true, csci61: true, csci62: true });
  };

  const iconFor = (kind: MaterialIndexEntry['kind']) => {
    switch (kind) {
      case 'slides':
        return <Presentation className="w-4 h-4 text-indigo-400 shrink-0" />;
      case 'code':
        return <FileCode2 className="w-4 h-4 text-amber-400 shrink-0" />;
      case 'image':
        return <ImageIcon className="w-4 h-4 text-emerald-400 shrink-0" />;
      case 'video':
        return <Film className="w-4 h-4 text-rose-400 shrink-0" />;
      default:
        return <FileText className="w-4 h-4 text-slate-400 shrink-0" />;
    }
  };

  const renderFolderNode = (node: FolderNode): React.ReactNode => {
    const isOpen = Boolean(expandedFolders[node.key]);
    const indentPx = node.depth * 14;

    return (
      <div key={node.key}>
        <button
          onClick={() => toggleFolder(node.key)}
          style={{ paddingLeft: `${12 + indentPx}px` }}
          className={`w-full pr-3 py-2 flex items-center justify-between gap-2 text-left transition ${
            node.isCourseRoot
              ? 'bg-slate-950/75 hover:bg-slate-900 border-y border-slate-800/80 font-bold text-indigo-300 text-xs uppercase tracking-wide'
              : 'hover:bg-slate-800/50 text-slate-200 text-xs sm:text-[13px] font-semibold'
          }`}
        >
          <div className="flex items-center gap-1.5 min-w-0">
            {isOpen ? (
              <ChevronDown className="w-3.5 h-3.5 text-slate-400 shrink-0" />
            ) : (
              <ChevronRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />
            )}
            {isOpen ? (
              <FolderOpen
                className={`w-4 h-4 shrink-0 ${
                  node.isCourseRoot ? 'text-indigo-400' : 'text-amber-400'
                }`}
              />
            ) : (
              <Folder
                className={`w-4 h-4 shrink-0 ${
                  node.isCourseRoot ? 'text-indigo-400' : 'text-amber-400/85'
                }`}
              />
            )}
            <span className="truncate">{node.name}</span>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            {node.totalCjk > 0 && !node.isCourseRoot && (
              <span
                className="px-1.5 py-0.5 rounded bg-amber-500/15 text-amber-300 text-[10px] font-mono"
                title={t('该文件夹下 Mike 中文批注总行数', 'Total annotated comment lines in folder')}
              >
                ✨ {node.totalCjk}
              </span>
            )}
            <span className="px-1.5 py-0.5 rounded bg-slate-800 text-slate-400 text-[10px] font-mono">
              {node.totalFiles}
            </span>
          </div>
        </button>

        {isOpen && (
          <div>
            {node.subfolders.map((sub) => renderFolderNode(sub))}
            {node.files.map((entry) => {
              const active = selected?.id === entry.id;
              return (
                <button
                  key={entry.id}
                  onClick={() => setSelected(entry)}
                  style={{ paddingLeft: `${26 + node.depth * 14}px` }}
                  className={`w-full text-left pr-3 py-2 flex items-center justify-between gap-2 transition ${
                    active
                      ? 'bg-indigo-600/20 border-l-2 border-indigo-400 text-white'
                      : 'hover:bg-slate-800/40 text-slate-300'
                  }`}
                >
                  <div className="flex items-center gap-2 min-w-0">
                    {iconFor(entry.kind)}
                    <span className="text-xs sm:text-[13px] truncate">{entry.name}</span>
                  </div>
                  {entry.cjkComments > 0 && (
                    <span className="shrink-0 px-1.5 py-0.5 rounded bg-amber-500/20 text-amber-300 text-[10px] font-mono">
                      {entry.cjkComments} {t('批注', 'notes')}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="max-w-[1440px] mx-auto px-4 sm:px-6 py-6 space-y-5">
      {/* Banner */}
      <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-5 flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-indigo-300 text-xs font-semibold uppercase tracking-wider mb-1">
            <FolderTree className="w-4 h-4" />
            {IS_PUBLIC_BUILD
              ? t('100% Mike 原创资产公开馆 · 版权无忧', '100% Mike’s Original Work · Public-Safe Showcase')
              : t('100% 原文件夹目录还原 · 只读保留零改动', '100% Original Folder Hierarchy · Read-Only')}
          </div>
          <h1 className="text-xl md:text-2xl font-bold text-white">
            {IS_PUBLIC_BUILD
              ? t('Mike 原创源码、手绘图与项目档案馆', 'Mike’s Original Code, Diagrams & Projects')
              : t('CSCI 60 / 61 / 62 完整原始档案库', 'CSCI 60 / 61 / 62 Complete Source Archive')}
          </h1>
          <p className="text-sm text-slate-400 mt-1">
            {IS_PUBLIC_BUILD
              ? t('精选收录 Mike 本人原创的', 'Curated collection of Mike’s own')
              : t('按原始目录层级收录全部', 'Organized by original folders —')}{' '}
            <span className="text-slate-100 font-semibold">{materialsData.stats.totalFiles}</span>{' '}
            {IS_PUBLIC_BUILD
              ? t('份学习源码、手绘内存/B-Tree 图、Qt 项目与 Notebook（含', 'annotated code files, hand-drawn diagrams, Qt apps & ML notebooks (')
              : t('份可浏览文件（含 Qt 项目与 GitHub 补全 Lab/Quiz）与', 'viewable files (incl. Qt projects & GitHub Labs/Quizzes) &')}{' '}
            <span className="text-amber-300 font-semibold">
              {materialsData.stats.totalCjkCommentLines.toLocaleString()}
            </span>{' '}
            {t('行 Mike 中文批注）。', 'lines of Mike’s annotated study comments).')}
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {(['all', 'csci60', 'csci61', 'csci62'] as const).map((c) => (
            <button
              key={c}
              onClick={() => setCourseFilter(c)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition ${
                courseFilter === c
                  ? 'bg-indigo-600 border-indigo-400 text-white'
                  : 'bg-slate-800/80 border-slate-700 text-slate-300 hover:bg-slate-700'
              }`}
            >
              {c === 'all'
                ? `${t('全部', 'All')} (${materialsData.stats.totalFiles})`
                : `${c.toUpperCase()} (${materialsData.stats.byCourse[c] ?? 0})`}
            </button>
          ))}
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap items-center gap-2.5">
        <div className="relative flex-1 min-w-[240px]">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t(
              '搜索文件名、目录、主题（例如 Lab 7、B-Tree、buffer、SocialNetworkWindow）...',
              'Search filename, folder, or topic (e.g. Lab 7, B-Tree, buffer, SocialNetworkWindow)...'
            )}
            className="w-full pl-10 pr-4 py-2 rounded-xl bg-slate-900 border border-slate-700 text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-indigo-500"
          />
        </div>

        <select
          value={kindFilter}
          onChange={(e) => setKindFilter(e.target.value)}
          className="px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-sm text-slate-200 focus:outline-none focus:border-indigo-500"
        >
          {Object.entries(kindLabels).map(([k, label]) => (
            <option key={k} value={k}>
              {label}
            </option>
          ))}
        </select>

        <button
          onClick={() => setOnlyMikeNotes((v) => !v)}
          className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold border transition ${
            onlyMikeNotes
              ? 'bg-amber-500/20 border-amber-400/60 text-amber-200'
              : 'bg-slate-900 border-slate-700 text-slate-300 hover:bg-slate-800'
          }`}
        >
          <Sparkles className="w-3.5 h-3.5" />
          {t('只看含 Mike 中文批注', 'Annotated Only')}
        </button>

        <button
          onClick={() => setOnlyBookmarked((v) => !v)}
          className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold border transition ${
            onlyBookmarked
              ? 'bg-indigo-500/20 border-indigo-400/60 text-indigo-200'
              : 'bg-slate-900 border-slate-700 text-slate-300 hover:bg-slate-800'
          }`}
        >
          <Star className="w-3.5 h-3.5" />
          {t('我的收藏', 'Bookmarks')} ({progress.bookmarkedMaterials.length})
        </button>

        {/* View Mode Toggle: Folder Tree vs Flat List */}
        <div className="flex items-center rounded-xl border border-slate-700 overflow-hidden bg-slate-900">
          <button
            onClick={() => setViewMode('tree')}
            className={`flex items-center gap-1 px-2.5 py-2 text-xs font-semibold transition ${
              viewMode === 'tree' ? 'bg-indigo-600 text-white' : 'text-slate-300 hover:bg-slate-800'
            }`}
            title={t('按原始文件夹层级浏览', 'Browse by Folder Tree')}
          >
            <FolderTree className="w-3.5 h-3.5" />
            {t('文件夹树', 'Folders')}
          </button>
          <button
            onClick={() => setViewMode('flat')}
            className={`flex items-center gap-1 px-2.5 py-2 text-xs font-semibold transition ${
              viewMode === 'flat' ? 'bg-indigo-600 text-white' : 'text-slate-300 hover:bg-slate-800'
            }`}
            title={t('平铺列表浏览', 'Flat File List')}
          >
            <List className="w-3.5 h-3.5" />
            {t('平铺', 'Flat')}
          </button>
        </div>
      </div>

      {/* Main Split View */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* Left Folder Tree / File List */}
        <div className="lg:col-span-5 bg-slate-900/75 border border-slate-800 rounded-2xl overflow-hidden flex flex-col h-[78vh]">
          <div className="px-4 py-2.5 bg-slate-950/70 border-b border-slate-800 text-xs text-slate-400 flex items-center justify-between gap-2">
            <span>
              {t(`共 ${filtered.length} 个文件`, `${filtered.length} files`)}
            </span>
            {viewMode === 'tree' && (
              <div className="flex items-center gap-1.5">
                <button
                  onClick={expandAll}
                  className="px-2 py-0.5 rounded bg-slate-800 hover:bg-slate-700 text-[11px] text-slate-300 transition"
                >
                  {t('全部展开', 'Expand All')}
                </button>
                <button
                  onClick={collapseAll}
                  className="px-2 py-0.5 rounded bg-slate-800 hover:bg-slate-700 text-[11px] text-slate-300 transition"
                >
                  {t('折叠子目录', 'Collapse')}
                </button>
              </div>
            )}
          </div>

          <div className="flex-1 overflow-y-auto">
            {filtered.length === 0 ? (
              <div className="p-8 text-center text-sm text-slate-500">
                {t('没有找到匹配的原始资料。', 'No matching files found.')}
              </div>
            ) : viewMode === 'tree' ? (
              <div className="py-1">{folderTree.map((root) => renderFolderNode(root))}</div>
            ) : (
              <div className="divide-y divide-slate-800/70">
                {filtered.slice(0, 300).map((entry) => {
                  const active = selected?.id === entry.id;
                  return (
                    <button
                      key={entry.id}
                      onClick={() => setSelected(entry)}
                      className={`w-full text-left px-4 py-3 flex items-start gap-3 transition ${
                        active ? 'bg-indigo-600/20 border-l-2 border-indigo-400' : 'hover:bg-slate-800/50'
                      }`}
                    >
                      <div className="mt-0.5">{iconFor(entry.kind)}</div>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-medium text-slate-100 truncate">
                            {entry.name}
                          </span>
                          {entry.cjkComments > 0 && (
                            <span className="shrink-0 px-1.5 py-0.5 rounded bg-amber-500/20 text-amber-300 text-[10px] font-mono">
                              {entry.cjkComments} {t('批注', 'notes')}
                            </span>
                          )}
                        </div>
                        <div className="text-[11px] text-slate-500 font-mono truncate mt-0.5">
                          {entry.course.toUpperCase()} / {entry.folder}
                        </div>
                      </div>
                    </button>
                  );
                })}
                {filtered.length > 300 && (
                  <div className="p-4 text-center text-xs text-slate-500">
                    {t('平铺模式仅展示前 300 项，建议切换「文件夹树」浏览全部目录。', 'Flat mode shows first 300 items; switch to Folders view to browse all.')}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Right Preview */}
        <div className="lg:col-span-7">
          {selected ? (
            <MaterialViewer materialPath={selected.path} title={selected.name} />
          ) : (
            <div className="h-[78vh] rounded-2xl border border-slate-800 bg-slate-900/50 flex items-center justify-center text-slate-500">
              {t('从左侧文件夹选择任意文件实时预览', 'Select any file on the left to preview')}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
