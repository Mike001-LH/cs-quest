import React, { createContext, useContext, useEffect, useState } from 'react';

export type OSPlatform = 'mac' | 'windows';

const OS_STORAGE_KEY = 'cs_quest_os_v1';

function detectInitialOs(): OSPlatform {
  try {
    const saved = localStorage.getItem(OS_STORAGE_KEY);
    if (saved === 'mac' || saved === 'windows') return saved;
    if (typeof navigator !== 'undefined') {
      const ua = (navigator.userAgent || '').toLowerCase();
      if (ua.includes('win')) return 'windows';
    }
  } catch {
    // ignore
  }
  return 'mac';
}

interface PlatformContextValue {
  os: OSPlatform;
  setOs: (os: OSPlatform) => void;
  toggleOs: () => void;
  isMac: boolean;
  modKey: string;
  debuggerCmd: string;
  terminalName: string;
}

const PlatformContext = createContext<PlatformContextValue | null>(null);

export function PlatformProvider({ children }: { children: React.ReactNode }) {
  const [os, setOsState] = useState<OSPlatform>(detectInitialOs);

  useEffect(() => {
    try {
      localStorage.setItem(OS_STORAGE_KEY, os);
    } catch {
      // ignore
    }
  }, [os]);

  const isMac = os === 'mac';
  const value: PlatformContextValue = {
    os,
    setOs: (next) => setOsState(next),
    toggleOs: () => setOsState((prev) => (prev === 'mac' ? 'windows' : 'mac')),
    isMac,
    modKey: isMac ? '⌘' : 'Ctrl',
    debuggerCmd: isMac ? 'lldb' : 'gdb',
    terminalName: isMac ? 'macOS Terminal' : 'Cygwin Terminal / Git Bash',
  };

  return <PlatformContext.Provider value={value}>{children}</PlatformContext.Provider>;
}

export function usePlatform() {
  const ctx = useContext(PlatformContext);
  if (!ctx) throw new Error('usePlatform must be used inside PlatformProvider');
  return ctx;
}
