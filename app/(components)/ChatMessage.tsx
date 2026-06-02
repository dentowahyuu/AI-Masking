'use client';

import { useEffect, useRef } from 'react';
import { Message } from '@/types/chat';
import { MessageContent } from './MessageContent';

interface ChatMessagesProps {
  messages: Message[];
  isLoading: boolean;
  onEditLastMessage: () => void;
}

export function ChatMessages({ messages, isLoading, onEditLastMessage }: ChatMessagesProps) {
  const chatEndRef = useRef<HTMLDivElement>(null);
  const canEdit = messages.length >= 2 && !isLoading;

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  return (
    <div className="flex-1 overflow-y-auto p-4 space-y-4 max-w-4xl w-full mx-auto">
      {messages.length === 0 && (
        <div className="text-center py-20 text-neutral-500">
          <p className="text-lg">Halo! Ada yang bisa saya bantu hari ini?</p>
        </div>
      )}

      {messages.map((msg, index) => {
        const isLastUserMsg = msg.role === 'user' && index === messages.length - 2;

        return (
          <div
            key={index}
            className={`flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'}`}
          >
            <div
              className={`max-w-[80%] p-3 rounded-lg shadow-sm ${
                msg.role === 'user'
                  ? 'bg-neutral-800 text-neutral-100 rounded-tr-none'
                  : 'bg-neutral-900 text-neutral-200 border border-neutral-800 rounded-tl-none'
              }`}
            >
              <div className="text-xs font-bold mb-1 opacity-70 flex justify-between gap-10">
                <span>{msg.role === 'user' ? 'Anda' : 'DiddyAI'}</span>

                {isLastUserMsg && canEdit && (
                  <button
                    onClick={onEditLastMessage}
                    className="text-[10px] bg-neutral-950/40 hover:bg-neutral-950/80 px-1.5 py-0.5 rounded transition-colors text-neutral-300 border border-neutral-600/40"
                  >
                    ✏️ Edit Perintah
                  </button>
                )}
              </div>

              {msg.role === 'user' ? (
                <p className="text-sm leading-relaxed whitespace-pre-wrap break-words">{msg.content}</p>
              ) : (
                <MessageContent content={msg.content} />
              )}
            </div>
          </div>
        );
      })}

      {/* Typing indicator */}
      {isLoading && messages[messages.length - 1]?.content === '' && (
        <div className="flex justify-start">
          <div className="bg-neutral-900 border border-neutral-800 p-3 rounded-lg rounded-tl-none max-w-[75%]">
            <span className="text-xs font-bold block mb-1 text-neutral-300">DiddyAI sedang mengetik...</span>
            <div className="flex space-x-1 items-center py-1">
              <div className="w-2 h-2 bg-neutral-500 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
              <div className="w-2 h-2 bg-neutral-500 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
              <div className="w-2 h-2 bg-neutral-500 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
            </div>
          </div>
        </div>
      )}

      <div ref={chatEndRef} />
    </div>
  );
}