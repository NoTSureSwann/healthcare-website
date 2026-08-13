import { NextResponse } from 'next/server';

export const runtime = 'nodejs'; // Node runtime needed for standard Response stream

export async function GET(request: Request) {
  // Create a TransformStream to send events to the client
  const { readable, writable } = new TransformStream();
  const writer = writable.getWriter();
  const encoder = new TextEncoder();

  // Helper function to send SSE formatted messages
  const sendEvent = async (data: any, eventName: string = 'message') => {
    try {
      const formattedData = `event: ${eventName}\ndata: ${JSON.stringify(data)}\n\n`;
      await writer.write(encoder.encode(formattedData));
    } catch (e) {
      console.error("Stream closed unexpectedly", e);
    }
  };

  // Start pushing events (Simulation for Loket/Payment queue updates)
  const interval = setInterval(async () => {
    const mockUpdate = {
      timestamp: new Date().toISOString(),
      queueNumber: `A-${Math.floor(Math.random() * 100)}`,
      status: Math.random() > 0.5 ? 'Tunggu Obat' : 'Menunggu Konsultasi',
    };
    
    await sendEvent(mockUpdate, 'loketUpdate');
  }, 5000); // Push event every 5 seconds

  // Handle client disconnect
  request.signal.addEventListener('abort', () => {
    clearInterval(interval);
    writer.close();
  });

  return new NextResponse(readable, {
    headers: {
      'Content-Type': 'text/event-stream',
      'Cache-Control': 'no-cache, no-transform',
      'Connection': 'keep-alive',
    },
  });
}
