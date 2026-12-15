import fs from 'node:fs';
import path from 'node:path';
import type { Plugin, Connect } from 'vite';
import JSZip from 'jszip';

const ALLOWED_ROOTS = [
  'csci60',
  'CSCI61',
  'csci62',
  'cs-quest/extra-qt-projects',
  'cs-quest/github-supplement',
] as const;

const MIME_MAP: Record<string, string> = {
  '.pdf': 'application/pdf',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.gif': 'image/gif',
  '.mp4': 'video/mp4',
  '.mov': 'video/quicktime',
  '.txt': 'text/plain; charset=utf-8',
  '.cpp': 'text/plain; charset=utf-8',
  '.h': 'text/plain; charset=utf-8',
  '.template': 'text/plain; charset=utf-8',
  '.py': 'text/plain; charset=utf-8',
  '.csv': 'text/csv; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.pptx': 'application/vnd.openxmlformats-officedocument.presentationml.presentation',
  '.ppt': 'application/vnd.ms-powerpoint',
  '.docx': 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
};

function resolveSafeMaterialPath(materialsBaseDir: string, relPath: string): string | null {
  if (!relPath || relPath.includes('\0')) return null;
  const normalized = path.posix.normalize(relPath.replace(/\\/g, '/')).replace(/^\/+/, '');
  const matchedRoot = ALLOWED_ROOTS.find(
    (root) => normalized === root || normalized.startsWith(root + '/')
  );
  if (!matchedRoot) {
    return null;
  }
  try {
    const resolvedBase = path.resolve(materialsBaseDir);
    const fullPath = path.resolve(resolvedBase, normalized);
    if (!fs.existsSync(fullPath) || fs.statSync(fullPath).isDirectory()) {
      return null;
    }
    const realRoot = fs.realpathSync(path.resolve(resolvedBase, matchedRoot));
    const realFull = fs.realpathSync(fullPath);
    if (realFull !== realRoot && !realFull.startsWith(realRoot + path.sep)) {
      return null;
    }
    return realFull;
  } catch {
    return null;
  }
}

const utf8Strict = new TextDecoder('utf-8', { fatal: true });
const gb18030Decoder = new TextDecoder('gb18030');
const utf16leDecoder = new TextDecoder('utf-16le');
const utf16beDecoder = new TextDecoder('utf-16be');

function decodeTextBuffer(buf: Buffer): { text: string; encoding: string; isBinaryPayload: boolean } {
  if (buf.length >= 2 && buf[0] === 0xff && buf[1] === 0xfe) {
    return { text: utf16leDecoder.decode(buf.subarray(2)), encoding: 'UTF-16LE', isBinaryPayload: false };
  }
  if (buf.length >= 2 && buf[0] === 0xfe && buf[1] === 0xff) {
    return { text: utf16beDecoder.decode(buf.subarray(2)), encoding: 'UTF-16BE', isBinaryPayload: false };
  }
  if (buf.length >= 3 && buf[0] === 0xef && buf[1] === 0xbb && buf[2] === 0xbf) {
    try {
      return { text: utf8Strict.decode(buf.subarray(3)), encoding: 'UTF-8', isBinaryPayload: false };
    } catch {
      // fall through
    }
  }
  // Detect raw binary payload files (e.g. HW7 attack.txt containing null bytes 0x00)
  let nullCount = 0;
  for (let i = 0; i < Math.min(buf.length, 512); i++) {
    if (buf[i] === 0x00) nullCount++;
  }
  if (nullCount > 0) {
    const hexLines: string[] = ['// [Binary Payload Hex Dump — raw bytes preserved untouched]'];
    for (let offset = 0; offset < buf.length; offset += 16) {
      const slice = buf.subarray(offset, offset + 16);
      const hex = [...slice].map((b) => b.toString(16).padStart(2, '0').toUpperCase()).join(' ');
      const ascii = [...slice].map((b) => (b >= 32 && b <= 126 ? String.fromCharCode(b) : '.')).join('');
      hexLines.push(`${offset.toString(16).padStart(4, '0')}:  ${hex.padEnd(47, ' ')}  |${ascii}|`);
    }
    return { text: hexLines.join('\n'), encoding: 'BINARY-HEX', isBinaryPayload: true };
  }
  try {
    return { text: utf8Strict.decode(buf), encoding: 'UTF-8', isBinaryPayload: false };
  } catch {
    return { text: gb18030Decoder.decode(buf), encoding: 'GB18030', isBinaryPayload: false };
  }
}

function decodeXmlEntities(str: string): string {
  const safeCodePoint = (cp: number, fallback: string) =>
    Number.isInteger(cp) && cp >= 0 && cp <= 0x10ffff ? String.fromCodePoint(cp) : fallback;
  return str
    .replace(/&#x([0-9a-fA-F]+);/g, (m, hex) => safeCodePoint(parseInt(hex, 16), m))
    .replace(/&#(\d+);/g, (m, dec) => safeCodePoint(parseInt(dec, 10), m))
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'")
    .replace(/&amp;/g, '&');
}

async function parsePptx(filePath: string) {
  const buf = fs.readFileSync(filePath);
  const zip = await JSZip.loadAsync(buf);
  const slideNames = Object.keys(zip.files)
    .filter((name) => /^ppt\/slides\/slide\d+\.xml$/.test(name))
    .sort((a, b) => {
      const na = parseInt(a.match(/\d+/)?.[0] ?? '0', 10);
      const nb = parseInt(b.match(/\d+/)?.[0] ?? '0', 10);
      return na - nb;
    });

  const slides: Array<{ index: number; title: string; paragraphs: string[] }> = [];
  for (let i = 0; i < slideNames.length; i++) {
    const xml = await zip.files[slideNames[i]].async('string');
    const paraMatches = xml.match(/<a:p\b[\s\S]*?<\/a:p>/g) ?? [];
    const paragraphs: string[] = [];
    for (const p of paraMatches) {
      const texts = [...p.matchAll(/<a:t>([\s\S]*?)<\/a:t>/g)].map((m) => decodeXmlEntities(m[1]));
      const line = texts.join('').trim();
      if (line) paragraphs.push(line);
    }
    slides.push({
      index: i + 1,
      title: paragraphs[0] ?? `Slide ${i + 1}`,
      paragraphs: paragraphs.slice(1),
    });
  }
  return { type: 'pptx' as const, slides };
}

async function parseDocx(filePath: string) {
  const buf = fs.readFileSync(filePath);
  const zip = await JSZip.loadAsync(buf);
  const docFile = zip.files['word/document.xml'];
  if (!docFile) return { type: 'docx' as const, paragraphs: ['无法解析文档内容'] };
  const xml = await docFile.async('string');
  const paraMatches = xml.match(/<w:p\b[\s\S]*?<\/w:p>/g) ?? [];
  const paragraphs: string[] = [];
  for (const p of paraMatches) {
    const texts = [...p.matchAll(/<w:t[^>]*>([\s\S]*?)<\/w:t>/g)].map((m) => decodeXmlEntities(m[1]));
    const line = texts.join('').trim();
    if (line) paragraphs.push(line);
  }
  return { type: 'docx' as const, paragraphs };
}

function parseIpynb(filePath: string) {
  const raw = JSON.parse(fs.readFileSync(filePath, 'utf-8'));
  const cells = (raw.cells ?? []).map((cell: any, idx: number) => {
    const source = Array.isArray(cell.source) ? cell.source.join('') : String(cell.source ?? '');
    const outputs: string[] = [];
    if (Array.isArray(cell.outputs)) {
      for (const out of cell.outputs) {
        if (out.text) {
          outputs.push(Array.isArray(out.text) ? out.text.join('') : String(out.text));
        } else if (out.data?.['text/plain']) {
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
  return { type: 'ipynb' as const, cells };
}

function createMaterialsMiddleware(materialsBaseDir: string): Connect.NextHandleFunction {
  return async (req, res, next) => {
    const urlStr = req.url ?? '';
    if (!urlStr.startsWith('/api/materials/')) {
      return next();
    }

    try {
      const parsedUrl = new URL(urlStr, 'http://localhost');
      const relPath = parsedUrl.searchParams.get('path') ?? '';
      const fullPath = resolveSafeMaterialPath(materialsBaseDir, relPath);

      if (!fullPath) {
        res.statusCode = 404;
        res.setHeader('Content-Type', 'application/json; charset=utf-8');
        res.end(JSON.stringify({ error: 'File not found or outside allowed course folders', relPath }));
        return;
      }

      if (parsedUrl.pathname === '/api/materials/raw') {
        const ext = path.extname(fullPath).toLowerCase();
        const mime = MIME_MAP[ext] ?? 'application/octet-stream';
        const stat = fs.statSync(fullPath);

        // For text/source files saved in legacy GB18030/GBK on Windows, serve clean UTF-8
        if (['.cpp', '.h', '.template', '.py', '.txt', '.yml', '.pro', '.ui', '.csv', ''].includes(ext) && stat.size < 250_000) {
          const buf = fs.readFileSync(fullPath);
          const decoded = decodeTextBuffer(buf);
          if (!decoded.isBinaryPayload) {
            const outBuf = Buffer.from(decoded.text, 'utf-8');
            res.setHeader('Content-Type', ext === '.csv' ? 'text/csv; charset=utf-8' : 'text/plain; charset=utf-8');
            res.setHeader('Content-Length', String(outBuf.length));
            res.end(outBuf);
            return;
          }
        }

        const range = req.headers.range;
        res.setHeader('X-Content-Type-Options', 'nosniff');
        res.setHeader('Accept-Ranges', 'bytes');
        res.setHeader('Content-Type', mime);

        const attachStream = (stream: fs.ReadStream) => {
          res.on('close', () => {
            if (!stream.destroyed) stream.destroy();
          });
          stream.on('error', () => {
            if (!res.headersSent) {
              res.statusCode = 500;
            }
            if (!res.writableEnded) res.end();
          });
          stream.pipe(res);
        };

        if (range && stat.size > 0) {
          const match = /^bytes=(\d*)-(\d*)$/.exec(range.trim());
          if (!match || (!match[1] && !match[2])) {
            res.statusCode = 416;
            res.setHeader('Content-Range', `bytes */${stat.size}`);
            res.end();
            return;
          }
          let start: number;
          let end: number;
          if (!match[1] && match[2]) {
            const suffix = parseInt(match[2], 10);
            start = Math.max(0, stat.size - suffix);
            end = stat.size - 1;
          } else {
            start = parseInt(match[1], 10);
            end = match[2] ? Math.min(parseInt(match[2], 10), stat.size - 1) : stat.size - 1;
          }
          if (Number.isNaN(start) || Number.isNaN(end) || start < 0 || start > end || start >= stat.size) {
            res.statusCode = 416;
            res.setHeader('Content-Range', `bytes */${stat.size}`);
            res.end();
            return;
          }
          res.statusCode = 206;
          res.setHeader('Content-Range', `bytes ${start}-${end}/${stat.size}`);
          res.setHeader('Content-Length', String(end - start + 1));
          attachStream(fs.createReadStream(fullPath, { start, end }));
        } else {
          res.setHeader('Content-Length', String(stat.size));
          if (stat.size === 0) {
            res.end();
            return;
          }
          attachStream(fs.createReadStream(fullPath));
        }
        return;
      }

      if (parsedUrl.pathname === '/api/materials/parse') {
        const ext = path.extname(fullPath).toLowerCase();
        const rawUrl = `/api/materials/raw?path=${encodeURIComponent(relPath)}`;
        res.setHeader('Content-Type', 'application/json; charset=utf-8');
        res.setHeader('X-Content-Type-Options', 'nosniff');

        if (ext === '.pdf') {
          res.end(JSON.stringify({ type: 'pdf', rawUrl, path: relPath }));
          return;
        }
        if (ext === '.jpg' || ext === '.jpeg' || ext === '.png' || ext === '.gif') {
          res.end(JSON.stringify({ type: 'image', rawUrl, path: relPath }));
          return;
        }
        if (ext === '.mp4' || ext === '.mov') {
          res.end(JSON.stringify({ type: 'video', rawUrl, path: relPath }));
          return;
        }
        if (ext === '.pptx') {
          try {
            const data = await parsePptx(fullPath);
            res.end(JSON.stringify({ ...data, rawUrl, path: relPath }));
          } catch {
            res.end(JSON.stringify({ type: 'unsupported', rawUrl, path: relPath, note: '该 .pptx 文件为空或已损坏，无法在线解析，请点击右上角「原文件」查看。' }));
          }
          return;
        }
        if (ext === '.docx') {
          try {
            if (fs.statSync(fullPath).size === 0) {
              res.end(JSON.stringify({ type: 'unsupported', rawUrl, path: relPath, note: '原文件夹中的此 .docx 为 0 字节空文件（可能原保存时未写入内容）。' }));
              return;
            }
            const data = await parseDocx(fullPath);
            res.end(JSON.stringify({ ...data, rawUrl, path: relPath }));
          } catch {
            res.end(JSON.stringify({ type: 'unsupported', rawUrl, path: relPath, note: '该 .docx 文件格式异常或加密，无法在线提取文本，请点击右上角「原文件」用本地 Word 打开。' }));
          }
          return;
        }
        if (ext === '.ipynb') {
          try {
            const data = parseIpynb(fullPath);
            res.end(JSON.stringify({ ...data, rawUrl, path: relPath }));
          } catch {
            res.end(JSON.stringify({ type: 'unsupported', rawUrl, path: relPath, note: '该 Jupyter Notebook JSON 格式异常，请点击右上角「原文件」查看。' }));
          }
          return;
        }
        if (
          ['.cpp', '.h', '.template', '.py', '.txt', '.yml', '.pro', '.ui', '.csv', ''].includes(ext) &&
          fs.statSync(fullPath).size < 250_000
        ) {
          const buf = fs.readFileSync(fullPath);
          const { text: content, encoding } = decodeTextBuffer(buf);
          const lines = content.split(/\r?\n/);
          const cjkLines: number[] = [];
          lines.forEach((line, idx) => {
            if (/[\u4e00-\u9fff]/.test(line)) {
              cjkLines.push(idx + 1);
            }
          });
          const langMap: Record<string, string> = {
            '.cpp': 'cpp',
            '.h': 'cpp',
            '.template': 'cpp',
            '.py': 'python',
            '.csv': 'csv',
            '.yml': 'yaml',
            '.ui': 'xml',
          };
          res.end(
            JSON.stringify({
              type: 'code',
              language: langMap[ext] ?? 'text',
              encoding,
              content,
              cjkLines,
              rawUrl,
              path: relPath,
            })
          );
          return;
        }
        res.end(
          JSON.stringify({
            type: 'unsupported',
            ext,
            rawUrl,
            path: relPath,
            note: '此文件为二进制或旧版格式，点击上方按钮可直接下载或用本地应用打开原文件。',
          })
        );
        return;
      }

      next();
    } catch (err: any) {
      if (!res.headersSent) {
        res.statusCode = 500;
        res.setHeader('Content-Type', 'application/json; charset=utf-8');
        res.end(JSON.stringify({ error: err?.message ?? 'Internal materials server error' }));
      }
    }
  };
}

export function materialsBridgePlugin(materialsBaseDir: string): Plugin {
  return {
    name: 'cs-quest-materials-bridge',
    configureServer(server) {
      server.middlewares.use(createMaterialsMiddleware(materialsBaseDir));
    },
    configurePreviewServer(server) {
      server.middlewares.use(createMaterialsMiddleware(materialsBaseDir));
    },
  };
}
