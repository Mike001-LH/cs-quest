import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const projectRoot = path.resolve(__dirname, '..');
const materialsRoot = path.resolve(projectRoot, '..');
const outFile = path.resolve(projectRoot, 'src/data/materialsIndex.json');

const COURSES = [
  { id: 'csci60', folder: 'csci60', label: 'CSCI 60', subtitle: 'C++ OOP & 内存底层' },
  { id: 'csci60', folder: 'cs-quest/github-supplement/csci60', label: 'CSCI 60 GitHub', subtitle: 'GitHub 补全 Lab 6–10 与 Quiz' },
  { id: 'csci61', folder: 'CSCI61', label: 'CSCI 61', subtitle: '数据结构与算法' },
  { id: 'csci61', folder: 'cs-quest/github-supplement/csci61', label: 'CSCI 61 GitHub', subtitle: 'GitHub 补全 HW04 排序手算笔记' },
  { id: 'csci62', folder: 'csci62', label: 'CSCI 62', subtitle: '系统工程、AI 与安全' },
  { id: 'csci62', folder: 'cs-quest/extra-qt-projects', label: 'CSCI 62 Qt', subtitle: '独立 Qt 项目补全' },
];

const VIEWABLE_EXTS = new Set([
  '.pdf', '.pptx', '.ppt', '.docx', '.cpp', '.h', '.template', '.py', '.ipynb',
  '.txt', '.jpg', '.jpeg', '.png', '.mp4', '.mov', '.csv', '.ui', '.pro', '.yml',
]);

function classify(relPath, ext) {
  const lower = relPath.toLowerCase();
  if (ext === '.mp4' || ext === '.mov') return 'video';
  if (ext === '.jpg' || ext === '.jpeg' || ext === '.png') return 'image';
  if (ext === '.pptx' || ext === '.ppt') return 'slides';
  if (ext === '.pdf') {
    if (lower.includes('slide') || lower.includes('lec') || lower.includes('review') || lower.includes('annotated')) {
      return 'slides';
    }
    return 'doc';
  }
  if (ext === '.docx' || ext === '.txt') return 'doc';
  if (['.cpp', '.h', '.template', '.py', '.ipynb', '.ui', '.pro', '.yml'].includes(ext)) return 'code';
  return 'other';
}

const utf8Strict = new TextDecoder('utf-8', { fatal: true });
const gb18030 = new TextDecoder('gb18030');

function readTextSmart(fullPath) {
  const buf = fs.readFileSync(fullPath);
  if (buf.length >= 2 && buf[0] === 0xff && buf[1] === 0xfe) {
    return new TextDecoder('utf-16le').decode(buf.subarray(2));
  }
  try {
    return utf8Strict.decode(buf);
  } catch {
    return gb18030.decode(buf);
  }
}

function countCjkComments(fullPath, ext, size) {
  if (!['.cpp', '.h', '.template', '.py'].includes(ext) || size > 200_000) return 0;
  try {
    const text = readTextSmart(fullPath);
    let count = 0;
    for (const line of text.split(/\r?\n/)) {
      if (/[\u4e00-\u9fff]/.test(line)) {
        count++;
      }
    }
    return count;
  } catch {
    return 0;
  }
}

const entries = [];
const stats = { totalFiles: 0, byCourse: {}, totalCjkCommentLines: 0 };

for (const course of COURSES) {
  const dir = path.join(materialsRoot, course.folder);
  let courseCount = 0;

  function walk(current) {
    const items = fs.readdirSync(current, { withFileTypes: true }).sort((a, b) => a.name.localeCompare(b.name));
    for (const item of items) {
      if (item.name.startsWith('.') || item.name.startsWith('~$') || item.name === '__MACOSX') continue;
      const full = path.join(current, item.name);
      if (item.isDirectory()) {
        walk(full);
      } else {
        const ext = path.extname(item.name).toLowerCase();
        if (!VIEWABLE_EXTS.has(ext)) continue;
        const st = fs.statSync(full);
        const relInsideCourse = path.relative(dir, full).split(path.sep).join('/');
        const materialPath = `${course.folder}/${relInsideCourse}`;
        const cjkComments = countCjkComments(full, ext, st.size);
        stats.totalCjkCommentLines += cjkComments;
        courseCount++;
        entries.push({
          id: `${course.id}:${relInsideCourse}`,
          course: course.id,
          name: item.name,
          folder: path.posix.dirname(relInsideCourse),
          path: materialPath,
          ext,
          kind: classify(relInsideCourse, ext),
          size: st.size,
          cjkComments,
        });
      }
    }
  }

  if (fs.existsSync(dir)) {
    walk(dir);
  }
  stats.byCourse[course.id] = (stats.byCourse[course.id] ?? 0) + courseCount;
  stats.totalFiles += courseCount;
}

fs.mkdirSync(path.dirname(outFile), { recursive: true });
fs.writeFileSync(outFile, JSON.stringify({ generatedAt: new Date().toISOString(), stats, entries }, null, 2));
console.log(`Indexed ${stats.totalFiles} viewable files (${stats.totalCjkCommentLines} Mike CJK comment lines) -> ${outFile}`);
