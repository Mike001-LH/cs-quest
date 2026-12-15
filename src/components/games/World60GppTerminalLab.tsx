import React, { useRef, useState } from 'react';
import { BookOpen, CheckCircle2, Keyboard, Play, RotateCcw, Terminal } from 'lucide-react';
import { useProgress } from '../../store/progress';
import { useLang } from '../../store/language';
import { usePlatform } from '../../store/platform';

interface TerminalMission {
  id: string;
  courseTag: string;
  titleZh: string;
  titleEn: string;
  files: string[];
  promptZh: string;
  promptEn: string;
  chips: string[];
  solution: string;
  validate: (
    raw: string,
    isEn: boolean
  ) => { ok: boolean; output: string[]; feedback: string };
}

const MISSIONS: TerminalMission[] = [
  {
    id: 'm1',
    courseTag: 'CSCI 60 · Lab 1',
    titleZh: '任务 1：单文件 C++11 编译与指定输出名',
    titleEn: 'Mission 1: Single-File C++11 Compile & Output Name',
    files: ['hello.cpp'],
    promptZh:
      '用 g++ 启用 C++11 标准编译 hello.cpp，并把生成的可执行文件命名为 hello（使用 -std=c++11 和 -o）。',
    promptEn:
      'Compile hello.cpp with g++ using C++11 standard (-std=c++11) and name the output executable hello (-o hello).',
    chips: ['g++', '-std=c++11', '-Wall', 'hello.cpp', '-o', 'hello'],
    solution: 'g++ -std=c++11 hello.cpp -o hello',
    validate: (raw, en) => {
      const cmd = raw.trim();
      if (!cmd.startsWith('g++') && !cmd.startsWith('clang++')) {
        return {
          ok: false,
          output: [`zsh: command not found or not invoking g++: ${cmd}`],
          feedback: en
            ? 'Start your command with g++ to invoke the GNU C++ compiler.'
            : '请以 g++ 开头调用 C++ 编译器！',
        };
      }
      if (!cmd.includes('hello.cpp')) {
        return {
          ok: false,
          output: ['g++: fatal error: no input files', 'compilation terminated.'],
          feedback: en ? 'You forgot to pass hello.cpp!' : '漏掉了源文件 hello.cpp！',
        };
      }
      if (!/-std=c\+\+(11|14|17|20)/.test(cmd)) {
        return {
          ok: false,
          output: [
            'hello.cpp:4:15: warning: range-based for loop is a C++11 extension [-Wc++11-extensions]',
          ],
          feedback: en
            ? 'CSCI 60 requires -std=c++11 (or newer) so modern syntax like range-for and nullptr compiles cleanly!'
            : 'CSCI 60 要求加上 -std=c++11，这样 nullptr 和 range-for 才不会报错！',
        };
      }
      if (!/-o\s+hello\b/.test(cmd)) {
        return {
          ok: false,
          output: ['Compiled -> ./a.out (default executable name)'],
          feedback: en
            ? 'That compiled to default a.out! Add "-o hello" to name the binary hello.'
            : '这样默认生成的是 a.out，请加上 -o hello 来指定可执行文件名！',
        };
      }
      return {
        ok: true,
        output: [
          '$ ' + cmd,
          '✓ Compilation succeeded -> created executable: ./hello',
          '$ ./hello',
          'Hello, CSCI 60!',
        ],
        feedback: en
          ? 'Awesome! Remember on macOS/Linux you run local executables with ./hello (the ./ means current directory).'
          : '完美编译！记住在 macOS/Linux 终端运行当前目录的程序必须加 ./（如 ./hello）！',
      };
    },
  },
  {
    id: 'm2',
    courseTag: 'CSCI 60 · Lec 5–6',
    titleZh: '任务 2：三文件分离联合编译（绝不把 .h 传给 g++！）',
    titleEn: 'Mission 2: Multi-File Compilation (Never Pass .h to g++!)',
    files: ['duration.h', 'duration.cpp', 'driver.cpp'],
    promptZh:
      '当前目录有 duration.h、duration.cpp 和 driver.cpp。请开启所有警告（-Wall）联合编译生成 dur_test！',
    promptEn:
      'Directory contains duration.h, duration.cpp, and driver.cpp. Compile with -Wall into executable dur_test!',
    chips: ['g++', '-std=c++11', '-Wall', 'duration.cpp', 'driver.cpp', 'duration.h', '-o', 'dur_test'],
    solution: 'g++ -std=c++11 -Wall duration.cpp driver.cpp -o dur_test',
    validate: (raw, en) => {
      const cmd = raw.trim();
      if (!/^(g\+\+|clang\+\+)\b/.test(cmd)) {
        return {
          ok: false,
          output: [`zsh: command not found or not invoking g++: ${cmd}`],
          feedback: en ? 'Start your command with g++!' : '请以 g++ 开头调用编译器！',
        };
      }
      if (/\bduration\.h\b/.test(cmd)) {
        return {
          ok: false,
          output: [
            'clang/g++: warning: duration.h is a header file -> created unwanted duration.h.gch precompiled header!',
          ],
          feedback: en
            ? 'Classic CSCI 60 trap! NEVER pass .h files to g++ on the command line — .cpp files already pull them in via #include "duration.h".'
            : '经典 CSCI 60 陷阱！永远不要把 .h 头文件传给 g++（.cpp 里已经 #include 了它），否则会生成讨厌的 .gch 预编译头！',
        };
      }
      if (!/\bduration\.cpp\b/.test(cmd) || !/\bdriver\.cpp\b/.test(cmd)) {
        return {
          ok: false,
          output: [
            'Undefined symbols for architecture arm64:',
            '  "Duration::Duration(int, int)", referenced from: _main in driver.o',
            'ld: symbol(s) not found for architecture arm64',
            'clang: error: linker command failed with exit code 1',
          ],
          feedback: en
            ? 'Linker Error! Every .cpp implementation file must be compiled and linked together.'
            : '触发链接错误（Linker Error）！必须把 duration.cpp 和 driver.cpp 一起传给 g++ 才能找到类实现体！',
        };
      }
      if (!/(?:^|\s)-Wall(?:\s|$)/.test(cmd)) {
        return {
          ok: false,
          output: ['Compiled, but compiler warnings were suppressed.'],
          feedback: en
            ? 'Add -Wall to enable all compiler warnings — clean -Wall builds catch subtle bugs early!'
            : '别忘了加上 -Wall 开启全部编译器警告，能帮你提前抓出未初始化变量等隐蔽 Bug！',
        };
      }
      if (!/(?:^|\s)-o\s+dur_test(?:\s|$)/.test(cmd)) {
        return {
          ok: false,
          output: ['Compiled -> ./a.out (default executable name)'],
          feedback: en
            ? 'Add "-o dur_test" to name the output executable dur_test!'
            : '请加上 -o dur_test 指定生成的可执行文件名！',
        };
      }
      return {
        ok: true,
        output: [
          '$ ' + cmd,
          '✓ Compiled duration.cpp & driver.cpp with 0 warnings -> ./dur_test',
          '$ ./dur_test',
          '1 hr, 45 mins + 0 hr, 30 mins = 2 hrs, 15 mins',
        ],
        feedback: en
          ? 'Spot on! Only .cpp files go to g++; headers are included automatically.'
          : '满分！三文件分离铁律：只编译 .cpp，不把 .h 放命令行，常驻 -Wall！',
      };
    },
  },
  {
    id: 'm3',
    courseTag: 'CSCI 62 · MiniLab 3',
    titleZh: '任务 3：增量编译只生成目标文件（-c → .o）',
    titleEn: 'Mission 3: Separate Compilation to Object File (-c → .o)',
    files: ['user.h', 'user.cpp', 'network.o', 'main.o'],
    promptZh:
      '你只改了 user.cpp，想配合 Makefile 只把它编译成目标文件 user.o 而不立刻链接（使用 -c）。',
    promptEn:
      'You edited only user.cpp. Compile it into an object file user.o WITHOUT linking (using -c) for incremental Makefile builds.',
    chips: ['g++', '-std=c++11', '-Wall', '-c', 'user.cpp', '-o', 'user.o'],
    solution: 'g++ -std=c++11 -Wall -c user.cpp',
    validate: (raw, en) => {
      const cmd = raw.trim();
      if (!/^(g\+\+|clang\+\+)\b/.test(cmd)) {
        return {
          ok: false,
          output: [`zsh: command not found or not invoking g++: ${cmd}`],
          feedback: en ? 'Start your command with g++!' : '请以 g++ 开头调用编译器！',
        };
      }
      if (/\buser\.h\b/.test(cmd)) {
        return {
          ok: false,
          output: ['warning: user.h is a header file — do not pass .h files to g++!'],
          feedback: en ? 'Do not pass user.h to g++; pass user.cpp only!' : '不要把 user.h 传给 g++，只编译 user.cpp！',
        };
      }
      if (!/(?:^|\s)-c(?:\s|$)/.test(cmd)) {
        return {
          ok: false,
          output: [
            'Undefined symbols for architecture arm64: "_main"',
            'ld: symbol(s) not found (tried to link without main()!)',
          ],
          feedback: en
            ? 'Without -c, g++ tries to link a full executable and crashes looking for main()! Add -c to stop after compiling to user.o.'
            : '不加 -c 时 g++ 会试图直接链接成完整程序，结果因为 user.cpp 里没有 main() 而报错！加上 -c 只生成 user.o！',
        };
      }
      if (!/\buser\.cpp\b/.test(cmd)) {
        return {
          ok: false,
          output: ['g++: fatal error: no input files'],
          feedback: en ? 'Include user.cpp as the input file.' : '请指定编译 user.cpp！',
        };
      }
      return {
        ok: true,
        output: [
          '$ ' + cmd,
          '✓ Generated object file: user.o (main.o and network.o untouched!)',
          'Next link step: g++ main.o network.o user.o -o social_network',
        ],
        feedback: en
          ? 'Exactly how Makefiles achieve fast incremental builds! Only changed .cpp files recompile to .o.'
          : '这就是 Makefile 增量编译的底层核心：只重编改动的 .cpp → .o，最后统一链接！',
      };
    },
  },
  {
    id: 'm4',
    courseTag: 'CSCI 62 · HW1',
    titleZh: '任务 4：运行程序并传入命令行参数（argc / argv）',
    titleEn: 'Mission 4: Run Executable with Command-Line Args (argc / argv)',
    files: ['social_network', 'users.txt', 'posts.txt'],
    promptZh:
      '运行当前目录的 ./social_network，并依次把 users.txt 和 posts.txt 作为命令行参数传入！',
    promptEn:
      'Run ./social_network from the current directory, passing users.txt and posts.txt as command-line arguments!',
    chips: ['./social_network', 'social_network', 'users.txt', 'posts.txt'],
    solution: './social_network users.txt posts.txt',
    validate: (raw, en) => {
      const cmd = raw.trim();
      if (cmd.startsWith('social_network')) {
        return {
          ok: false,
          output: ['zsh: command not found: social_network'],
          feedback: en
            ? 'Unix does not search the current folder in $PATH for security — prefix it with ./social_network!'
            : 'macOS/Linux 出于安全默认不搜索当前目录，必须写 ./social_network！',
        };
      }
      if (!/^\.\/social_network\s+users\.txt\s+posts\.txt$/.test(cmd)) {
        return {
          ok: false,
          output: ['Usage: ./social_network <users_file> <posts_file>'],
          feedback: en
            ? 'Pass users.txt FIRST and posts.txt SECOND: ./social_network users.txt posts.txt'
            : '请严格按顺序传入：./social_network users.txt posts.txt（users.txt 在前、posts.txt 在后）！',
        };
      }
      return {
        ok: true,
        output: [
          '$ ' + cmd,
          'argc = 3',
          '  argv[0] = "./social_network"',
          '  argv[1] = "users.txt"  -> Loaded 148 users (0: Aled Montes...)',
          '  argv[2] = "posts.txt"  -> Loaded 409 posts',
        ],
        feedback: en
          ? 'Look at argc = 3: argv[0] is always the program path itself, followed by your arguments!'
          : '看清楚啦：argc = 3，因为 argv[0] 永远是程序自身路径，argv[1] 和 argv[2] 才是你传入的文件名！',
      };
    },
  },
  {
    id: 'm5',
    courseTag: 'CSCI 62 · Debugger MiniLab',
    titleZh: '任务 5：带调试符号编译（-g）以供 lldb / gdb 调试',
    titleEn: 'Mission 5: Compile with Debug Symbols (-g) for lldb / gdb',
    files: ['memory.cpp'],
    promptZh:
      '用 g++ 编译 memory.cpp 生成 mem，并且必须附带 -g 参数，这样 lldb 才能查看源码行号、变量名和栈地址！',
    promptEn:
      'Compile memory.cpp into mem with debug symbols (-g) so lldb/gdb can inspect source lines, variables, and stack addresses!',
    chips: ['g++', '-g', '-std=c++11', 'memory.cpp', '-o', 'mem'],
    solution: 'g++ -g memory.cpp -o mem',
    validate: (raw, en) => {
      const cmd = raw.trim();
      if (!/^(g\+\+|clang\+\+)\b/.test(cmd)) {
        return {
          ok: false,
          output: [`zsh: command not found or not invoking g++: ${cmd}`],
          feedback: en ? 'Start your command with g++!' : '请以 g++ 开头调用编译器！',
        };
      }
      if (!/(?:^|\s)-g(?:\s|$)/.test(cmd)) {
        return {
          ok: false,
          output: [
            '(lldb) b main -> Warning: no debug symbols in executable (-g missing!)',
            '(lldb) p &password -> error: use of undeclared identifier password',
          ],
          feedback: en
            ? 'Without -g, debug info is stripped and lldb cannot map addresses back to C++ variable names!'
            : '忘了加 -g！不带调试符号时，lldb 根本看不到你的变量名 password 和代码行号！',
        };
      }
      if (!/\bmemory\.cpp\b/.test(cmd)) {
        return {
          ok: false,
          output: ['g++: fatal error: no input files'],
          feedback: en ? 'Pass memory.cpp to g++.' : '请传入 memory.cpp！',
        };
      }
      if (!/(?:^|\s)-o\s+mem(?:\s|$)/.test(cmd)) {
        return {
          ok: false,
          output: ['Compiled with -g -> ./a.out (default executable name)'],
          feedback: en ? 'Add "-o mem" to name the output binary mem!' : '请加上 -o mem 指定输出可执行文件名为 mem！',
        };
      }
      return {
        ok: true,
        output: [
          '$ ' + cmd,
          '✓ Built ./mem with DWARF debug symbols (.dSYM)',
          '(lldb) b main -> Breakpoint 1 set at memory.cpp:12',
          '(lldb) p &password -> (char (*)[16]) 0x000000016fdff3a0',
        ],
        feedback: en
          ? 'Now lldb can inspect stack frames with x/24xb and locate granted() — just like Mike did in HW7!'
          : '成功生成 DWARF 调试符号！现在 lldb 就可以用 p &password 和 x/24xb 透视栈内存了！',
      };
    },
  },
  {
    id: 'm6',
    courseTag: 'CSCI 62 · HW7 Security',
    titleZh: '任务 6：Shell 输入输出重定向（< 与 > 构造二进制攻击包）',
    titleEn: 'Mission 6: Shell I/O Redirection (< and > for Binary Payloads)',
    files: ['hex2raw', 'bytes3.txt', 'problem3'],
    promptZh:
      '还原 Mike HW7 笔记：用 < 把 bytes3.txt 喂给 ./hex2raw，并用 > 把转换后的原始二进制输出保存为 attack.txt！',
    promptEn:
      'Recreate Mike’s HW7 workflow: feed bytes3.txt into ./hex2raw using < and redirect stdout to attack.txt using >!',
    chips: ['./hex2raw', '<', 'bytes3.txt', '>', 'attack.txt'],
    solution: './hex2raw < bytes3.txt > attack.txt',
    validate: (raw, en) => {
      const cmd = raw.trim();
      const hasValidRedirect =
        /^\.\/hex2raw\b/.test(cmd) &&
        /<\s*bytes3\.txt(?:\s|$)/.test(cmd) &&
        />\s*attack\.txt(?:\s|$)/.test(cmd);
      if (!hasValidRedirect) {
        return {
          ok: false,
          output: ['Hint: ./hex2raw < bytes3.txt > attack.txt'],
          feedback: en
            ? 'Careful with redirection direction! "< bytes3.txt" feeds bytes3.txt as stdin, and "> attack.txt" writes stdout to attack.txt!'
            : '千万别写反重定向方向！< bytes3.txt 表示从 bytes3.txt 读入，> attack.txt 表示把二进制结果写入 attack.txt！',
        };
      }
      return {
        ok: true,
        output: [
          '$ ' + cmd,
          '✓ Converted 32 hex bytes -> binary file attack.txt',
          '$ ./problem3 < attack.txt',
          'Access Granted. (Control flow hijacked to granted()!)',
        ],
        feedback: en
          ? 'Mastered the complete Unix + g++ command-line pipeline from CSCI 60 Lab 1 all the way to CSCI 62 HW7!'
          : '全套通关！你已经打通了从 CSCI 60 Lab 1 到 CSCI 62 HW7 的完整终端与 g++ 工作流！',
      };
    },
  },
];

const CHEAT_SHEET = [
  { flag: 'g++ -std=c++11 main.cpp', zh: '启用 C++11 标准编译（默认产出 ./a.out）', en: 'Compile with C++11 standard (outputs ./a.out by default)' },
  { flag: '-o myprog', zh: '指定生成的可执行文件名（之后用 ./myprog 运行）', en: 'Name the output binary (run with ./myprog)' },
  { flag: '-Wall', zh: '开启所有常见编译器警告（教授作业强推）', en: 'Enable all common compiler warnings (strongly recommended)' },
  { flag: 'g++ a.cpp b.cpp', zh: '多文件联合编译链接（切忌把 .h 写进命令行！）', en: 'Compile & link multiple .cpp files (never pass .h files!)' },
  { flag: '-c file.cpp', zh: '只编译生成目标文件 file.o，不链接（Makefile 核心）', en: 'Compile only to object file file.o without linking (Makefiles)' },
  { flag: '-g', zh: '写入调试符号，供 lldb / gdb 断点与内存查看', en: 'Include debug symbols for lldb / gdb breakpoints & memory inspection' },
  { flag: './app < in > out', zh: '用文件代替键盘输入（<）并将输出写入文件（>）', en: 'Redirect stdin from file (<) and stdout to file (>)' },
];

export const World60GppTerminalLab: React.FC = () => {
  const { t, lang } = useLang();
  const { isMac, modKey, debuggerCmd, terminalName } = usePlatform();
  const isEn = lang === 'en';
  const { recordGameLabDone } = useProgress();
  const inputRef = useRef<HTMLInputElement | null>(null);

  const [mIdx, setMIdx] = useState(0);
  const [input, setInput] = useState('');
  const [cmdHistory, setCmdHistory] = useState<string[]>([]);
  const [histCursor, setHistCursor] = useState<number>(-1);
  const [history, setHistory] = useState<string[]>([
    'CSCI 60/62 Terminal Simulator ready. Type a g++ command, press Tab to autocomplete, or click chips below!',
  ]);
  const [feedback, setFeedback] = useState<string>('');
  const [isErr, setIsErr] = useState(false);
  const [cleared, setCleared] = useState<Record<string, boolean>>({});
  const [showSheet, setShowSheet] = useState(false);

  const mission = MISSIONS[mIdx];

  const selectMission = (idx: number) => {
    setMIdx(idx);
    setInput('');
    setHistCursor(-1);
    setIsErr(false);
    setFeedback('');
    setHistory([`$ ls`, MISSIONS[idx].files.join('   ')]);
  };

  const runCommand = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    const trimmed = input.trim();
    if (!trimmed) return;

    setCmdHistory((prev) => [...prev, trimmed]);
    setHistCursor(-1);

    // Built-in clear command
    if (trimmed === 'clear' || trimmed === 'cls') {
      setHistory([]);
      setInput('');
      return;
    }

    // Accept Windows .exe variants gracefully in validation
    const normalized = trimmed.replace(/\.exe\b/gi, '').replace(/\.\\/g, './');
    const res = mission.validate(normalized, isEn);
    setHistory((prev) => [...prev.slice(-6), ...res.output]);
    setFeedback(res.feedback);
    setIsErr(!res.ok);
    if (res.ok) {
      const nextCleared = { ...cleared, [mission.id]: true };
      setCleared(nextCleared);
      if (Object.keys(nextCleared).length >= 4) {
        recordGameLabDone('w60-gpp', Object.keys(nextCleared).length === MISSIONS.length ? 3 : 2);
      }
    }
  };

  // Full Windows & macOS Terminal Keyboard Shortcuts (without ever breaking native Copy/Paste/SelectAll/Undo!)
  const handleTerminalKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    // Tab: Auto-complete current token from mission chips & files
    if (e.key === 'Tab') {
      e.preventDefault();
      const parts = input.split(/\s+/);
      const last = parts[parts.length - 1] ?? '';
      if (!last) return;
      const candidates = [...new Set([...mission.chips, ...mission.files])];
      const match = candidates.find((c) => c.toLowerCase().startsWith(last.toLowerCase()) && c !== last);
      if (match) {
        parts[parts.length - 1] = match;
        setInput(parts.join(' ') + ' ');
      }
      return;
    }

    // ArrowUp / ArrowDown: Command history navigation
    if (e.key === 'ArrowUp') {
      if (cmdHistory.length === 0) return;
      e.preventDefault();
      const nextIdx = histCursor === -1 ? cmdHistory.length - 1 : Math.max(0, histCursor - 1);
      setHistCursor(nextIdx);
      setInput(cmdHistory[nextIdx]);
      return;
    }
    if (e.key === 'ArrowDown') {
      if (histCursor === -1) return;
      e.preventDefault();
      if (histCursor >= cmdHistory.length - 1) {
        setHistCursor(-1);
        setInput('');
      } else {
        const nextIdx = histCursor + 1;
        setHistCursor(nextIdx);
        setInput(cmdHistory[nextIdx]);
      }
      return;
    }

    // Ctrl+L (Mac & Win) or Cmd+K (Mac): Clear terminal output
    if ((e.ctrlKey && e.key.toLowerCase() === 'l') || (isMac && e.metaKey && e.key.toLowerCase() === 'k')) {
      e.preventDefault();
      setHistory([]);
      return;
    }

    // Ctrl+C ONLY when no text is highlighted (so Windows Ctrl+C Copy works 100% natively!)
    if (e.ctrlKey && !e.metaKey && e.key.toLowerCase() === 'c') {
      const el = inputRef.current;
      const hasSelection = el && el.selectionStart !== null && el.selectionEnd !== null && el.selectionStart !== el.selectionEnd;
      if (!hasSelection && input.length > 0) {
        e.preventDefault();
        setHistory((prev) => [...prev.slice(-6), `$ ${input}^C`]);
        setInput('');
      }
    }
  };

  const appendChip = (chip: string) => {
    setInput((prev) => (prev.trim() ? `${prev.trim()} ${chip}` : chip));
  };

  return (
    <div className="space-y-5">
      {/* Mission tabs + Cheat Sheet toggle */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          {MISSIONS.map((m, idx) => (
            <button
              key={m.id}
              onClick={() => selectMission(idx)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold border flex items-center gap-1.5 transition ${
                idx === mIdx
                  ? 'bg-indigo-600 border-indigo-400 text-white'
                  : 'bg-slate-900 border-slate-800 text-slate-300 hover:border-slate-600'
              }`}
            >
              <span>#{idx + 1}</span>
              <span className="hidden sm:inline">{m.courseTag}</span>
              {cleared[m.id] && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-300" />}
            </button>
          ))}
        </div>

        <button
          onClick={() => setShowSheet((v) => !v)}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-xs font-semibold text-indigo-300 transition"
        >
          <BookOpen className="w-3.5 h-3.5" />
          {showSheet ? t('收起 g++ 速查卡', 'Hide g++ Cheat Sheet') : t('展开 g++ 命令速查卡', 'g++ Command Cheat Sheet')}
        </button>
      </div>

      {/* Collapsible Cheat Sheet */}
      {showSheet && (
        <div className="rounded-2xl border border-indigo-500/35 bg-indigo-950/20 p-5 space-y-3">
          <div className="text-xs font-bold text-indigo-300 uppercase tracking-wider">
            {t('CSCI 60 → 62 必备 g++ 与终端命令速查', 'Essential CSCI 60 → 62 g++ & Terminal Command Reference')}
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5 text-xs">
            {CHEAT_SHEET.map((item) => (
              <div
                key={item.flag}
                className="p-3 rounded-xl bg-slate-950/75 border border-slate-800 flex flex-col gap-1"
              >
                <code className="text-emerald-300 font-bold">{item.flag}</code>
                <span className="text-slate-300">{isEn ? item.en : item.zh}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Active Mission Card */}
      <div className="rounded-2xl border border-slate-800 bg-slate-900/85 p-6 space-y-5">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="space-y-1">
            <div className="text-xs font-mono text-indigo-300">{mission.courseTag}</div>
            <h3 className="text-lg font-bold text-white">
              {isEn ? mission.titleEn : mission.titleZh}
            </h3>
            <p className="text-sm text-slate-300 leading-relaxed">
              {isEn ? mission.promptEn : mission.promptZh}
            </p>
          </div>
          <button
            onClick={() => setInput(mission.solution)}
            className="shrink-0 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-slate-300 border border-slate-700"
          >
            {t('填入参考答案', 'Fill Hint')}
          </button>
        </div>

        {/* Workspace files strip */}
        <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
          <span className="text-slate-400">{t('当前目录文件 (ls)：', 'Directory files (ls):')}</span>
          {mission.files.map((f) => (
            <span
              key={f}
              className="px-2.5 py-1 rounded-lg bg-slate-950 border border-slate-800 text-indigo-300"
            >
              {f}
            </span>
          ))}
        </div>

        {/* Interactive Terminal Output & Input */}
        <div className="rounded-2xl border border-slate-700 bg-slate-950 overflow-hidden font-mono">
          <div className="px-4 py-2 bg-slate-900 border-b border-slate-800 flex items-center justify-between text-xs text-slate-400">
            <span className="flex items-center gap-1.5">
              <Terminal className="w-3.5 h-3.5 text-emerald-400" />
              {isMac
                ? `🍎 ${terminalName} · mike@macbook:~/workspace (${debuggerCmd})`
                : `🪟 ${terminalName} · mike@pc-cygwin:~/workspace (${debuggerCmd})`}
            </span>
            <button
              onClick={() => setInput('')}
              className="flex items-center gap-1 text-[11px] hover:text-white"
            >
              <RotateCcw className="w-3 h-3" /> {t('清空输入', 'Clear')}
            </button>
          </div>

          <div className="p-4 space-y-1.5 text-xs min-h-[120px] max-h-[200px] overflow-y-auto">
            {history.map((line, i) => (
              <div
                key={i}
                className={
                  line.startsWith('✓')
                    ? 'text-emerald-400 font-bold'
                    : line.includes('error:') || line.includes('Undefined') || line.includes('not found')
                    ? 'text-rose-400'
                    : line.includes('warning:')
                    ? 'text-amber-400'
                    : 'text-slate-300'
                }
              >
                {line}
              </div>
            ))}
          </div>

          <form onSubmit={runCommand} className="border-t border-slate-800 p-3 flex items-center gap-2 bg-slate-900/50">
            <span className="text-emerald-400 text-xs font-bold shrink-0">$</span>
            <input
              ref={inputRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleTerminalKeyDown}
              placeholder={t('输入 g++ 命令（支持 Tab 补全、↑↓ 历史、复制粘贴）...', 'Type g++ command (Tab autocomplete, ↑/↓ history, Copy/Paste)...')}
              className="flex-1 bg-transparent text-xs sm:text-sm text-white placeholder:text-slate-500 focus:outline-none"
            />
            <button
              type="submit"
              className="flex items-center gap-1.5 px-4 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold transition"
            >
              <Play className="w-3.5 h-3.5" /> {t('运行', 'Run')}
            </button>
          </form>
        </div>

        {/* OS-Aware Keyboard Shortcuts Strip */}
        <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono text-slate-400">
          <Keyboard className="w-3.5 h-3.5 text-indigo-400" />
          <span>{t(`${isMac ? 'macOS' : 'Windows'} 快捷键已就绪：`, `${isMac ? 'macOS' : 'Windows'} Shortcuts:`)}</span>
          <span className="px-1.5 py-0.5 rounded bg-slate-950 border border-slate-800">Tab {t('补全', 'Autocomplete')}</span>
          <span className="px-1.5 py-0.5 rounded bg-slate-950 border border-slate-800">↑ / ↓ {t('命令历史', 'History')}</span>
          <span className="px-1.5 py-0.5 rounded bg-slate-950 border border-slate-800">
            {isMac ? '⌘+K / Ctrl+L' : 'Ctrl+L'} {t('清屏', 'Clear')}
          </span>
          <span className="px-1.5 py-0.5 rounded bg-slate-950 border border-slate-800">
            {modKey}+A/C/V/X/Z {t('原生编辑', 'Native Edit')}
          </span>
        </div>

        {/* Clickable Flag Chips */}
        <div className="space-y-1.5">
          <div className="text-xs text-slate-400">
            {t('快捷参数块（点击自动拼接到命令行）：', 'Quick command chips (click to append):')}
          </div>
          <div className="flex flex-wrap gap-2">
            {mission.chips.map((ch) => (
              <button
                key={ch}
                type="button"
                onClick={() => appendChip(ch)}
                className="px-3 py-1.5 rounded-lg bg-slate-950 hover:bg-slate-800 border border-slate-700 font-mono text-xs text-indigo-300 transition"
              >
                + {ch}
              </button>
            ))}
          </div>
        </div>

        {/* Feedback Banner */}
        {feedback && (
          <div
            className={`p-4 rounded-xl border text-sm flex items-center justify-between gap-3 ${
              isErr
                ? 'bg-rose-950/40 border-rose-500 text-rose-200'
                : 'bg-emerald-950/40 border-emerald-400 text-emerald-200 font-semibold'
            }`}
          >
            <span>{feedback}</span>
            {!isErr && mIdx < MISSIONS.length - 1 && (
              <button
                onClick={() => selectMission(mIdx + 1)}
                className="shrink-0 px-3.5 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold"
              >
                {t('下一任务 →', 'Next Mission →')}
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
