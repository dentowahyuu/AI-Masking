'use client';

import { useChat } from '@/hooks/useChat';
import { ChatHeader } from './(components)/ChatHeader';
import { ChatMessages } from './(components)/ChatMessage';
import { ChatInput } from './(components)/ChatInput';

export default function Home() {
  const { messages, input, setInput, isLoading, handleSubmit, handleStopGeneration } = useChat();

  const handleEditLastMessage = () => {
    const lastUserMsg = [...messages].reverse().find((m) => m.role === 'user');
    if (lastUserMsg) setInput(lastUserMsg.content);
  };

  return (
    <div className="flex flex-col h-screen bg-neutral-950 text-neutral-100">
      {/* Sembunyikan semua scrollbar secara global */}
      <style>{`
        * { scrollbar-width: none !important; -ms-overflow-style: none !important; }
        *::-webkit-scrollbar { display: none !important; }
      `}</style>

      <ChatHeader />

      <ChatMessages
        messages={messages}
        isLoading={isLoading}
        onEditLastMessage={handleEditLastMessage}
      />

      <ChatInput
        input={input}
        isLoading={isLoading}
        onChange={setInput}
        onSubmit={() => handleSubmit()}
        onStop={handleStopGeneration}
      />
    </div>
  );
}