import { NextResponse } from 'next/server';
import { Ollama, Message } from 'ollama';

// Ambil host dari environment variable, gunakan fallback jika tidak ada
const OLLAMA_HOST = process.env.OLLAMA_HOST || 'http://localhost:11434';

// Inisialisasi Ollama dengan host dari .env
const localOllama = new Ollama({
  host: OLLAMA_HOST,
});

interface ChatRequestBody {
  messages: Message[];
  model: string;
}

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as ChatRequestBody;
    const { messages, model } = body;

    // Validasi input
    if (!messages || !model) {
      return NextResponse.json({ error: 'Missing messages or model' }, { status: 400 });
    }

    // Jalankan chat stream
    const responseStream = await localOllama.chat({
      model: model,
      messages: messages,
      stream: true,
    });

    // Mengubah stream Ollama menjadi ReadableStream standar web
    const stream = new ReadableStream({
      async start(controller) {
        try {
          for await (const chunk of responseStream) {
            const text = chunk.message.content;
            controller.enqueue(new TextEncoder().encode(text));
          }
          controller.close();
        } catch (err) {
          controller.error(err);
        }
      },
    });

    return new Response(stream, {
      headers: {
        'Content-Type': 'text/plain; charset=utf-8',
        'Transfer-Encoding': 'chunked',
      },
    });
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'Unknown error';
    console.error('Ollama Error:', errorMessage);
    
    return NextResponse.json(
      { error: 'Gagal terhubung ke AI server lokal.' },
      { status: 500 }
    );
  }
}