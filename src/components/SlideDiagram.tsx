import React from 'react';
import type { SlideVisualId } from '../data/originalSlidesTypes';
import { useLang } from '../store/language';
import { useTheme } from '../store/theme';

interface SlideDiagramProps {
  visualId: SlideVisualId;
}

export const SlideDiagram: React.FC<SlideDiagramProps> = ({ visualId }) => {
  const { lang } = useLang();
  const { theme } = useTheme();
  const isEn = lang === 'en';
  const light = theme === 'light';

  // Theme-calibrated crisp vector palette (eye-care Light Mode & Dark Mode)
  const c = light
    ? {
        bg: '#f8fafc',
        card: '#ffffff',
        cardAlt: '#f1f5f9',
        border: '#cbd5e1',
        ink: '#0f172a',
        muted: '#475569',
        indigoFill: '#eef2ff',
        indigoStroke: '#4f46e5',
        indigoInk: '#3730a3',
        emeraldFill: '#ecfdf5',
        emeraldStroke: '#059669',
        emeraldInk: '#065f46',
        amberFill: '#fffbeb',
        amberStroke: '#d97706',
        amberInk: '#92400e',
        roseFill: '#fff1f2',
        roseStroke: '#e11d48',
        roseInk: '#9f1239',
        arrow: '#64748b',
      }
    : {
        bg: '#090e1a',
        card: '#111827',
        cardAlt: '#1e293b',
        border: '#334155',
        ink: '#f1f5f9',
        muted: '#94a3b8',
        indigoFill: '#1e1b4b',
        indigoStroke: '#818cf8',
        indigoInk: '#c7d2fe',
        emeraldFill: '#064e3b',
        emeraldStroke: '#34d399',
        emeraldInk: '#a7f3d0',
        amberFill: '#451a03',
        amberStroke: '#fbbf24',
        amberInk: '#fde68a',
        roseFill: '#4c0519',
        roseStroke: '#fb7185',
        roseInk: '#fecdd3',
        arrow: '#94a3b8',
      };

  const markerId = `arrow-${visualId}`;

  const renderSvgContent = () => {
    switch (visualId) {
      case 'compile-pipeline':
        return (
          <>
            <text x="340" y="24" textAnchor="middle" fill={c.indigoInk} fontSize="13" fontWeight="700">
              {isEn ? 'How C++ Becomes a Running Program (g++ Pipeline)' : 'C++ 源代码如何变成可运行程序（g++ 编译流水线）'}
            </text>
            {/* Stage 1: .cpp */}
            <rect x="20" y="48" width="130" height="72" rx="10" fill={c.indigoFill} stroke={c.indigoStroke} strokeWidth="2" />
            <text x="85" y="76" textAnchor="middle" fill={c.indigoInk} fontSize="12" fontWeight="700">hello.cpp</text>
            <text x="85" y="96" textAnchor="middle" fill={c.muted} fontSize="10.5">{isEn ? 'Human C++ Code' : '人类写的源代码'}</text>
            <line x1="150" y1="84" x2="188" y2="84" stroke={c.arrow} strokeWidth="2" markerEnd={`url(#${markerId})`} />

            {/* Stage 2: Preprocess + Compile */}
            <rect x="192" y="48" width="142" height="72" rx="10" fill={c.amberFill} stroke={c.amberStroke} strokeWidth="2" />
            <text x="263" y="75" textAnchor="middle" fill={c.amberInk} fontSize="12" fontWeight="700">g++ -c</text>
            <text x="263" y="95" textAnchor="middle" fill={c.muted} fontSize="10.5">{isEn ? 'Compile -> .o Obj' : '翻译成 .o 目标文件'}</text>
            <line x1="334" y1="84" x2="372" y2="84" stroke={c.arrow} strokeWidth="2" markerEnd={`url(#${markerId})`} />

            {/* Stage 3: Linker */}
            <rect x="376" y="48" width="128" height="72" rx="10" fill={c.indigoFill} stroke={c.indigoStroke} strokeWidth="2" />
            <text x="440" y="75" textAnchor="middle" fill={c.indigoInk} fontSize="12" fontWeight="700">{isEn ? 'Linker' : '链接器 Linker'}</text>
            <text x="440" y="95" textAnchor="middle" fill={c.muted} fontSize="10.5">{isEn ? 'Merge all .o files' : '把多文件拼成整体'}</text>
            <line x1="504" y1="84" x2="540" y2="84" stroke={c.arrow} strokeWidth="2" markerEnd={`url(#${markerId})`} />

            {/* Stage 4: Binary */}
            <rect x="544" y="48" width="118" height="72" rx="10" fill={c.emeraldFill} stroke={c.emeraldStroke} strokeWidth="2" />
            <text x="603" y="76" textAnchor="middle" fill={c.emeraldInk} fontSize="12" fontWeight="700">./app</text>
            <text x="603" y="96" textAnchor="middle" fill={c.emeraldInk} fontSize="10.5">{isEn ? '010101 Binary!' : 'CPU 直接运行！'}</text>

            {/* Bottom RAM boxes */}
            <rect x="20" y="142" width="642" height="58" rx="10" fill={c.card} stroke={c.border} strokeWidth="1.5" strokeDasharray="5 4" />
            <text x="36" y="164" fill={c.muted} fontSize="11" fontWeight="700">{isEn ? 'RAM Memory Boxes at Runtime:' : '程序运行时在 RAM 内存中开辟的带标签格子：'}</text>
            <rect x="44" y="172" width="135" height="22" rx="5" fill={c.emeraldFill} stroke={c.emeraldStroke} />
            <text x="111" y="187" textAnchor="middle" fill={c.emeraldInk} fontSize="11" fontFamily="monospace">int age = 19</text>
            <rect x="196" y="172" width="160" height="22" rx="5" fill={c.indigoFill} stroke={c.indigoStroke} />
            <text x="276" y="187" textAnchor="middle" fill={c.indigoInk} fontSize="11" fontFamily="monospace">double gpa = 3.85</text>
            <rect x="372" y="172" width="160" height="22" rx="5" fill={c.amberFill} stroke={c.amberStroke} />
            <text x="452" y="187" textAnchor="middle" fill={c.amberInk} fontSize="11" fontFamily="monospace">bool pass = true</text>
            <rect x="548" y="172" width="102" height="22" rx="5" fill={c.roseFill} stroke={c.roseStroke} />
            <text x="599" y="187" textAnchor="middle" fill={c.roseInk} fontSize="11" fontFamily="monospace">char g='A'</text>
          </>
        );

      case 'class-blueprint':
        return (
          <>
            <text x="340" y="24" textAnchor="middle" fill={c.indigoInk} fontSize="13" fontWeight="700">
              {isEn ? 'Class (Blueprint) vs Objects (Real Instances) & Encapsulation' : 'Class 蓝图 vs Object 实物：为什么要用 private 保护数据？'}
            </text>
            {/* Blueprint box */}
            <rect x="24" y="42" width="248" height="156" rx="12" fill={c.indigoFill} stroke={c.indigoStroke} strokeWidth="2" />
            <text x="148" y="64" textAnchor="middle" fill={c.indigoInk} fontSize="12.5" fontWeight="700">
              {isEn ? 'class Wallet (Blueprint)' : 'class Wallet（设计蓝图）'}
            </text>
            {/* private vault */}
            <rect x="42" y="76" width="212" height="46" rx="8" fill={c.roseFill} stroke={c.roseStroke} strokeWidth="1.5" />
            <text x="148" y="95" textAnchor="middle" fill={c.roseInk} fontSize="11" fontWeight="700">🔒 private:</text>
            <text x="148" y="112" textAnchor="middle" fill={c.roseInk} fontSize="11" fontFamily="monospace">int balance_; (&gt;= 0)</text>
            {/* public door */}
            <rect x="42" y="132" width="212" height="54" rx="8" fill={c.emeraldFill} stroke={c.emeraldStroke} strokeWidth="1.5" />
            <text x="148" y="151" textAnchor="middle" fill={c.emeraldInk} fontSize="11" fontWeight="700">🚪 public:</text>
            <text x="148" y="168" textAnchor="middle" fill={c.emeraldInk} fontSize="10.5" fontFamily="monospace">deposit(amt) / spend(amt)</text>

            {/* Arrows to instances */}
            <line x1="274" y1="94" x2="354" y2="76" stroke={c.indigoStroke} strokeWidth="2" markerEnd={`url(#${markerId})`} />
            <line x1="274" y1="142" x2="354" y2="156" stroke={c.indigoStroke} strokeWidth="2" markerEnd={`url(#${markerId})`} />
            <text x="312" y="70" textAnchor="middle" fill={c.muted} fontSize="10">{isEn ? 'create' : '造出'}</text>

            {/* Instance 1 */}
            <rect x="360" y="42" width="296" height="66" rx="10" fill={c.card} stroke={c.emeraldStroke} strokeWidth="2" />
            <text x="378" y="65" fill={c.emeraldInk} fontSize="12" fontWeight="700" fontFamily="monospace">Wallet w1(100);</text>
            <text x="378" y="84" fill={c.ink} fontSize="11">{isEn ? 'Object #1 -> own balance_ = 100' : '实物对象 w1 → 独立余额 balance_ = 100'}</text>
            <text x="378" y="99" fill={c.roseInk} fontSize="10">{isEn ? 'w1.balance_ = -50;  // BLOCKED by compiler!' : 'w1.balance_ = -50;  // 编译器直接拦截！'}</text>

            {/* Instance 2 */}
            <rect x="360" y="126" width="296" height="66" rx="10" fill={c.card} stroke={c.amberStroke} strokeWidth="2" />
            <text x="378" y="149" fill={c.amberInk} fontSize="12" fontWeight="700" fontFamily="monospace">Wallet w2(500);</text>
            <text x="378" y="168" fill={c.ink} fontSize="11">{isEn ? 'Object #2 -> own balance_ = 500' : '实物对象 w2 → 独立余额 balance_ = 500'}</text>
            <text x="378" y="183" fill={c.emeraldInk} fontSize="10">{isEn ? 'w2.spend(80);  // Validated via public gate!' : 'w2.spend(80);  // 走 public 安检门合法扣款！'}</text>
          </>
        );

      case 'stack-heap-memory':
        return (
          <>
            <text x="340" y="23" textAnchor="middle" fill={c.indigoInk} fontSize="13" fontWeight="700">
              {isEn ? 'Stack (Auto Scope) vs Heap (Manual new / delete)' : '内存双区图解：Stack 栈区（自动回收）vs Heap 堆区（手动 new / delete）'}
            </text>
            {/* Stack Zone */}
            <rect x="24" y="38" width="250" height="162" rx="12" fill={c.indigoFill} stroke={c.indigoStroke} strokeWidth="2" />
            <text x="149" y="59" textAnchor="middle" fill={c.indigoInk} fontSize="12" fontWeight="700">
              {isEn ? 'STACK (Local Variables)' : 'Stack 栈区（局部变量）'}
            </text>
            <rect x="44" y="72" width="210" height="36" rx="7" fill={c.card} stroke={c.indigoStroke} />
            <text x="56" y="95" fill={c.ink} fontSize="11" fontFamily="monospace">int* p  |  0x7000</text>
            <rect x="44" y="118" width="210" height="36" rx="7" fill={c.card} stroke={c.indigoStroke} />
            <text x="56" y="141" fill={c.ink} fontSize="11" fontFamily="monospace">int x   |  42   (&amp;x=0x104)</text>
            <text x="149" y="188" textAnchor="middle" fill={c.muted} fontSize="10.5">
              {isEn ? 'Freed automatically at }' : '离开花括号 } 自动回收'}
            </text>

            {/* Heap Zone */}
            <rect x="378" y="38" width="278" height="162" rx="12" fill={c.emeraldFill} stroke={c.emeraldStroke} strokeWidth="2" />
            <text x="517" y="59" textAnchor="middle" fill={c.emeraldInk} fontSize="12" fontWeight="700">
              {isEn ? 'HEAP (Dynamic via new)' : 'Heap 堆区（new 动态申请）'}
            </text>
            <rect x="404" y="72" width="226" height="40" rx="7" fill={c.card} stroke={c.emeraldStroke} strokeWidth="2" />
            <text x="418" y="96" fill={c.emeraldInk} fontSize="11.5" fontFamily="monospace" fontWeight="700">0x7000: [ 99 ]  (new int)</text>

            <rect x="404" y="128" width="226" height="40" rx="7" fill={c.roseFill} stroke={c.roseStroke} strokeDasharray="5 3" strokeWidth="1.8" />
            <text x="418" y="152" fill={c.roseInk} fontSize="11" fontWeight="700">
              {isEn ? '0x7040: [ 10 ]  ORPHAN LEAK!' : '0x7040: [ 10 ] 孤儿内存泄漏！'}
            </text>
            <text x="517" y="188" textAnchor="middle" fill={c.emeraldInk} fontSize="10.5">
              {isEn ? 'Must call delete p; p = nullptr;' : '必须 delete p; 再 p = nullptr;'}
            </text>

            {/* Pointer arrow */}
            <path d="M 254 90 C 310 90, 340 90, 400 90" fill="none" stroke={c.amberStroke} strokeWidth="2.5" markerEnd={`url(#${markerId})`} />
            <text x="326" y="81" textAnchor="middle" fill={c.amberInk} fontSize="10.5" fontWeight="700">*p = 99</text>
          </>
        );

      case 'shallow-vs-deep':
        return (
          <>
            <text x="340" y="23" textAnchor="middle" fill={c.indigoInk} fontSize="13" fontWeight="700">
              {isEn ? 'Shallow Copy Crash vs Rule of Three Deep Copy' : '浅拷贝 Double Free 灾难 vs Big Three 独立深拷贝'}
            </text>
            {/* Left: Shallow Copy */}
            <rect x="18" y="38" width="310" height="164" rx="12" fill={c.roseFill} stroke={c.roseStroke} strokeWidth="2" />
            <text x="173" y="59" textAnchor="middle" fill={c.roseInk} fontSize="12" fontWeight="700">
              {isEn ? 'BAD: Default Shallow Copy' : '❌ 浅拷贝（默认拷贝）'}
            </text>
            <rect x="34" y="72" width="90" height="34" rx="6" fill={c.card} stroke={c.roseStroke} />
            <text x="79" y="93" textAnchor="middle" fill={c.ink} fontSize="11" fontFamily="monospace">a.data_</text>
            <rect x="34" y="122" width="90" height="34" rx="6" fill={c.card} stroke={c.roseStroke} />
            <text x="79" y="143" textAnchor="middle" fill={c.ink} fontSize="11" fontFamily="monospace">b.data_</text>
            <rect x="188" y="96" width="124" height="44" rx="8" fill={c.card} stroke={c.roseStroke} strokeWidth="2" />
            <text x="250" y="122" textAnchor="middle" fill={c.roseInk} fontSize="11" fontFamily="monospace">[ 10, 20, 30 ]</text>
            <line x1="124" y1="89" x2="184" y2="110" stroke={c.roseStroke} strokeWidth="2" markerEnd={`url(#${markerId})`} />
            <line x1="124" y1="139" x2="184" y2="124" stroke={c.roseStroke} strokeWidth="2" markerEnd={`url(#${markerId})`} />
            <text x="173" y="186" textAnchor="middle" fill={c.roseInk} fontSize="10.5" fontWeight="700">
              {isEn ? 'Both delete[] same block -> CRASH!' : '析构时同一块堆被 delete[] 两次 → 崩溃！'}
            </text>

            {/* Right: Deep Copy */}
            <rect x="352" y="38" width="310" height="164" rx="12" fill={c.emeraldFill} stroke={c.emeraldStroke} strokeWidth="2" />
            <text x="507" y="59" textAnchor="middle" fill={c.emeraldInk} fontSize="12" fontWeight="700">
              {isEn ? 'GOOD: Deep Copy (Rule of Three)' : '✅ 深拷贝（各自拥有独立堆数组）'}
            </text>
            <rect x="368" y="72" width="90" height="34" rx="6" fill={c.card} stroke={c.emeraldStroke} />
            <text x="413" y="93" textAnchor="middle" fill={c.ink} fontSize="11" fontFamily="monospace">a.data_</text>
            <rect x="368" y="124" width="90" height="34" rx="6" fill={c.card} stroke={c.emeraldStroke} />
            <text x="413" y="145" textAnchor="middle" fill={c.ink} fontSize="11" fontFamily="monospace">b.data_</text>
            <rect x="518" y="72" width="128" height="34" rx="7" fill={c.card} stroke={c.emeraldStroke} strokeWidth="1.8" />
            <text x="582" y="93" textAnchor="middle" fill={c.emeraldInk} fontSize="11" fontFamily="monospace">[ 10, 20, 30 ]</text>
            <rect x="518" y="124" width="128" height="34" rx="7" fill={c.card} stroke={c.emeraldStroke} strokeWidth="1.8" />
            <text x="582" y="145" textAnchor="middle" fill={c.emeraldInk} fontSize="11" fontFamily="monospace">[ 10, 20, 30 ]</text>
            <line x1="458" y1="89" x2="514" y2="89" stroke={c.emeraldStroke} strokeWidth="2" markerEnd={`url(#${markerId})`} />
            <line x1="458" y1="141" x2="514" y2="141" stroke={c.emeraldStroke} strokeWidth="2" markerEnd={`url(#${markerId})`} />
            <text x="507" y="186" textAnchor="middle" fill={c.emeraldInk} fontSize="10.5" fontWeight="700">
              {isEn ? 'Mutating b never hurts a; safe cleanup!' : '改 b 绝不影响 a，各自析构零崩溃！'}
            </text>
          </>
        );

      case 'linked-list-wiring':
        return (
          <>
            <text x="340" y="23" textAnchor="middle" fill={c.indigoInk} fontSize="13" fontWeight="700">
              {isEn ? 'Linked List Safe 3-Step Head Removal (No Leak, No Crash!)' : '单链表删头防断链三步曲（Step 1 抓旧头 → Step 2 移 head → Step 3 释放）'}
            </text>
            {/* head & temp labels */}
            <rect x="30" y="46" width="76" height="28" rx="6" fill={c.amberFill} stroke={c.amberStroke} strokeWidth="1.8" />
            <text x="68" y="64" textAnchor="middle" fill={c.amberInk} fontSize="11" fontFamily="monospace" fontWeight="700">temp (1)</text>
            <line x1="106" y1="60" x2="146" y2="90" stroke={c.amberStroke} strokeWidth="2" markerEnd={`url(#${markerId})`} />

            <rect x="292" y="42" width="96" height="28" rx="6" fill={c.emeraldFill} stroke={c.emeraldStroke} strokeWidth="2" />
            <text x="340" y="60" textAnchor="middle" fill={c.emeraldInk} fontSize="11" fontFamily="monospace" fontWeight="700">head (2)</text>
            <line x1="340" y1="70" x2="340" y2="90" stroke={c.emeraldStroke} strokeWidth="2" markerEnd={`url(#${markerId})`} />

            {/* Node 1 (to delete) */}
            <rect x="136" y="96" width="112" height="50" rx="8" fill={c.roseFill} stroke={c.roseStroke} strokeWidth="2" strokeDasharray="5 3" />
            <line x1="204" y1="96" x2="204" y2="146" stroke={c.roseStroke} />
            <text x="170" y="126" textAnchor="middle" fill={c.roseInk} fontSize="14" fontWeight="700">30</text>
            <text x="226" y="125" textAnchor="middle" fill={c.roseInk} fontSize="10">next</text>
            <text x="192" y="168" textAnchor="middle" fill={c.roseInk} fontSize="10.5" fontWeight="700">delete temp (3)</text>
            <line x1="248" y1="121" x2="288" y2="121" stroke={c.arrow} strokeWidth="2" markerEnd={`url(#${markerId})`} />

            {/* Node 2 */}
            <rect x="292" y="96" width="112" height="50" rx="8" fill={c.indigoFill} stroke={c.indigoStroke} strokeWidth="2" />
            <line x1="360" y1="96" x2="360" y2="146" stroke={c.indigoStroke} />
            <text x="326" y="126" textAnchor="middle" fill={c.indigoInk} fontSize="14" fontWeight="700">20</text>
            <text x="382" y="125" textAnchor="middle" fill={c.indigoInk} fontSize="10">next</text>
            <line x1="404" y1="121" x2="444" y2="121" stroke={c.indigoStroke} strokeWidth="2" markerEnd={`url(#${markerId})`} />

            {/* Node 3 */}
            <rect x="448" y="96" width="112" height="50" rx="8" fill={c.indigoFill} stroke={c.indigoStroke} strokeWidth="2" />
            <line x1="516" y1="96" x2="516" y2="146" stroke={c.indigoStroke} />
            <text x="482" y="126" textAnchor="middle" fill={c.indigoInk} fontSize="14" fontWeight="700">10</text>
            <text x="538" y="125" textAnchor="middle" fill={c.muted} fontSize="10">null</text>

            {/* nullptr cap */}
            <line x1="560" y1="121" x2="594" y2="121" stroke={c.arrow} strokeWidth="2" markerEnd={`url(#${markerId})`} />
            <text x="630" y="126" textAnchor="middle" fill={c.muted} fontSize="12" fontFamily="monospace" fontWeight="700">nullptr</text>
            <text x="340" y="194" textAnchor="middle" fill={c.muted} fontSize="11">
              {isEn ? 'Remember: head parameter MUST be Node*& so caller’s head updates!' : '牢记：函数参数必须写 Node*& head（指针的引用）才能更新外部 head！'}
            </text>
          </>
        );

      case 'inheritance-stl':
        return (
          <>
            <text x="340" y="23" textAnchor="middle" fill={c.indigoInk} fontSize="13" fontWeight="700">
              {isEn ? 'OOP Inheritance (is-a) & STL Container Time Complexity Map' : 'OOP 继承关系（is-a）与 STL 容器常用复杂度速查图'}
            </text>
            {/* Inheritance Tree */}
            <rect x="34" y="46" width="196" height="48" rx="10" fill={c.indigoFill} stroke={c.indigoStroke} strokeWidth="2" />
            <text x="132" y="67" textAnchor="middle" fill={c.indigoInk} fontSize="12" fontWeight="700">Base: Animal</text>
            <text x="132" y="84" textAnchor="middle" fill={c.muted} fontSize="10.5" fontFamily="monospace">protected: name_</text>
            <line x1="132" y1="132" x2="132" y2="98" stroke={c.indigoStroke} strokeWidth="2" markerEnd={`url(#${markerId})`} />
            <text x="168" y="118" fill={c.indigoInk} fontSize="10" fontWeight="700">is-a</text>
            <rect x="34" y="134" width="196" height="54" rx="10" fill={c.emeraldFill} stroke={c.emeraldStroke} strokeWidth="2" />
            <text x="132" y="156" textAnchor="middle" fill={c.emeraldInk} fontSize="12" fontWeight="700">Derived: Dog</text>
            <text x="132" y="174" textAnchor="middle" fill={c.emeraldInk} fontSize="10.5" fontFamily="monospace">inherits name_ + breed_</text>

            {/* STL Complexity Table Visual */}
            <rect x="266" y="46" width="390" height="142" rx="12" fill={c.card} stroke={c.border} strokeWidth="1.5" />
            <text x="284" y="68" fill={c.indigoInk} fontSize="11.5" fontWeight="700">STL Container</text>
            <text x="434" y="68" fill={c.indigoInk} fontSize="11.5" fontWeight="700">{isEn ? 'Lookup' : '查找'}</text>
            <text x="536" y="68" fill={c.indigoInk} fontSize="11.5" fontWeight="700">{isEn ? 'Best For' : '最适合'}</text>
            <line x1="276" y1="78" x2="646" y2="78" stroke={c.border} />

            <text x="284" y="100" fill={c.ink} fontSize="11" fontFamily="monospace">std::vector&lt;T&gt;</text>
            <text x="434" y="100" fill={c.emeraldInk} fontSize="11" fontWeight="700">O(1) [i]</text>
            <text x="536" y="100" fill={c.muted} fontSize="10.5">{isEn ? 'Default array' : '首选动态数组'}</text>

            <text x="284" y="126" fill={c.ink} fontSize="11" fontFamily="monospace">std::set / map</text>
            <text x="434" y="126" fill={c.amberInk} fontSize="11" fontWeight="700">O(log n)</text>
            <text x="536" y="126" fill={c.muted} fontSize="10.5">{isEn ? 'Auto-sorted' : '自动有序红黑树'}</text>

            <text x="284" y="152" fill={c.ink} fontSize="11" fontFamily="monospace">unordered_map</text>
            <text x="434" y="152" fill={c.emeraldInk} fontSize="11" fontWeight="700">Avg O(1)</text>
            <text x="536" y="152" fill={c.muted} fontSize="10.5">{isEn ? 'Hash frequency' : '哈希秒查词频'}</text>

            <text x="284" y="177" fill={c.ink} fontSize="11" fontFamily="monospace">std::list&lt;T&gt;</text>
            <text x="434" y="177" fill={c.roseInk} fontSize="11" fontWeight="700">O(n) scan</text>
            <text x="536" y="177" fill={c.muted} fontSize="10.5">{isEn ? 'O(1) mid-splice' : '中间 O(1) 拆插'}</text>
          </>
        );

      case 'stack-queue-circular':
        return (
          <>
            <text x="340" y="22" textAnchor="middle" fill={c.indigoInk} fontSize="13" fontWeight="700">
              {isEn ? 'Stack (LIFO Tower) vs Circular Queue (Modulo % Wrap)' : '图解对比：栈 Stack（一叠盘子 LIFO）vs 循环队列 Circular Queue（取模回绕）'}
            </text>
            {/* Left: Stack Tower */}
            <rect x="26" y="38" width="244" height="162" rx="12" fill={c.indigoFill} stroke={c.indigoStroke} strokeWidth="1.8" />
            <text x="148" y="58" textAnchor="middle" fill={c.indigoInk} fontSize="12" fontWeight="700">Stack (LIFO)</text>
            <rect x="86" y="76" width="124" height="28" rx="6" fill={c.amberFill} stroke={c.amberStroke} strokeWidth="2" />
            <text x="148" y="95" textAnchor="middle" fill={c.amberInk} fontSize="11.5" fontWeight="700">30  ← top()</text>
            <rect x="86" y="110" width="124" height="28" rx="6" fill={c.card} stroke={c.indigoStroke} />
            <text x="148" y="129" textAnchor="middle" fill={c.ink} fontSize="11.5">20</text>
            <rect x="86" y="144" width="124" height="28" rx="6" fill={c.card} stroke={c.indigoStroke} />
            <text x="148" y="163" textAnchor="middle" fill={c.ink} fontSize="11.5">10</text>
            <text x="148" y="191" textAnchor="middle" fill={c.muted} fontSize="10.5">push / pop {isEn ? 'only at TOP' : '只能从栈顶进出'}</text>

            {/* Right: Circular Queue Ring */}
            <rect x="296" y="38" width="362" height="162" rx="12" fill={c.emeraldFill} stroke={c.emeraldStroke} strokeWidth="1.8" />
            <text x="477" y="58" textAnchor="middle" fill={c.emeraldInk} fontSize="12" fontWeight="700">
              {isEn ? 'Circular Queue (CAP = 4, No False Overflow!)' : '循环数组队列（CAP = 4，消灭假溢出！）'}
            </text>
            {[0, 1, 2, 3].map((slot) => {
              const sx = 330 + slot * 74;
              const val = slot === 0 ? '5' : slot === 1 ? '2' : slot === 2 ? '3' : '4';
              const isFront = slot === 1;
              const isRear = slot === 0;
              return (
                <g key={slot}>
                  <rect
                    x={sx}
                    y="88"
                    width="64"
                    height="46"
                    rx="8"
                    fill={isFront ? c.indigoFill : isRear ? c.amberFill : c.card}
                    stroke={isFront ? c.indigoStroke : isRear ? c.amberStroke : c.emeraldStroke}
                    strokeWidth="2"
                  />
                  <text x={sx + 32} y="106" textAnchor="middle" fill={c.muted} fontSize="9.5" fontFamily="monospace">[{slot}]</text>
                  <text x={sx + 32} y="125" textAnchor="middle" fill={c.ink} fontSize="13" fontWeight="700">{val}</text>
                </g>
              );
            })}
            {/* Wrap arrow from [3] back to [0] */}
            <path d="M 584 136 C 584 170, 362 170, 362 138" fill="none" stroke={c.amberStroke} strokeWidth="2.2" markerEnd={`url(#${markerId})`} />
            <text x="474" y="186" textAnchor="middle" fill={c.emeraldInk} fontSize="11" fontFamily="monospace" fontWeight="700">
              rear = (3 + 1) % 4 = 0  (wrap!)
            </text>
            <text x="436" y="80" textAnchor="middle" fill={c.indigoInk} fontSize="10" fontWeight="700">front</text>
            <text x="362" y="80" textAnchor="middle" fill={c.amberInk} fontSize="10" fontWeight="700">wrapped!</text>
          </>
        );

      case 'bst-anatomy':
        return (
          <>
            <text x="340" y="22" textAnchor="middle" fill={c.indigoInk} fontSize="13" fontWeight="700">
              {isEn ? 'BST Invariant (Left < Root < Right) & Case 3 Deletion (In-Order Successor)' : 'BST 铁律（左 < 根 < 右）与双孩子删除：用右子树最小值（60）顶替 50！'}
            </text>
            {/* Edges */}
            <line x1="210" y1="62" x2="128" y2="112" stroke={c.border} strokeWidth="2" />
            <line x1="210" y1="62" x2="292" y2="112" stroke={c.border} strokeWidth="2" />
            <line x1="128" y1="112" x2="82" y2="162" stroke={c.border} strokeWidth="2" />
            <line x1="128" y1="112" x2="174" y2="162" stroke={c.border} strokeWidth="2" />
            <line x1="292" y1="112" x2="246" y2="162" stroke={c.emeraldStroke} strokeWidth="2.5" />
            <line x1="292" y1="112" x2="338" y2="162" stroke={c.border} strokeWidth="2" />

            {/* Nodes */}
            <circle cx="210" cy="62" r="22" fill={c.roseFill} stroke={c.roseStroke} strokeWidth="2.5" />
            <text x="210" y="67" textAnchor="middle" fill={c.roseInk} fontSize="13" fontWeight="700">50</text>
            <circle cx="128" cy="112" r="20" fill={c.indigoFill} stroke={c.indigoStroke} strokeWidth="2" />
            <text x="128" y="117" textAnchor="middle" fill={c.indigoInk} fontSize="12" fontWeight="700">30</text>
            <circle cx="292" cy="112" r="20" fill={c.indigoFill} stroke={c.indigoStroke} strokeWidth="2" />
            <text x="292" y="117" textAnchor="middle" fill={c.indigoInk} fontSize="12" fontWeight="700">70</text>
            <circle cx="82" cy="162" r="18" fill={c.card} stroke={c.border} strokeWidth="1.8" />
            <text x="82" y="167" textAnchor="middle" fill={c.ink} fontSize="11.5">20</text>
            <circle cx="174" cy="162" r="18" fill={c.card} stroke={c.border} strokeWidth="1.8" />
            <text x="174" y="167" textAnchor="middle" fill={c.ink} fontSize="11.5">40</text>
            <circle cx="246" cy="162" r="19" fill={c.emeraldFill} stroke={c.emeraldStroke} strokeWidth="2.5" />
            <text x="246" y="167" textAnchor="middle" fill={c.emeraldInk} fontSize="12" fontWeight="700">60</text>
            <circle cx="338" cy="162" r="18" fill={c.card} stroke={c.border} strokeWidth="1.8" />
            <text x="338" y="167" textAnchor="middle" fill={c.ink} fontSize="11.5">80</text>

            {/* Curved promotion arrow 60 -> 50 */}
            <path d="M 232 146 C 204 126, 200 100, 206 86" fill="none" stroke={c.emeraldStroke} strokeWidth="2.2" strokeDasharray="4 3" markerEnd={`url(#${markerId})`} />

            {/* Right explanation box */}
            <rect x="384" y="46" width="276" height="142" rx="12" fill={c.card} stroke={c.border} strokeWidth="1.5" />
            <text x="402" y="70" fill={c.indigoInk} fontSize="11.5" fontWeight="700">
              {isEn ? 'Height vs Depth:' : '深度 Depth vs 高度 Height：'}
            </text>
            <text x="402" y="90" fill={c.ink} fontSize="11">• Root (50): Depth = 0, Height = 2</text>
            <text x="402" y="109" fill={c.ink} fontSize="11">• Leaf (60): Depth = 2, Height = 0</text>
            <line x1="398" y1="122" x2="644" y2="122" stroke={c.border} />
            <text x="402" y="142" fill={c.emeraldInk} fontSize="11.5" fontWeight="700">
              {isEn ? 'In-Order (L -> Root -> R):' : '中序遍历永远升序：'}
            </text>
            <text x="402" y="162" fill={c.emeraldInk} fontSize="11.5" fontFamily="monospace">20, 30, 40, [50], 60, 70, 80</text>
            <text x="402" y="180" fill={c.muted} fontSize="10.5">
              {isEn ? '60 is next larger -> replaces 50!' : '60 紧挨 50 右边 → 完美接班人！'}
            </text>
          </>
        );

      case 'heap-array-bridge':
        return (
          <>
            <text x="340" y="22" textAnchor="middle" fill={c.indigoInk} fontSize="13" fontWeight="700">
              {isEn ? 'Max-Heap Tree <-> Flat Array (0-Indexed Math: 2i+1 & 2i+2)' : '堆的双重视角：逻辑上是完全二叉树，内存里就是连续数组（2i+1 / 2i+2）'}
            </text>
            {/* Mini Tree on left */}
            <line x1="160" y1="62" x2="96" y2="114" stroke={c.indigoStroke} strokeWidth="2" />
            <line x1="160" y1="62" x2="224" y2="114" stroke={c.indigoStroke} strokeWidth="2" />
            <line x1="96" y1="114" x2="62" y2="164" stroke={c.border} strokeWidth="2" />
            <line x1="96" y1="114" x2="130" y2="164" stroke={c.border} strokeWidth="2" />
            {[
              { x: 160, y: 62, v: '90', idx: '0', fill: c.amberFill, stroke: c.amberStroke, ink: c.amberInk },
              { x: 96, y: 114, v: '75', idx: '1', fill: c.indigoFill, stroke: c.indigoStroke, ink: c.indigoInk },
              { x: 224, y: 114, v: '60', idx: '2', fill: c.indigoFill, stroke: c.indigoStroke, ink: c.indigoInk },
              { x: 62, y: 164, v: '40', idx: '3', fill: c.emeraldFill, stroke: c.emeraldStroke, ink: c.emeraldInk },
              { x: 130, y: 164, v: '50', idx: '4', fill: c.emeraldFill, stroke: c.emeraldStroke, ink: c.emeraldInk },
            ].map((n) => (
              <g key={n.idx}>
                <circle cx={n.x} cy={n.y} r="19" fill={n.fill} stroke={n.stroke} strokeWidth="2" />
                <text x={n.x} y={n.y + 4} textAnchor="middle" fill={n.ink} fontSize="11.5" fontWeight="700">{n.v}</text>
                <text x={n.x + 22} y={n.y - 10} fill={c.muted} fontSize="9.5" fontFamily="monospace">i={n.idx}</text>
              </g>
            ))}

            {/* Right: Flat Array + Arcs */}
            <text x="470" y="54" textAnchor="middle" fill={c.muted} fontSize="11" fontWeight="700">
              {isEn ? 'Flat vector<int> in RAM (Zero Pointers!)' : '底层 vector<int> 数组（零指针开销！）'}
            </text>
            {[
              { i: 0, v: '90', fill: c.amberFill, st: c.amberStroke },
              { i: 1, v: '75', fill: c.indigoFill, st: c.indigoStroke },
              { i: 2, v: '60', fill: c.indigoFill, st: c.indigoStroke },
              { i: 3, v: '40', fill: c.emeraldFill, st: c.emeraldStroke },
              { i: 4, v: '50', fill: c.emeraldFill, st: c.emeraldStroke },
            ].map((cell) => {
              const cx = 300 + cell.i * 70;
              return (
                <g key={cell.i}>
                  <rect x={cx} y="76" width="62" height="44" rx="7" fill={cell.fill} stroke={cell.st} strokeWidth="2" />
                  <text x={cx + 31} y="93" textAnchor="middle" fill={c.muted} fontSize="9.5" fontFamily="monospace">[{cell.i}]</text>
                  <text x={cx + 31} y="111" textAnchor="middle" fill={c.ink} fontSize="13" fontWeight="700">{cell.v}</text>
                </g>
              );
            })}
            {/* Arcs from i=1 to 2*1+1=3 and 2*1+2=4 */}
            <path d="M 401 120 Q 471 154, 541 124" fill="none" stroke={c.emeraldStroke} strokeWidth="1.8" markerEnd={`url(#${markerId})`} />
            <path d="M 401 120 Q 506 168, 611 124" fill="none" stroke={c.emeraldStroke} strokeWidth="1.8" markerEnd={`url(#${markerId})`} />
            <text x="475" y="176" textAnchor="middle" fill={c.emeraldInk} fontSize="11" fontFamily="monospace" fontWeight="700">
              left(i)=2i+1 | right(i)=2i+2 | parent(i)=(i-1)/2
            </text>
            <text x="475" y="195" textAnchor="middle" fill={c.muted} fontSize="10.5">
              {isEn ? 'Bottom-Up buildHeap = O(n)!' : '从 n/2 - 1 倒着下沉建堆仅需 O(n)！'}
            </text>
          </>
        );

      case 'btree-split':
        return (
          <>
            <text x="340" y="22" textAnchor="middle" fill={c.indigoInk} fontSize="13" fontWeight="700">
              {isEn ? 'Order-3 B-Tree Rule 6 Split: Overflow [10 | 20 | 30] -> Promote Middle!' : 'Order-3 B-Tree 核心拆裂（Rule 6）：塞入第 3 个键超载 → 中间值 20 上推！'}
            </text>
            {/* Left: Overflow state */}
            <rect x="28" y="64" width="218" height="72" rx="10" fill={c.roseFill} stroke={c.roseStroke} strokeWidth="2.2" />
            <text x="137" y="84" textAnchor="middle" fill={c.roseInk} fontSize="11" fontWeight="700">
              {isEn ? 'OVERFLOW! (3 keys > max 2)' : '超载！Order-3 最多 2 个键'}
            </text>
            <rect x="44" y="94" width="56" height="30" rx="6" fill={c.card} stroke={c.roseStroke} />
            <text x="72" y="114" textAnchor="middle" fill={c.ink} fontSize="12.5" fontWeight="700">10</text>
            <rect x="109" y="94" width="56" height="30" rx="6" fill={c.amberFill} stroke={c.amberStroke} strokeWidth="2" />
            <text x="137" y="114" textAnchor="middle" fill={c.amberInk} fontSize="12.5" fontWeight="700">20 ▲</text>
            <rect x="174" y="94" width="56" height="30" rx="6" fill={c.card} stroke={c.roseStroke} />
            <text x="202" y="114" textAnchor="middle" fill={c.ink} fontSize="12.5" fontWeight="700">30</text>

            {/* Transition arrow */}
            <line x1="256" y1="100" x2="328" y2="100" stroke={c.amberStroke} strokeWidth="2.8" markerEnd={`url(#${markerId})`} />
            <text x="292" y="88" textAnchor="middle" fill={c.amberInk} fontSize="11" fontWeight="700">{isEn ? 'SPLIT!' : '上推拆裂'}</text>

            {/* Right: Balanced result */}
            <line x1="494" y1="86" x2="424" y2="132" stroke={c.emeraldStroke} strokeWidth="2" />
            <line x1="494" y1="86" x2="564" y2="132" stroke={c.emeraldStroke} strokeWidth="2" />

            <rect x="448" y="46" width="92" height="40" rx="8" fill={c.amberFill} stroke={c.amberStroke} strokeWidth="2.2" />
            <text x="494" y="71" textAnchor="middle" fill={c.amberInk} fontSize="13.5" fontWeight="700">[ 20 ]</text>

            <rect x="372" y="132" width="102" height="40" rx="8" fill={c.emeraldFill} stroke={c.emeraldStroke} strokeWidth="2" />
            <text x="423" y="157" textAnchor="middle" fill={c.emeraldInk} fontSize="13" fontWeight="700">[ 10 ]</text>

            <rect x="514" y="132" width="102" height="40" rx="8" fill={c.emeraldFill} stroke={c.emeraldStroke} strokeWidth="2" />
            <text x="565" y="157" textAnchor="middle" fill={c.emeraldInk} fontSize="13" fontWeight="700">[ 30 ]</text>

            <text x="494" y="194" textAnchor="middle" fill={c.emeraldInk} fontSize="11" fontWeight="700">
              {isEn ? 'Tree grows UPWARD — all leaves stay at identical depth!' : '树向上长高：所有叶子永远处于同一层，绝不退化成链！'}
            </text>
          </>
        );

      case 'hash-dijkstra':
        return (
          <>
            <text x="340" y="22" textAnchor="middle" fill={c.indigoInk} fontSize="13" fontWeight="700">
              {isEn ? 'Linear Probing Collision (mod 7) & Dijkstra Edge Relaxation' : '图解：线性探查哈希冲突（mod 7）& Dijkstra 最短路边松弛'}
            </text>
            {/* Left: Hash table */}
            <rect x="20" y="40" width="308" height="158" rx="12" fill={c.card} stroke={c.border} strokeWidth="1.5" />
            <text x="174" y="61" textAnchor="middle" fill={c.indigoInk} fontSize="11.5" fontWeight="700">
              {isEn ? 'Hash Table (CAP = 7): insert 10, then 17' : '7 槽哈希表：先插 10，再插 17（撞车！）'}
            </text>
            {[0, 1, 2, 3, 4, 5, 6].map((slot) => {
              const x = 34 + slot * 40;
              const val = slot === 3 ? '10' : slot === 4 ? '17' : '·';
              return (
                <g key={slot}>
                  <rect
                    x={x}
                    y="86"
                    width="35"
                    height="46"
                    rx="6"
                    fill={slot === 3 ? c.indigoFill : slot === 4 ? c.amberFill : c.cardAlt}
                    stroke={slot === 3 ? c.indigoStroke : slot === 4 ? c.amberStroke : c.border}
                    strokeWidth="1.8"
                  />
                  <text x={x + 17.5} y="102" textAnchor="middle" fill={c.muted} fontSize="9.5">[{slot}]</text>
                  <text x={x + 17.5} y="122" textAnchor="middle" fill={c.ink} fontSize="12" fontWeight="700">{val}</text>
                </g>
              );
            })}
            <path d="M 171 84 Q 191 66, 211 84" fill="none" stroke={c.roseStroke} strokeWidth="2" markerEnd={`url(#${markerId})`} />
            <text x="174" y="156" textAnchor="middle" fill={c.amberInk} fontSize="10.5" fontFamily="monospace">17 % 7 = 3 (taken!) -&gt; probe slot 4</text>
            <text x="174" y="178" textAnchor="middle" fill={c.muted} fontSize="10.5">{isEn ? 'Keep load factor α = n/m < 0.7' : '负载因子 α = n/m 超过 0.7 及时扩容'}</text>

            {/* Right: Dijkstra mini graph */}
            <rect x="346" y="40" width="316" height="158" rx="12" fill={c.emeraldFill} stroke={c.emeraldStroke} strokeWidth="1.8" />
            <text x="504" y="61" textAnchor="middle" fill={c.emeraldInk} fontSize="11.5" fontWeight="700">
              {isEn ? 'Dijkstra Relaxation: 0 -> 2 -> 1 beats 0 -> 1!' : 'Dijkstra 松弛：绕路 0→2→1 (共 3) 比直走 (4) 更短！'}
            </text>
            <line x1="398" y1="114" x2="508" y2="86" stroke={c.roseStroke} strokeWidth="2" strokeDasharray="4 3" />
            <line x1="398" y1="114" x2="484" y2="152" stroke={c.emeraldStroke} strokeWidth="2.5" />
            <line x1="484" y1="152" x2="532" y2="96" stroke={c.emeraldStroke} strokeWidth="2.5" />
            <line x1="532" y1="96" x2="616" y2="122" stroke={c.emeraldStroke} strokeWidth="2.5" />

            <text x="454" y="92" fill={c.roseInk} fontSize="10.5" fontWeight="700">w=4</text>
            <text x="430" y="146" fill={c.emeraldInk} fontSize="10.5" fontWeight="700">w=1</text>
            <text x="520" y="138" fill={c.emeraldInk} fontSize="10.5" fontWeight="700">w=2</text>
            <text x="580" y="102" fill={c.emeraldInk} fontSize="10.5" fontWeight="700">w=1</text>

            {[
              { x: 398, y: 114, id: '0', d: 'd=0' },
              { x: 484, y: 152, id: '2', d: 'd=1' },
              { x: 532, y: 96, id: '1', d: 'd=3' },
              { x: 616, y: 122, id: '3', d: 'd=4' },
            ].map((v) => (
              <g key={v.id}>
                <circle cx={v.x} cy={v.y} r="17" fill={c.card} stroke={c.emeraldStroke} strokeWidth="2" />
                <text x={v.x} y={v.y + 4} textAnchor="middle" fill={c.ink} fontSize="12" fontWeight="700">{v.id}</text>
                <text x={v.x} y={v.y + 30} textAnchor="middle" fill={c.emeraldInk} fontSize="9.5" fontWeight="700">{v.d}</text>
              </g>
            ))}
          </>
        );

      case 'bfs-rings-dag':
        return (
          <>
            <text x="340" y="22" textAnchor="middle" fill={c.indigoInk} fontSize="13" fontWeight="700">
              {isEn ? 'BFS Ripple Rings (Shortest Path) & 3-Color Digraph Cycle Check' : 'BFS 水波纹按层找最短好友链 & 有向图三色判环（0/1/2）'}
            </text>
            {/* Left: Concentric BFS Rings */}
            <circle cx="164" cy="118" r="76" fill={c.emeraldFill} stroke={c.emeraldStroke} strokeDasharray="5 4" strokeWidth="1.5" />
            <circle cx="164" cy="118" r="46" fill={c.indigoFill} stroke={c.indigoStroke} strokeWidth="1.8" />
            <circle cx="164" cy="118" r="18" fill={c.amberFill} stroke={c.amberStroke} strokeWidth="2.2" />
            <text x="164" y="122" textAnchor="middle" fill={c.amberInk} fontSize="11" fontWeight="700">You</text>
            <text x="164" y="84" textAnchor="middle" fill={c.indigoInk} fontSize="9.5" fontWeight="700">Dist 1</text>
            <text x="164" y="54" textAnchor="middle" fill={c.emeraldInk} fontSize="9.5" fontWeight="700">Dist 2 (Suggest!)</text>

            {/* Right: 3-Color DAG */}
            <rect x="306" y="42" width="352" height="154" rx="12" fill={c.card} stroke={c.border} strokeWidth="1.5" />
            <text x="482" y="64" textAnchor="middle" fill={c.indigoInk} fontSize="11.5" fontWeight="700">
              {isEn ? 'Why 3 Colors for Directed Cycles?' : '有向图为什么必须用三色判环？'}
            </text>
            <circle cx="364" cy="112" r="18" fill={c.amberFill} stroke={c.amberStroke} strokeWidth="2" />
            <text x="364" y="116" textAnchor="middle" fill={c.amberInk} fontSize="11" fontWeight="700">A (1)</text>
            <circle cx="468" cy="96" r="18" fill={c.amberFill} stroke={c.amberStroke} strokeWidth="2" />
            <text x="468" y="100" textAnchor="middle" fill={c.amberInk} fontSize="11" fontWeight="700">B (1)</text>
            <circle cx="586" cy="112" r="18" fill={c.emeraldFill} stroke={c.emeraldStroke} strokeWidth="2" />
            <text x="586" y="116" textAnchor="middle" fill={c.emeraldInk} fontSize="11" fontWeight="700">C (2)</text>
            <line x1="382" y1="108" x2="446" y2="98" stroke={c.indigoStroke} strokeWidth="2" markerEnd={`url(#${markerId})`} />
            <line x1="486" y1="99" x2="564" y2="110" stroke={c.emeraldStroke} strokeWidth="2" markerEnd={`url(#${markerId})`} />
            <path d="M 454 110 Q 414 148, 378 126" fill="none" stroke={c.roseStroke} strokeWidth="2.2" strokeDasharray="4 3" markerEnd={`url(#${markerId})`} />
            <text x="482" y="160" textAnchor="middle" fill={c.roseInk} fontSize="10.5" fontWeight="700">
              {isEn ? 'Back-edge to State 1 (Visiting) = CYCLE!' : '红虚线撞回“1 正在访问中”祖先 = 真环！'}
            </text>
            <text x="482" y="180" textAnchor="middle" fill={c.emeraldInk} fontSize="10.5">
              {isEn ? 'Hitting State 2 (Done) = Safe diamond DAG' : '撞到“2 已完成”只是汇合边，并非环！'}
            </text>
          </>
        );

      case 'vtable-slicing':
        return (
          <>
            <text x="340" y="22" textAnchor="middle" fill={c.indigoInk} fontSize="13" fontWeight="700">
              {isEn ? 'Object Slicing Trap vs Polymorphic Base* + vtable Dispatch' : '对象切片（Object Slicing）丢数据 vs Base* 指针 + vtable 动态派发'}
            </text>
            {/* Left: Slicing */}
            <rect x="20" y="42" width="298" height="154" rx="12" fill={c.roseFill} stroke={c.roseStroke} strokeWidth="2" />
            <text x="169" y="62" textAnchor="middle" fill={c.roseInk} fontSize="11.5" fontWeight="700">
              {isEn ? 'BAD: vector<Post> (By Value)' : '❌ 按值存放 vector<Post>（切片！）'}
            </text>
            <rect x="44" y="76" width="110" height="40" rx="6" fill={c.card} stroke={c.indigoStroke} />
            <text x="99" y="100" textAnchor="middle" fill={c.ink} fontSize="11">Post: msg_</text>
            <rect x="160" y="76" width="134" height="40" rx="6" fill={c.cardAlt} stroke={c.roseStroke} strokeDasharray="4 3" />
            <text x="227" y="100" textAnchor="middle" fill={c.roseInk} fontSize="11" fontWeight="700">✂️ author_ LOST!</text>
            <text x="169" y="148" textAnchor="middle" fill={c.roseInk} fontSize="10.5">
              {isEn ? 'Derived fields get sliced off on copy!' : '子类独有字段被硬生生切掉丢失！'}
            </text>
            <text x="169" y="172" textAnchor="middle" fill={c.muted} fontSize="10">Post p = incoming; // sliced!</text>

            {/* Right: vtable */}
            <rect x="342" y="42" width="318" height="154" rx="12" fill={c.emeraldFill} stroke={c.emeraldStroke} strokeWidth="2" />
            <text x="501" y="62" textAnchor="middle" fill={c.emeraldInk} fontSize="11.5" fontWeight="700">
              {isEn ? 'GOOD: vector<Post*> + virtual' : '✅ 指针 vector<Post*> + virtual'}
            </text>
            <rect x="358" y="84" width="84" height="36" rx="6" fill={c.card} stroke={c.emeraldStroke} />
            <text x="400" y="106" textAnchor="middle" fill={c.ink} fontSize="11" fontFamily="monospace">Post* p</text>
            <line x1="442" y1="102" x2="478" y2="102" stroke={c.emeraldStroke} strokeWidth="2" markerEnd={`url(#${markerId})`} />
            <rect x="466" y="76" width="184" height="58" rx="8" fill={c.card} stroke={c.emeraldStroke} strokeWidth="2" />
            <text x="558" y="96" textAnchor="middle" fill={c.emeraldInk} fontSize="10.5" fontWeight="700">IncomingPost (intact!)</text>
            <text x="558" y="114" textAnchor="middle" fill={c.indigoInk} fontSize="9.5" fontFamily="monospace">vptr -&gt; Incoming::toString()</text>
            <text x="501" y="166" textAnchor="middle" fill={c.emeraldInk} fontSize="10.5" fontWeight="700">
              {isEn ? 'Plus virtual ~Post() = safe delete!' : '再配 virtual ~Post() = 析构零泄漏！'}
            </text>
          </>
        );

      case 'qt-mvc-loop':
        return (
          <>
            <text x="340" y="22" textAnchor="middle" fill={c.indigoInk} fontSize="13" fontWeight="700">
              {isEn ? 'Qt Event-Driven Architecture: Signal -> Slot -> Model -> display() View' : 'Qt 桌面应用 MVC 循环：点击按钮（Signal）→ 槽函数（Slot）→ 改 Model → 重绘 View'}
            </text>
            <rect x="30" y="66" width="160" height="84" rx="12" fill={c.indigoFill} stroke={c.indigoStroke} strokeWidth="2" />
            <text x="110" y="96" textAnchor="middle" fill={c.indigoInk} fontSize="12.5" fontWeight="700">View (Qt UI)</text>
            <text x="110" y="116" textAnchor="middle" fill={c.muted} fontSize="10.5">QPushButton / Table</text>
            <text x="110" y="134" textAnchor="middle" fill={c.indigoInk} fontSize="10">User clicks button</text>

            <rect x="260" y="66" width="164" height="84" rx="12" fill={c.amberFill} stroke={c.amberStroke} strokeWidth="2" />
            <text x="342" y="96" textAnchor="middle" fill={c.amberInk} fontSize="12.5" fontWeight="700">Controller (Slot)</text>
            <text x="342" y="116" textAnchor="middle" fill={c.amberInk} fontSize="10.5" fontFamily="monospace">connect(btn, slot)</text>
            <text x="342" y="134" textAnchor="middle" fill={c.muted} fontSize="10">onAddFriendClick()</text>

            <rect x="494" y="66" width="160" height="84" rx="12" fill={c.emeraldFill} stroke={c.emeraldStroke} strokeWidth="2" />
            <text x="574" y="96" textAnchor="middle" fill={c.emeraldInk} fontSize="12.5" fontWeight="700">Model (C++ Data)</text>
            <text x="574" y="116" textAnchor="middle" fill={c.emeraldInk} fontSize="10.5">Network / User / Post</text>
            <text x="574" y="134" textAnchor="middle" fill={c.muted} fontSize="10">Zero Qt #includes!</text>

            <line x1="190" y1="98" x2="256" y2="98" stroke={c.indigoStroke} strokeWidth="2.2" markerEnd={`url(#${markerId})`} />
            <text x="223" y="88" textAnchor="middle" fill={c.indigoInk} fontSize="10" fontWeight="700">Signal</text>
            <line x1="424" y1="98" x2="490" y2="98" stroke={c.amberStroke} strokeWidth="2.2" markerEnd={`url(#${markerId})`} />
            <text x="457" y="88" textAnchor="middle" fill={c.amberInk} fontSize="10" fontWeight="700">Mutate</text>
            <path d="M 574 152 C 574 188, 110 188, 110 154" fill="none" stroke={c.emeraldStroke} strokeWidth="2.2" markerEnd={`url(#${markerId})`} />
            <text x="342" y="182" textAnchor="middle" fill={c.emeraldInk} fontSize="11" fontWeight="700">
              {isEn ? 'display() refreshes every widget from updated Model!' : '统一调用 display() 刷新整个界面，绝不同步遗漏！'}
            </text>
          </>
        );

      case 'ml-confusion':
        return (
          <>
            <text x="340" y="22" textAnchor="middle" fill={c.indigoInk} fontSize="13" fontWeight="700">
              {isEn ? 'Train/Test Split (Zero Leakage) & 2×2 Fairness Confusion Matrix' : '机器学习防数据泄露切分 & 2×2 混淆矩阵（TP / FP / TN / FN）'}
            </text>
            {/* Left: Split bar */}
            <rect x="24" y="48" width="268" height="146" rx="12" fill={c.card} stroke={c.border} strokeWidth="1.5" />
            <text x="158" y="70" textAnchor="middle" fill={c.indigoInk} fontSize="11.5" fontWeight="700">
              {isEn ? 'Strict Data Split' : '严格划分数据集'}
            </text>
            <rect x="42" y="86" width="168" height="36" rx="6" fill={c.indigoFill} stroke={c.indigoStroke} strokeWidth="2" />
            <text x="126" y="109" textAnchor="middle" fill={c.indigoInk} fontSize="11.5" fontWeight="700">Train (75%) -&gt; fit()</text>
            <rect x="214" y="86" width="60" height="36" rx="6" fill={c.amberFill} stroke={c.amberStroke} strokeWidth="2" />
            <text x="244" y="109" textAnchor="middle" fill={c.amberInk} fontSize="10.5" fontWeight="700">Test</text>
            <text x="158" y="150" textAnchor="middle" fill={c.roseInk} fontSize="10.5" fontWeight="700">
              {isEn ? 'NEVER fit() on Test data!' : '绝不能把测试集喂给 fit()！'}
            </text>
            <text x="158" y="172" textAnchor="middle" fill={c.muted} fontSize="10">FPR = FP / (FP + TN)</text>

            {/* Right: 2x2 Matrix */}
            <text x="488" y="54" textAnchor="middle" fill={c.indigoInk} fontSize="11" fontWeight="700">
              {isEn ? 'Predicted: Positive  |  Predicted: Negative' : '模型预测：正类 (1)   |   模型预测：负类 (0)'}
            </text>
            <rect x="336" y="66" width="150" height="58" rx="8" fill={c.emeraldFill} stroke={c.emeraldStroke} strokeWidth="2" />
            <text x="411" y="90" textAnchor="middle" fill={c.emeraldInk} fontSize="12.5" fontWeight="700">TP (True Pos)</text>
            <text x="411" y="110" textAnchor="middle" fill={c.emeraldInk} fontSize="10">{isEn ? 'Actual 1, Pred 1 ✓' : '真 1 猜 1 ✓'}</text>

            <rect x="498" y="66" width="150" height="58" rx="8" fill={c.amberFill} stroke={c.amberStroke} strokeWidth="2" />
            <text x="573" y="90" textAnchor="middle" fill={c.amberInk} fontSize="12.5" fontWeight="700">FN (Miss)</text>
            <text x="573" y="110" textAnchor="middle" fill={c.amberInk} fontSize="10">{isEn ? 'Actual 1, Pred 0 (Missed)' : '真 1 猜 0（漏报）'}</text>

            <rect x="336" y="134" width="150" height="58" rx="8" fill={c.roseFill} stroke={c.roseStroke} strokeWidth="2" />
            <text x="411" y="158" textAnchor="middle" fill={c.roseInk} fontSize="12.5" fontWeight="700">FP (False Alarm)</text>
            <text x="411" y="178" textAnchor="middle" fill={c.roseInk} fontSize="10">{isEn ? 'Actual 0, Pred 1 (False Pos)' : '真 0 猜 1（误判/冤枉）'}</text>

            <rect x="498" y="134" width="150" height="58" rx="8" fill={c.emeraldFill} stroke={c.emeraldStroke} strokeWidth="2" />
            <text x="573" y="158" textAnchor="middle" fill={c.emeraldInk} fontSize="12.5" fontWeight="700">TN (True Neg)</text>
            <text x="573" y="178" textAnchor="middle" fill={c.emeraldInk} fontSize="10">{isEn ? 'Actual 0, Pred 0 ✓' : '真 0 猜 0 ✓'}</text>
          </>
        );

      case 'stack-frame-overflow':
        return (
          <>
            <text x="340" y="22" textAnchor="middle" fill={c.indigoInk} fontSize="13" fontWeight="700">
              {isEn ? 'Stack Frame Anatomy: Why gets() Overflows UPWARD into Return Address!' : '栈帧内存剖面：为什么 gets() 向上越界会依次淹没标志位、哨兵与返回地址！'}
            </text>
            <text x="72" y="54" textAnchor="middle" fill={c.muted} fontSize="10.5" fontWeight="700">High Addr</text>
            <text x="72" y="186" textAnchor="middle" fill={c.muted} fontSize="10.5" fontWeight="700">Low Addr</text>

            {/* Stack layers high -> low */}
            <rect x="130" y="40" width="270" height="34" rx="6" fill={c.roseFill} stroke={c.roseStroke} strokeWidth="2.2" />
            <text x="265" y="61" textAnchor="middle" fill={c.roseInk} fontSize="11.5" fontFamily="monospace" fontWeight="700">Return Address [8B] 🎯</text>

            <rect x="130" y="78" width="270" height="32" rx="6" fill={c.amberFill} stroke={c.amberStroke} strokeWidth="2" />
            <text x="265" y="98" textAnchor="middle" fill={c.amberInk} fontSize="11.5" fontFamily="monospace" fontWeight="700">Stack Canary / Saved RBP 🛡️</text>

            <rect x="130" y="114" width="270" height="32" rx="6" fill={c.indigoFill} stroke={c.indigoStroke} strokeWidth="1.8" />
            <text x="265" y="134" textAnchor="middle" fill={c.indigoInk} fontSize="11.5" fontFamily="monospace">int auth_flag = 0 [4B]</text>

            <rect x="130" y="150" width="270" height="42" rx="6" fill={c.emeraldFill} stroke={c.emeraldStroke} strokeWidth="2" />
            <text x="265" y="176" textAnchor="middle" fill={c.emeraldInk} fontSize="11.5" fontFamily="monospace" fontWeight="700">char password[16]  (buffer)</text>

            {/* Upward overflow arrow */}
            <line x1="428" y1="184" x2="428" y2="54" stroke={c.roseStroke} strokeWidth="3.2" markerEnd={`url(#${markerId})`} />
            <rect x="448" y="48" width="212" height="142" rx="10" fill={c.card} stroke={c.border} strokeWidth="1.5" />
            <text x="464" y="72" fill={c.roseInk} fontSize="11.5" fontWeight="700">
              {isEn ? 'Overflow Direction ↑' : '越界写入方向 ↑（低 → 高）'}
            </text>
            <text x="464" y="96" fill={c.ink} fontSize="10.5">
              {isEn ? "• 17 'A's -> flips auth_flag!" : "• 17 个 'A' → 改写 auth_flag！"}
            </text>
            <text x="464" y="116" fill={c.ink} fontSize="10.5">
              {isEn ? '• 32+ bytes -> hijacks RIP!' : '• 32+ 字节 → 劫持返回地址！'}
            </text>
            <line x1="460" y1="128" x2="644" y2="128" stroke={c.border} />
            <text x="464" y="148" fill={c.emeraldInk} fontSize="11" fontWeight="700">
              {isEn ? '3 Modern Defenses:' : '现代三大防线：'}
            </text>
            <text x="464" y="168" fill={c.emeraldInk} fontSize="10.5">1. Canary  2. NX  3. ASLR</text>
            <text x="464" y="183" fill={c.muted} fontSize="10">+ fgets / std::string</text>
          </>
        );
    }
  };

  return (
    <div className="rounded-xl border border-indigo-500/30 overflow-hidden bg-slate-950/70">
      <svg
        viewBox="0 0 680 212"
        className="w-full h-auto block"
        role="img"
        aria-label={visualId}
        style={{ background: c.bg }}
      >
        <defs>
          <marker
            id={markerId}
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="6"
            markerHeight="6"
            orient="auto-start-reverse"
          >
            <path d="M 0 1 L 10 5 L 0 9 z" fill={c.arrow} />
          </marker>
        </defs>
        {renderSvgContent()}
      </svg>
    </div>
  );
};
