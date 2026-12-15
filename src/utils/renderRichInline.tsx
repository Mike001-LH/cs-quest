import React from 'react';

/**
 * Safely renders inline **bold** (including bold spans containing C++ `*` pointers
 * or multiplication like `**\`Node*& head\`**`) and `inline code` pills.
 */
export function renderRichInline(text: string): React.ReactNode {
  const parts = text.split(/(\*\*(?:(?!\*\*).)+\*\*|`[^`]+`)/g);
  return parts.map((part, i) => {
    if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
      const inner = part.slice(2, -2);
      return (
        <strong key={i} className="font-bold text-white">
          {renderRichInline(inner)}
        </strong>
      );
    }
    if (part.startsWith('`') && part.endsWith('`') && part.length > 2) {
      return (
        <code
          key={i}
          className="px-1.5 py-0.5 mx-0.5 rounded bg-indigo-500/20 text-indigo-200 font-mono text-[0.9em]"
        >
          {part.slice(1, -1)}
        </code>
      );
    }
    return <React.Fragment key={i}>{part}</React.Fragment>;
  });
}
