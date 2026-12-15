import React, { useState } from 'react';
import { CheckCircle2, KeyRound, Lock, Shield, ShieldAlert, Terminal } from 'lucide-react';
import { useProgress } from '../../store/progress';
import { useLang } from '../../store/language';

// Fast BigInt modular exponentiation for LIVE RSA 19-digit decryption!
function modPow(base: bigint, exp: bigint, mod: bigint): bigint {
  let result = 1n;
  let b = base % mod;
  let e = exp;
  while (e > 0n) {
    if (e & 1n) result = (result * b) % mod;
    e >>= 1n;
    b = (b * b) % mod;
  }
  return result;
}

const GRANTED_LE = [0x98, 0x04, 0x00, 0x00, 0x01, 0x00, 0x00, 0x00];
const DEFAULT_RET_LE = [0xc0, 0x03, 0x00, 0x00, 0x01, 0x00, 0x00, 0x00];

function hexByte(n: number): string {
  return n.toString(16).padStart(2, '0').toUpperCase();
}

export const World62SecurityLab: React.FC = () => {
  const [tab, setTab] = useState<'overflow' | 'rsa'>('overflow');
  const { recordGameLabDone } = useProgress();
  const { t } = useLang();

  // Stage 1: Buffer Overflow Triple Strike
  const [mission, setMission] = useState<1 | 2 | 3>(1);
  const [inputMode, setInputMode] = useState<'ascii' | 'hex'>('ascii');
  const [payloadText, setPayloadText] = useState('AAAAAAAAAAAAAAAAA'); // 17 A's
  const [canaryOn, setCanaryOn] = useState(false);
  const [aslrOn, setAslrOn] = useState(false);
  const [runOutcome, setRunOutcome] = useState<{ status: 'idle' | 'granted' | 'blocked' | 'denied'; msg: string }>({
    status: 'idle',
    msg: '点击下方「注入并运行」或预设 Payload，观察栈帧字节如何从低地址 password[16] 溢出淹没 auth_flag 与 Return Address！',
  });

  // Stage 2: RSA Live Decryption
  const [rsaStep, setRsaStep] = useState(0);
  const [decryptedBig, setDecryptedBig] = useState<string | null>(null);

  // Parse bytes strictly so invalid hex tokens aren't silently mangled
  const { rawBytes, invalidHexTokens } = (() => {
    if (inputMode === 'ascii') {
      return {
        rawBytes: [...payloadText].map((ch) => ch.charCodeAt(0) & 0xff),
        invalidHexTokens: [] as string[],
      };
    }
    const tokens = payloadText.trim().split(/\s+/).filter(Boolean);
    const bytes: number[] = [];
    const bad: string[] = [];
    for (const tok of tokens) {
      if (/^[0-9a-fA-F]{1,2}$/.test(tok)) {
        bytes.push(parseInt(tok, 16) & 0xff);
      } else {
        bad.push(tok);
      }
    }
    return { rawBytes: bytes, invalidHexTokens: bad };
  })();

  // Map bytes onto stack layout:
  // [0..15] password[16]
  // [16..19] auth_flag (4B little-endian)
  // [20..23] PFP / canary (4B simplified for clean teaching grid)
  // [24..31] Return Address (8B little-endian)
  const passwordBytes = Array.from({ length: 16 }, (_, i) => rawBytes[i] ?? 0x00);
  const authBytes = Array.from({ length: 4 }, (_, i) => rawBytes[16 + i] ?? 0x00);
  const canaryBytes = Array.from({ length: 4 }, (_, i) => rawBytes[20 + i] ?? (canaryOn ? 0xde : 0x00));
  const retBytes = Array.from({ length: 8 }, (_, i) => rawBytes[24 + i] ?? DEFAULT_RET_LE[i]);

  const authFlagVal =
    authBytes[0] + (authBytes[1] << 8) + (authBytes[2] << 16) + ((authBytes[3] << 24) >>> 0);
  const canaryCorrupted = canaryOn && rawBytes.length > 20;
  const retMatchesGranted =
    retBytes.length === 8 && retBytes.every((b, idx) => b === GRANTED_LE[idx]);

  const runExploit = () => {
    if (inputMode === 'hex' && invalidHexTokens.length > 0) {
      setRunOutcome({
        status: 'denied',
        msg: `⚠️ Hex 格式错误：发现无效字节 token（${invalidHexTokens.slice(0, 3).join(', ')}）。请按两位十六进制空格分隔输入，例如 41 41 01！`,
      });
      return;
    }
    if (canaryCorrupted) {
      setRunOutcome({
        status: 'blocked',
        msg: '🐤 Stack Canary 护盾立功！检测到哨兵字节被篡改，函数返回前立刻触发 __stack_chk_fail 中止，拦截溢出攻击！',
      });
      return;
    }

    if (mission === 1) {
      if (authFlagVal !== 0) {
        setRunOutcome({
          status: 'granted',
          msg: `🔓 Problem 1 攻破！输入溢出覆盖 auth_flag = ${authFlagVal} (0x${authFlagVal.toString(
            16
          ).toUpperCase()}) != 0，成功绕过密码检查打印 Access Granted!`,
        });
      } else {
        setRunOutcome({
          status: 'denied',
          msg: '❌ auth_flag 仍为 0，Access Denied。试试输入 17 或 18 个 A 越过 16 字节边界！',
        });
      }
      return;
    }

    if (mission === 2) {
      if (authFlagVal === 1) {
        setRunOutcome({
          status: 'granted',
          msg: '🔓 Problem 2 攻破！通过 hex2raw 精准注入原始字节 0x01，auth_flag == 1 完美骗过 assert(auth_flag == 0 || auth_flag == 1)！',
        });
      } else if (authFlagVal !== 0) {
        setRunOutcome({
          status: 'blocked',
          msg: `💥 ASSERTION FAILED！你的 auth_flag = ${authFlagVal}（键盘打字符 '1' 是 0x31=49），不是 0 或 1，程序触发 assert 崩溃！请切到 Hex 模式注入 01！`,
        });
      } else {
        setRunOutcome({
          status: 'denied',
          msg: '❌ auth_flag = 0，Access Denied。',
        });
      }
      return;
    }

    // Mission 3: Return Address Hijack!
    if (retMatchesGranted) {
      if (aslrOn) {
        setRunOutcome({
          status: 'blocked',
          msg: '🎲 ASLR 防御拦截！由于地址空间随机化开启，本次运行 granted() 实际位于随机地址 0x0000000104a8c498，硬编码小端地址跳飞崩溃！',
        });
      } else {
        setRunOutcome({
          status: 'granted',
          msg: '🏆 Problem 3 Extra Credit 终极通关！小端序 98 04 00 00 01 00 00 00 精准覆写 Return Address，CPU 弹栈直接跳进 granted()！已解锁终极 3 星徽章！',
        });
        recordGameLabDone('w62-security', 3);
      }
    } else {
      setRunOutcome({
        status: 'denied',
        msg: '❌ Return Address 尚未指向 granted()（0x0000000100000498）。提示：填满前 24 字节后按小端序写入 98 04 00 00 01 00 00 00！',
      });
    }
  };

  const loadPreset = (m: 1 | 2 | 3) => {
    setMission(m);
    setRunOutcome({ status: 'idle', msg: `已切换到 Mission ${m}，可手动修改或直接点击「注入并运行」！` });
    if (m === 1) {
      setInputMode('ascii');
      setPayloadText('AAAAAAAAAAAAAAAAA'); // 17 A's -> 65
    } else if (m === 2) {
      setInputMode('hex');
      setPayloadText('41 41 41 41 41 41 41 41 41 41 41 41 41 41 41 41 01 00 00 00');
    } else {
      setInputMode('hex');
      setPayloadText(
        '41 41 41 41 41 41 41 41 41 41 41 41 41 41 41 41 00 00 00 00 00 00 00 00 98 04 00 00 01 00 00 00'
      );
    }
  };

  const runLiveRsa = () => {
    // Mike's REAL HW7 Part 2 numbers!
    const n = 8876044532898802067n;
    const c = 4504511121101132917n;
    const d = 296676241933172437n;
    const m = modPow(c, d, n);
    setDecryptedBig(m.toString());
    setRsaStep(3);
    recordGameLabDone('w62-security', 3);
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap gap-2">
        <button
          onClick={() => setTab('overflow')}
          className={`px-4 py-2 rounded-xl text-xs font-semibold border transition ${
            tab === 'overflow'
              ? 'bg-rose-600 border-rose-400 text-white'
              : 'bg-slate-900 border-slate-800 text-slate-300'
          }`}
        >
          {t('1. HW7 Part 1：Buffer Overflow 栈帧三连击', '1. HW7 Part 1: Buffer Overflow Triple Strike')}
        </button>
        <button
          onClick={() => setTab('rsa')}
          className={`px-4 py-2 rounded-xl text-xs font-semibold border transition ${
            tab === 'rsa'
              ? 'bg-rose-600 border-rose-400 text-white'
              : 'bg-slate-900 border-slate-800 text-slate-300'
          }`}
        >
          {t('2. HW7 Part 2：实时 RSA 19 位破译（彩蛋 42）', '2. HW7 Part 2: Live 19-Digit RSA Decryption (42)')}
        </button>
      </div>

      {/* STAGE 1: Buffer Overflow */}
      {tab === 'overflow' && (
        <div className="rounded-2xl border border-slate-800 bg-slate-900/85 p-6 space-y-5">
          {/* Mission selector & Defense toggles */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap gap-2">
              {(
                [
                  { id: 1, label: 'Mission 1: 17 个 A 绕过 auth_flag' },
                  { id: 2, label: 'Mission 2: hex2raw 01 过 assert' },
                  { id: 3, label: 'Mission 3 (EC): 小端劫持 granted()' },
                ] as const
              ).map((m) => (
                <button
                  key={m.id}
                  onClick={() => loadPreset(m.id)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition ${
                    mission === m.id
                      ? 'bg-rose-600 border-rose-400 text-white'
                      : 'bg-slate-950 border-slate-800 text-slate-300 hover:border-slate-600'
                  }`}
                >
                  {m.label}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => setCanaryOn((v) => !v)}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold border flex items-center gap-1.5 transition ${
                  canaryOn
                    ? 'bg-emerald-600/30 border-emerald-400 text-emerald-200'
                    : 'bg-slate-950 border-slate-700 text-slate-400'
                }`}
              >
                <Shield className="w-3.5 h-3.5" /> Canary {canaryOn ? 'ON' : 'OFF'}
              </button>
              <button
                onClick={() => setAslrOn((v) => !v)}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold border flex items-center gap-1.5 transition ${
                  aslrOn
                    ? 'bg-emerald-600/30 border-emerald-400 text-emerald-200'
                    : 'bg-slate-950 border-slate-700 text-slate-400'
                }`}
              >
                <Lock className="w-3.5 h-3.5" /> ASLR {aslrOn ? 'ON' : 'OFF'}
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            {/* Left Payload Injector */}
            <div className="lg:col-span-5 space-y-4">
              <div className="rounded-xl bg-slate-950 border border-slate-800 p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono text-rose-300 flex items-center gap-1.5">
                    <Terminal className="w-3.5 h-3.5" /> Payload 注入器（{rawBytes.length} 字节）
                  </span>
                  <div className="flex gap-1">
                    <button
                      onClick={() => setInputMode('ascii')}
                      className={`px-2 py-0.5 rounded text-[11px] font-mono ${
                        inputMode === 'ascii' ? 'bg-indigo-600 text-white' : 'bg-slate-800 text-slate-400'
                      }`}
                    >
                      ASCII
                    </button>
                    <button
                      onClick={() => setInputMode('hex')}
                      className={`px-2 py-0.5 rounded text-[11px] font-mono ${
                        inputMode === 'hex' ? 'bg-indigo-600 text-white' : 'bg-slate-800 text-slate-400'
                      }`}
                    >
                      HEX (hex2raw)
                    </button>
                  </div>
                </div>

                <textarea
                  rows={4}
                  value={payloadText}
                  onChange={(e) => setPayloadText(e.target.value)}
                  className="w-full p-3 rounded-lg bg-slate-900 border border-slate-700 font-mono text-xs text-emerald-300 focus:outline-none focus:border-rose-500"
                />

                <div className="text-[11px] font-mono text-slate-400 space-y-1">
                  <div>target granted() = 0x0000000100000498</div>
                  <div>Little-Endian = 98 04 00 00 01 00 00 00</div>
                </div>

                <button
                  onClick={runExploit}
                  className="w-full py-2.5 rounded-xl bg-rose-600 hover:bg-rose-500 text-white text-sm font-bold transition shadow-lg shadow-rose-950/50"
                >
                  ⚡ {t('注入 gets(password) 并执行', 'Inject Payload into gets(password) & Run')}
                </button>
              </div>

              <div
                className={`p-4 rounded-xl border text-sm leading-relaxed ${
                  runOutcome.status === 'granted'
                    ? 'bg-emerald-950/45 border-emerald-400 text-emerald-100 font-semibold'
                    : runOutcome.status === 'blocked'
                    ? 'bg-amber-950/40 border-amber-400 text-amber-100'
                    : runOutcome.status === 'denied'
                    ? 'bg-rose-950/35 border-rose-500/60 text-rose-200'
                    : 'bg-slate-950 border-slate-800 text-slate-300'
                }`}
              >
                {runOutcome.msg}
              </div>
            </div>

            {/* Right: Live High->Low Stack Frame Memory Grid */}
            <div className="lg:col-span-7 rounded-2xl bg-slate-950 border border-rose-500/30 p-5 space-y-3 font-mono">
              <div className="flex items-center justify-between text-xs text-slate-400 border-b border-slate-800 pb-2">
                <span>STACK FRAME（高地址在上 ↑ · 溢出自下往上淹没！）</span>
                <span>1 格 = 1 Byte</span>
              </div>

              {/* Return Address */}
              <div
                className={`p-3 rounded-xl border ${
                  retMatchesGranted
                    ? 'bg-emerald-950/40 border-emerald-400'
                    : rawBytes.length > 24
                    ? 'bg-rose-950/40 border-rose-500'
                    : 'bg-slate-900 border-indigo-500/40'
                }`}
              >
                <div className="flex justify-between text-[11px] mb-1.5">
                  <span className="text-indigo-300 font-bold">Return Address [8B]（控制流跳转目标）</span>
                  <span className="text-slate-500">offset +24..+31</span>
                </div>
                <div className="grid grid-cols-8 gap-1.5">
                  {retBytes.map((b, i) => (
                    <div
                      key={i}
                      className={`py-1.5 rounded text-center text-xs font-bold ${
                        rawBytes.length > 24 + i
                          ? 'bg-rose-500/30 text-amber-200 border border-rose-400'
                          : 'bg-slate-950 text-slate-300 border border-slate-800'
                      }`}
                    >
                      {hexByte(b)}
                    </div>
                  ))}
                </div>
              </div>

              {/* Canary / PFP */}
              <div
                className={`p-3 rounded-xl border ${
                  canaryCorrupted
                    ? 'bg-amber-950/50 border-amber-400 animate-pulse'
                    : canaryOn
                    ? 'bg-emerald-950/25 border-emerald-500/40'
                    : 'bg-slate-900/60 border-slate-800'
                }`}
              >
                <div className="flex justify-between text-[11px] mb-1.5">
                  <span className={canaryOn ? 'text-emerald-300 font-bold' : 'text-slate-500'}>
                    {canaryOn ? '🐤 Stack Canary 哨兵 [4B]' : 'PFP / Padding [4B]'}
                  </span>
                  <span className="text-slate-500">offset +20..+23</span>
                </div>
                <div className="grid grid-cols-4 gap-1.5">
                  {canaryBytes.map((b, i) => (
                    <div
                      key={i}
                      className="py-1 rounded text-center text-xs bg-slate-950 text-slate-300 border border-slate-800"
                    >
                      {hexByte(b)}
                    </div>
                  ))}
                </div>
              </div>

              {/* auth_flag */}
              <div
                className={`p-3 rounded-xl border ${
                  authFlagVal !== 0 ? 'bg-rose-950/40 border-rose-500' : 'bg-slate-900 border-slate-700'
                }`}
              >
                <div className="flex justify-between text-[11px] mb-1.5">
                  <span className="text-amber-300 font-bold">
                    int auth_flag [4B] = {authFlagVal} (0x{authFlagVal.toString(16).toUpperCase()})
                  </span>
                  <span className="text-slate-500">offset +16..+19</span>
                </div>
                <div className="grid grid-cols-4 gap-1.5">
                  {authBytes.map((b, i) => (
                    <div
                      key={i}
                      className={`py-1.5 rounded text-center text-xs font-bold ${
                        rawBytes.length > 16 + i
                          ? 'bg-rose-500/35 text-rose-100 border border-rose-400'
                          : 'bg-slate-950 text-slate-400 border border-slate-800'
                      }`}
                    >
                      {hexByte(b)}
                    </div>
                  ))}
                </div>
              </div>

              {/* password[16] */}
              <div className="p-3 rounded-xl border border-slate-700 bg-slate-900">
                <div className="flex justify-between text-[11px] mb-1.5">
                  <span className="text-emerald-300 font-bold">char password[16]（缓冲区起点）</span>
                  <span className="text-slate-500">offset +0..+15</span>
                </div>
                <div className="grid grid-cols-8 gap-1.5">
                  {passwordBytes.map((b, i) => (
                    <div
                      key={i}
                      className={`py-1 rounded text-center text-xs ${
                        i < rawBytes.length
                          ? 'bg-emerald-500/20 text-emerald-200 border border-emerald-500/40'
                          : 'bg-slate-950 text-slate-600 border border-slate-800'
                      }`}
                    >
                      {hexByte(b)}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* STAGE 2: RSA 42 Live Decryption */}
      {tab === 'rsa' && (
        <div className="rounded-2xl border border-slate-800 bg-slate-900/85 p-6 space-y-5">
          <div className="flex items-center gap-2 text-white font-bold">
            <KeyRound className="w-5 h-5 text-amber-400" />
            HW7 Part 2 真机实时复现：破译 Fresh Mann 的 19 位 RSA 密文！
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 font-mono text-xs">
            <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-1.5">
              <div className="text-indigo-300 font-bold">Step 1 · 截获公钥与密文</div>
              <div className="text-slate-300">n = 8876044532898802067</div>
              <div className="text-slate-300">e = 3267000013</div>
              <div className="text-amber-300">c = 4504511121101132917</div>
            </div>

            <div
              className={`p-4 rounded-xl border space-y-1.5 transition ${
                rsaStep >= 1
                  ? 'bg-emerald-950/30 border-emerald-500/50'
                  : 'bg-slate-950/60 border-slate-800 opacity-60'
              }`}
            >
              <div className="text-emerald-300 font-bold">Step 2 · 质因数分解 n = p × q</div>
              <div className="text-slate-200">p = 1500450271</div>
              <div className="text-slate-200">q = 5915587277</div>
              <div className="text-slate-400">φ(n) = (p-1)(q-1)</div>
            </div>

            <div
              className={`p-4 rounded-xl border space-y-1.5 transition ${
                rsaStep >= 2
                  ? 'bg-amber-950/30 border-amber-500/50'
                  : 'bg-slate-950/60 border-slate-800 opacity-60'
              }`}
            >
              <div className="text-amber-300 font-bold">Step 3 · 扩展欧几里得求私钥 d</div>
              <div className="text-slate-200">d·e ≡ 1 (mod φ(n))</div>
              <div className="text-amber-200">d = 296676241933172437</div>
            </div>
          </div>

          <div className="flex flex-wrap gap-3">
            <button
              onClick={() => setRsaStep(1)}
              className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-white"
            >
              1. 分解 p × q
            </button>
            <button
              onClick={() => setRsaStep(2)}
              className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-white"
            >
              2. 求解私钥 d
            </button>
            <button
              onClick={runLiveRsa}
              className="px-5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-xs font-bold text-white shadow-lg"
            >
              🔓 3. 浏览器 BigInt 实时执行 m = cᵈ mod n！
            </button>
          </div>

          {decryptedBig && (
            <div className="p-5 rounded-2xl bg-emerald-950/45 border border-emerald-400 space-y-2">
              <div className="text-xs font-mono text-emerald-300 flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4" /> LIVE BigInt 模幂计算结果：
              </div>
              <div className="text-2xl md:text-3xl font-mono font-extrabold text-white tracking-wider">
                m = {decryptedBig}
              </div>
              <p className="text-sm text-emerald-100">
                🎉 《银河系漫游指南》彩蛋——生命、宇宙以及一切的终极答案：<strong>42</strong>！因为 64 位模数容易被现代计算机分解，现实 HTTPS 必须使用 2048-bit 以上的大素数（并面向 Shor 量子算法向后量子密码演进）。
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
