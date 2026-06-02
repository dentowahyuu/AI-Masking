'use client';

export function ChatHeader() {
  const model = process.env.NEXT_PUBLIC_OLLAMA_MODEL || 'qwen2.5:7b';

  return (
    <header className="p-4 bg-neutral-900 border-b border-neutral-800 shadow-md flex justify-between items-center shrink-0">
      <div>
        <h1 className="text-xl font-bold text-neutral-100">🍰 DiddyAI Portal</h1>
        <p className="text-xs text-neutral-400">Artificial Intelligence Assistant</p>
      </div>
      <span className="px-3 py-1 bg-neutral-800 rounded-full text-xs text-neutral-200 font-mono">
        Model: {model}
      </span>
    </header>
  );
}