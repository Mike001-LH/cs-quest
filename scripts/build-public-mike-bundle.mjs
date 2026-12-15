import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const projectRoot = path.resolve(__dirname, '..');
const materialsRoot = path.resolve(projectRoot, '..');
const fullIndexFile = path.resolve(projectRoot, 'src/data/materialsIndex.json');
const outPublicDir = path.resolve(projectRoot, 'public/mike-files');
const outIndexFile = path.resolve(projectRoot, 'src/data/mikePublicIndex.json');

/**
 * Automatically includes ALL of Mike's own code, notes, homeworks, personal practices,
 * Qt projects, GitHub Labs, and hand-drawn diagrams while STRICTLY excluding:
 * - Professor slides, PDFs, PPT/PPTX, videos, textbooks, DOCX specs
 * - Professor starter code folders (`professor code/`, `csci62/code/`, `课件/`, `Annotated Slides/`, `课本/`)
 * - Build artifacts (`*.dSYM`, huge datasets > 1.5 MB)
 */
const EXCLUDE_EXTS = new Set(['.pdf', '.pptx', '.ppt', '.mp4', '.mov', '.docx']);
const EXCLUDE_PATH_PATTERNS = [
  /\/课件(\/|$)/i,
  /^课件(\/|$)/i,
  /annotated slides/i,
  /课本/i,
  /professor code/i,
  /^csci62\/slides/i,
  /^csci62\/code\//i,
  /\/pop quizes\//i,
  /problem\d+\.dsym/i,
  // Recruiter-clean portfolio filter: exclude AI-generated drafts, scratch copies & rough folder names from public bundle
  /gpt|claude|人机|乱弄|失败尝试|妈妈|未命名|应该还是|untitled|旧版|副本|suprise/i,
];

const TEXT_EXTS = new Set(['.cpp', '.h', '.template', '.py', '.ipynb', '.txt', '.csv', '.ui', '.pro', '.yml']);

const utf8Strict = new TextDecoder('utf-8', { fatal: true });
const gb18030 = new TextDecoder('gb18030');
const utf16le = new TextDecoder('utf-16le');
const utf16be = new TextDecoder('utf-16be');

function decodeTextSmart(buf) {
  if (buf.length >= 2 && buf[0] === 0xff && buf[1] === 0xfe) {
    return { text: utf16le.decode(buf.subarray(2)), isBinary: false };
  }
  if (buf.length >= 2 && buf[0] === 0xfe && buf[1] === 0xff) {
    return { text: utf16be.decode(buf.subarray(2)), isBinary: false };
  }
  if (buf.length >= 3 && buf[0] === 0xef && buf[1] === 0xbb && buf[2] === 0xbf) {
    try {
      return { text: utf8Strict.decode(buf.subarray(3)), isBinary: false };
    } catch {
      // fall through
    }
  }
  // Detect binary payload files (e.g. HW7 attack.txt with null bytes) -> clean Hex Dump text
  let nullCount = 0;
  for (let i = 0; i < Math.min(buf.length, 512); i++) {
    if (buf[i] === 0x00) nullCount++;
  }
  if (nullCount > 0) {
    const hexLines = ['// [Binary Payload Hex Dump — raw bytes preserved untouched]'];
    for (let offset = 0; offset < buf.length; offset += 16) {
      const slice = buf.subarray(offset, offset + 16);
      const hex = [...slice].map((b) => b.toString(16).padStart(2, '0').toUpperCase()).join(' ');
      const ascii = [...slice].map((b) => (b >= 32 && b <= 126 ? String.fromCharCode(b) : '.')).join('');
      hexLines.push(`${offset.toString(16).padStart(4, '0')}:  ${hex.padEnd(47, ' ')}  |${ascii}|`);
    }
    return { text: hexLines.join('\n'), isBinary: true };
  }
  try {
    return { text: utf8Strict.decode(buf), isBinary: false };
  } catch {
    return { text: gb18030.decode(buf), isBinary: false };
  }
}

function sanitizePublicCopy(text) {
  return text
    .replace(/Sara\s+Krehbiel/gi, 'Course Instructor')
    .replace(/Krehbiel/gi, 'Course Instructor')
    .replace(/Shubha\s+Ghosh|Ghosh/gi, 'Course Instructor')
    .replace(/Natalie\s+Linnell|nlinnell|Linnell/gi, 'Course Instructor')
    .replace(/Nicholas\s+Tran/gi, 'Course Instructor')
    .replace(/Santa\s+Clara\s+University/gi, 'University')
    .replace(/\bSCU\b/gi, 'University')
    .replace(/abacadaea/gi, 'course-site');
}

const fullIndex = JSON.parse(fs.readFileSync(fullIndexFile, 'utf8'));

// Clean & rebuild public/mike-files/
fs.rmSync(outPublicDir, { recursive: true, force: true });
fs.mkdirSync(outPublicDir, { recursive: true });

const entries = [];
const publicUrlMap = {};
const stats = { totalFiles: 0, byCourse: { csci60: 0, csci61: 0, csci62: 0 }, totalCjkCommentLines: 0 };
const seqByCourse = { csci60: 0, csci61: 0, csci62: 0 };

for (const e of fullIndex.entries) {
  if (EXCLUDE_EXTS.has(e.ext)) continue;
  if (EXCLUDE_PATH_PATTERNS.some((re) => re.test(e.path) || re.test(e.folder))) continue;
  if (e.size > 1_500_000) continue;

  const fullSrc = path.join(materialsRoot, e.path);
  if (!fs.existsSync(fullSrc)) continue;

  seqByCourse[e.course] = (seqByCourse[e.course] ?? 0) + 1;
  const seq = String(seqByCourse[e.course]).padStart(3, '0');
  const safeFile = `f${seq}${e.ext || '.txt'}`;
  const relPublic = `${e.course}/${safeFile}`;
  const destPath = path.join(outPublicDir, relPublic);
  fs.mkdirSync(path.dirname(destPath), { recursive: true });

  let size = e.size;
  let cjkComments = 0;

  if (TEXT_EXTS.has(e.ext)) {
    const rawBuf = fs.readFileSync(fullSrc);
    const decoded = decodeTextSmart(rawBuf);
    const cleaned = sanitizePublicCopy(decoded.text);
    fs.writeFileSync(destPath, cleaned, 'utf-8');
    size = Buffer.byteLength(cleaned, 'utf-8');
    if (['.cpp', '.h', '.template', '.py'].includes(e.ext)) {
      for (const line of cleaned.split(/\r?\n/)) {
        if (/[\u4e00-\u9fff]/.test(line)) cjkComments++;
      }
    }
  } else {
    fs.copyFileSync(fullSrc, destPath);
    size = fs.statSync(destPath).size;
  }

  const publicUrl = `/mike-files/${relPublic}`;
  publicUrlMap[e.path] = publicUrl;
  publicUrlMap[publicUrl] = publicUrl;

  stats.totalFiles++;
  stats.byCourse[e.course] = (stats.byCourse[e.course] ?? 0) + 1;
  stats.totalCjkCommentLines += cjkComments;

  entries.push({
    id: e.id,
    course: e.course,
    name: e.name,
    folder: e.folder,
    path: publicUrl,
    ext: e.ext,
    kind: e.kind,
    size,
    cjkComments,
  });
}

fs.writeFileSync(
  outIndexFile,
  JSON.stringify(
    {
      generatedAt: new Date().toISOString(),
      stats,
      entries,
      publicUrlMap,
    },
    null,
    2
  )
);

console.log(
  `Bundled ALL ${stats.totalFiles} Mike-authored files (${stats.totalCjkCommentLines} annotated lines) -> public/mike-files/ & src/data/mikePublicIndex.json`
);
