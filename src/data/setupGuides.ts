import type { CourseId, MaterialRef } from '../types';
import type { OSPlatform } from '../store/platform';

export interface SetupToolItem {
  id: string;
  nameZh: string;
  nameEn: string;
  whenZh: string;
  whenEn: string;
  macStepsZh: string;
  macStepsEn: string;
  winStepsZh: string;
  winStepsEn: string;
  verifyCmdMac: string;
  verifyCmdWin: string;
  docRefMac?: MaterialRef;
  docRefWin?: MaterialRef;
}

export const COURSE_SETUP_GUIDES: Record<CourseId, SetupToolItem[]> = {
  csci60: [
    {
      id: 'setup-editor',
      nameZh: 'Sublime Text（或 VS Code 仅用终端）',
      nameEn: 'Sublime Text (or VS Code w/ Terminal)',
      whenZh: 'Week 1 必装',
      whenEn: 'Week 1 Required',
      macStepsZh:
        '安装 Sublime Text。教授前期要求“无 IDE”命令行开发；在桌面建工作目录（如 Desktop/csci60），切忌包含空格或中文引号！',
      macStepsEn:
        'Install Sublime Text (CSCI 60 uses no-IDE CLI builds; VS Code is allowed only with its integrated terminal). Create a folder with NO spaces (e.g. Desktop/csci60).',
      winStepsZh:
        '安装 Sublime Text。文件请保存在 C:\\cygwin64\\home\\<你的用户名>\\csci60 下，目录名严禁空格与引号！',
      winStepsEn:
        'Install Sublime Text. Save your .cpp files inside C:\\cygwin64\\home\\<username>\\csci60 with NO spaces or quotes in the folder name!',
      verifyCmdMac: 'mkdir -p ~/Desktop/csci60 && cd ~/Desktop/csci60',
      verifyCmdWin: 'mkdir -p ~/csci60 && cd ~/csci60',
      docRefMac: {
        title: '教授安装指南：linux intro-Mac.pdf',
        path: 'csci60/CSCIlab/Lab 1 Intro to Linux and C++/linux intro-Mac.pdf',
      },
      docRefWin: {
        title: '教授安装指南：linux intro-PC.pdf',
        path: 'csci60/CSCIlab/Lab 1 Intro to Linux and C++/linux intro-PC.pdf',
      },
    },
    {
      id: 'setup-gpp',
      nameZh: 'C++ 编译器 g++（Mac: Xcode / Win: Cygwin64）',
      nameEn: 'C++ Compiler g++ (Mac: Xcode / Win: Cygwin64)',
      whenZh: 'Week 1 核心必装',
      whenEn: 'Week 1 Essential',
      macStepsZh:
        '安装 Xcode 或运行 xcode-select --install，安装完务必打开一次 Xcode 并同意 License！之后打开系统自带 Terminal（⌘+Space 搜 terminal）即可使用 g++。',
      macStepsEn:
        'Install Xcode (or run xcode-select --install), open Xcode ONCE to accept the license agreement, then launch built-in Terminal (⌘+Space → terminal).',
      winStepsZh:
        '安装 Cygwin64：在 “Select Packages” 页面展开 All → Devel，搜索 g++，将 5 个包从 Skip 选为最新非 test 版本（建议顺手把 make 和 gdb 一并选上！），然后打开 Cygwin Terminal。',
      winStepsEn:
        'Install Cygwin64: on “Select Packages”, expand All → Devel, search g++, switch the 5 packages from Skip to the highest non-test version (also select make & gdb!), then launch Cygwin Terminal.',
      verifyCmdMac: 'g++ --version && g++ -std=c++11 hello.cpp -o hello && ./hello',
      verifyCmdWin: 'g++ --version && g++ -std=c++11 hello.cpp -o hello && ./hello.exe',
      docRefMac: {
        title: '课程环境安装手册 setup.pdf',
        path: 'csci62/MiniLab/week5 QT/setup.pdf',
      },
      docRefWin: {
        title: '课程环境安装手册 setup.pdf',
        path: 'csci62/MiniLab/week5 QT/setup.pdf',
      },
    },
  ],
  csci61: [
    {
      id: 'setup-61-gpp',
      nameZh: '沿用 C++11 g++ 终端环境 + STL 调试习惯',
      nameEn: 'C++11 g++ CLI Environment + STL Warnings',
      whenZh: 'Week 1 沿用',
      whenEn: 'Week 1 Carryover',
      macStepsZh:
        '沿用 CSCI 60 的 macOS Terminal + Xcode g++，每次编译建议加上 -std=c++11 -Wall（检查 stack/queue/map/BST 模板代码）。',
      macStepsEn:
        'Continue using macOS Terminal + Xcode g++. Compile with -std=c++11 -Wall to catch template & STL warnings early.',
      winStepsZh:
        '沿用 Cygwin64 Terminal + g++（或 WSL / MinGW），统一使用 -std=c++11 -Wall 编译全部作业与数据结构自测。',
      winStepsEn:
        'Continue using Cygwin64 Terminal + g++ (or WSL/MinGW) with -std=c++11 -Wall across all assignments.',
      verifyCmdMac: 'g++ -std=c++11 -Wall main.cpp -o test && ./test',
      verifyCmdWin: 'g++ -std=c++11 -Wall main.cpp -o test.exe && ./test.exe',
      docRefMac: {
        title: 'CSCI 61 教材参考 PDF',
        path: 'CSCI61/Annotated Slides/1_Introduction.pdf',
      },
      docRefWin: {
        title: 'CSCI 61 教材参考 PDF',
        path: 'CSCI61/Annotated Slides/1_Introduction.pdf',
      },
    },
  ],
  csci62: [
    {
      id: 'setup-62-make-git',
      nameZh: 'Makefile 工具 (make) & Git 版本控制',
      nameEn: 'GNU make & Git Version Control',
      whenZh: 'Week 2–4',
      whenEn: 'Weeks 2–4',
      macStepsZh:
        'Xcode 已自带 make 和 git！在 Terminal 输入 make（看到 No targets specified 即成功），再用 git config 配置姓名与邮箱。',
      macStepsEn:
        'Included with Xcode CLT! Run make (seeing "No targets specified" means success) and configure git config --global user.name & user.email.',
      winStepsZh:
        '在 Cygwin64 安装器勾选 make；另安装 Git for Windows 并使用 Git Bash 运行全部 git 命令。',
      winStepsEn:
        'Install make via Cygwin64 Select Packages; install Git for Windows and run Git commands inside Git Bash.',
      verifyCmdMac: 'make -v && git --version',
      verifyCmdWin: 'make -v && git --version',
      docRefMac: {
        title: 'Git Minilab 官方配置 PDF',
        path: 'csci62/MiniLab/week4gitminilab/git_minilab.pdf',
      },
      docRefWin: {
        title: 'Git Minilab 官方配置 PDF',
        path: 'csci62/MiniLab/week4gitminilab/git_minilab.pdf',
      },
    },
    {
      id: 'setup-62-qt',
      nameZh: 'Qt & Qt Creator（桌面 GUI 开发）',
      nameEn: 'Qt & Qt Creator (Desktop GUI)',
      whenZh: 'Week 4–5（请预留数小时安装！）',
      whenEn: 'Weeks 4–5 (Allow a few hours!)',
      macStepsZh:
        '下载 Qt Online Installer 安装 Qt Creator 与 macOS Desktop Kit（需要已同意 Xcode License！）。运行时务必检查 Project → Run → Working Directory 指向 users.txt 目录！',
      macStepsEn:
        'Install Qt Creator + macOS Desktop Kit via Qt Online Installer (requires Xcode license accepted!). Always verify Run → Working Directory points to users.txt!',
      winStepsZh:
        '下载 Qt Online Installer 安装 Qt Creator 与 MinGW Desktop Kit。运行时同样务必检查 Project → Run → Working Directory 指向 users.txt 目录！',
      winStepsEn:
        'Install Qt Creator + MinGW Desktop Kit via Qt Online Installer. Always check Project → Run → Working Directory so users.txt opens!',
      verifyCmdMac: 'open -a "Qt Creator"',
      verifyCmdWin: 'Launch Qt Creator from Start Menu',
      docRefMac: {
        title: 'CS 62 官方 Qt 安装教程 setup.pdf',
        path: 'csci62/MiniLab/week5 QT/setup.pdf',
      },
      docRefWin: {
        title: 'CS 62 官方 Qt 安装教程 setup.pdf',
        path: 'csci62/MiniLab/week5 QT/setup.pdf',
      },
    },
    {
      id: 'setup-62-debugger',
      nameZh: '底层调试器（Mac: lldb / Win: gdb）',
      nameEn: 'Low-Level Debugger (Mac: lldb / Win: gdb)',
      whenZh: 'Week 7–9（安全与栈帧实验）',
      whenEn: 'Weeks 7–9 (Security & Stack Frames)',
      macStepsZh:
        'Mac 使用自带 lldb（输入 lldb 出现 (lldb) 提示符即成功，Ctrl+D 退出）。编译安全实验需加 -g -fno-stack-protector -O0！',
      macStepsEn:
        'macOS uses built-in lldb (type lldb to see the (lldb) prompt, Ctrl+D to exit). Compile lab code with -g -fno-stack-protector -O0.',
      winStepsZh:
        'Windows 在 Cygwin64 选择安装 gdb（输入 gdb 验证，Ctrl+D 退出）。编译安全实验同样加 -g -fno-stack-protector -O0！',
      winStepsEn:
        'Windows installs gdb via Cygwin64 Select Packages (type gdb to verify, Ctrl+D to exit). Compile with -g -fno-stack-protector -O0.',
      verifyCmdMac: 'g++ -g memory.cpp -o mem -fno-stack-protector -O0 && lldb ./mem',
      verifyCmdWin: 'g++ -g memory.cpp -o mem.exe -fno-stack-protector -O0 && gdb ./mem.exe',
      docRefMac: {
        title: 'gdb & lldb Minilab 官方文档',
        path: 'csci62/MiniLab/Debugger Minilab/gdb and lldb Minilab.pdf',
      },
      docRefWin: {
        title: 'gdb & lldb Minilab 官方文档',
        path: 'csci62/MiniLab/Debugger Minilab/gdb and lldb Minilab.pdf',
      },
    },
    {
      id: 'setup-62-jupyter',
      nameZh: 'Python 3 + Jupyter Notebook（或 Anaconda）',
      nameEn: 'Python 3 + Jupyter Notebook (or Anaconda)',
      whenZh: 'Week 8（Data Science & ML）',
      whenEn: 'Week 8 (Data Science & ML)',
      macStepsZh:
        '打开 Terminal 先试 pip install notebook ipykernel 及 python3 -m ipykernel install --user --name=myenv；若无 pip 则直接安装 Anaconda，并装好 pandas / matplotlib / scikit-learn！',
      macStepsEn:
        'In Terminal try pip install notebook ipykernel then python3 -m ipykernel install --user --name=myenv; if pip is missing, install Anaconda (with pandas, matplotlib, scikit-learn).',
      winStepsZh:
        '打开 cmd 先试 pip install notebook ipykernel；若报错无 pip 则直接安装 Anaconda Navigator 启动 Jupyter Notebook！',
      winStepsEn:
        'In Command Prompt (cmd) try pip install notebook ipykernel; if pip is unavailable, install Anaconda and launch Jupyter Notebook from Anaconda Navigator.',
      verifyCmdMac: 'pip install notebook ipykernel && jupyter notebook',
      verifyCmdWin: 'pip install notebook ipykernel && jupyter notebook',
      docRefMac: {
        title: 'Data Science Installation Instructions.pdf',
        path: 'csci62/MiniLab/Debugger Minilab/下载，我是mac，lldb/Data Science Installation Instructions.pdf',
      },
      docRefWin: {
        title: 'Data Science Installation Instructions.pdf',
        path: 'csci62/MiniLab/Debugger Minilab/下载，我是mac，lldb/Data Science Installation Instructions.pdf',
      },
    },
  ],
};

export function getSetupDocRef(item: SetupToolItem, os: OSPlatform): MaterialRef | undefined {
  return os === 'mac' ? item.docRefMac : item.docRefWin;
}
