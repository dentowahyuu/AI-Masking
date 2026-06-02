'use client';

import { useState, useCallback } from 'react';

const SHELL_LANGS = ['bash', 'sh', 'shell', 'zsh', 'fish', 'terminal', 'cmd', 'powershell'];

interface CodeBlockProps {
  lang: string;
  content: string;
}

export function CodeBlock({ lang, content }: CodeBlockProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(content);
    } catch {
      const el = document.createElement('textarea');
      el.value = content;
      document.body.appendChild(el);
      el.select();
      document.execCommand('copy');
      document.body.removeChild(el);
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }, [content]);

  const isShell = SHELL_LANGS.includes(lang.toLowerCase());

  return (
    <div className="my-2 rounded-lg overflow-hidden border border-neutral-700/60 bg-black shadow-lg">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-1.5 bg-neutral-900/80 border-b border-neutral-800/60">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-neutral-700" />
          <span className="w-2.5 h-2.5 rounded-full bg-neutral-600" />
          <span className="w-2.5 h-2.5 rounded-full bg-neutral-500" />
          <span className="ml-2 text-[11px] font-mono text-neutral-400 tracking-wider uppercase select-none">
            {isShell ? '$ terminal' : lang}
          </span>
        </div>

        <button
          onClick={handleCopy}
          className={`
            flex items-center gap-1.5 px-2.5 py-1 rounded text-[11px] font-medium
            transition-all duration-200 select-none
            ${copied
              ? 'bg-neutral-700/60 text-neutral-200 border border-neutral-600/50'
              : 'bg-neutral-800/60 text-neutral-400 border border-neutral-700/40 hover:bg-neutral-700 hover:text-neutral-200 hover:border-neutral-500'
            }
          `}
        >
          {copied ? (
            <>
              <svg className="w-3 h-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <polyline points="20 6 9 17 4 12" />
              </svg>
              Tersalin!
            </>
          ) : (
            <>
              <svg className="w-3 h-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
                <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
              </svg>
              Salin
            </>
          )}
        </button>
      </div>

      {/* Code content */}
      <pre
        className="p-4 text-[13px] leading-relaxed font-mono text-neutral-300 whitespace-pre overflow-x-auto overflow-y-auto max-h-[400px]"
        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' } as React.CSSProperties}
      >
        <code>{content}</code>
      </pre>
    </div>
  );
}