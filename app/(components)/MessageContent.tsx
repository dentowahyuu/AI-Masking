import { Segment } from '@/types/chat';
import { CodeBlock } from './CodeBlock';

function parseMessage(raw: string): Segment[] {
  const segments: Segment[] = [];
  const regex = /```([^\n`]*)\n?([\s\S]*?)```/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = regex.exec(raw)) !== null) {
    if (match.index > lastIndex) {
      segments.push({ type: 'text', content: raw.slice(lastIndex, match.index) });
    }
    segments.push({
      type: 'code',
      lang: match[1].trim() || 'plaintext',
      content: match[2],
    });
    lastIndex = match.index + match[0].length;
  }

  if (lastIndex < raw.length) {
    segments.push({ type: 'text', content: raw.slice(lastIndex) });
  }

  return segments;
}

interface MessageContentProps {
  content: string;
}

export function MessageContent({ content }: MessageContentProps) {
  const segments = parseMessage(content);

  return (
    <div className="text-sm leading-relaxed">
      {segments.map((seg, i) =>
        seg.type === 'code' ? (
          <CodeBlock key={i} lang={seg.lang} content={seg.content} />
        ) : (
          <span key={i} className="whitespace-pre-wrap break-words">
            {seg.content.split(/(`[^`\n]+`)/g).map((part, j) =>
              /^`[^`\n]+`$/.test(part) ? (
                <code
                  key={j}
                  className="px-1.5 py-0.5 rounded bg-neutral-800/80 text-neutral-200 text-[12px] font-mono border border-neutral-700/40"
                >
                  {part.slice(1, -1)}
                </code>
              ) : (
                part
              )
            )}
          </span>
        )
      )}
    </div>
  );
}