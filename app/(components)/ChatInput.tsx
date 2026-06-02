'use client';

import { useEffect, useRef } from 'react';

interface ChatInputProps {
  input: string;
  isLoading: boolean;
  onChange: (value: string) => void;
  onSubmit: (e?: React.FormEvent) => void;
  onStop: () => void;
}

export function ChatInput({ input, isLoading, onChange, onSubmit, onStop }: ChatInputProps) {
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  // Auto-resize textarea
  useEffect(() => {
    const textarea = textareaRef.current;
    if (!textarea) return;
    textarea.style.height = '40px';
    textarea.style.height = `${Math.min(textarea.scrollHeight, 200)}px`;
  }, [input]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      onSubmit();
    }
  };

  // Expose focus method via ref (optional, useful for edit functionality)
  // Parent can call focus via a callback if needed

  const handleSubmitClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    onSubmit();
  };

  return (
    <footer className="p-4 bg-neutral-900 border-t border-neutral-800 shrink-0">
      <div className="max-w-4xl w-full mx-auto flex gap-2 items-end">
        <div className="flex-1 relative flex items-end">
          <textarea
            ref={textareaRef}
            value={input}
            onChange={(e) => onChange(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Tanyakan sesuatu pada Diddy..."
            rows={1}
            className="w-full px-4 py-2.5 rounded-lg bg-neutral-950 border border-neutral-800 text-neutral-100 placeholder-neutral-500 focus:outline-none focus:border-neutral-500 transition-all resize-none min-h-[40px] overflow-y-auto"
            disabled={isLoading}
            style={{ height: '40px' }}
          />
        </div>

        {isLoading ? (
          <button
            type="button"
            onClick={(e) => { e.preventDefault(); onStop(); }}
            className="px-5 bg-rose-600 hover:bg-rose-500 rounded-lg font-medium transition-colors text-white h-[40px] flex items-center justify-center gap-1 text-sm shadow-md"
          >
            <span className="w-2.5 h-2.5 bg-white rounded-sm animate-pulse inline-block" />
            Stop
          </button>
        ) : (
          <button
            type="button"
            disabled={!input.trim()}
            onClick={handleSubmitClick}
            className="px-5 bg-neutral-200 hover:bg-neutral-300 disabled:bg-neutral-800 disabled:text-neutral-500 rounded-lg font-medium transition-colors text-neutral-900 h-[40px] flex items-center justify-center text-sm"
          >
            Kirim
          </button>
        )}
      </div>
    </footer>
  );
}