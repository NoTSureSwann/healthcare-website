"use client";

import dynamic from 'next/dynamic';
import { ThemeProvider } from 'next-themes';

const IonicWrapper = dynamic(() => import('@/components/IonicWrapper'), { ssr: false });
const ChatbotWidget = dynamic(() => import('@/components/chatbot/ChatbotWidget'), { ssr: false });

export default function ClientWrapper({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
      <IonicWrapper>
        {children}
        <ChatbotWidget />
      </IonicWrapper>
    </ThemeProvider>
  );
}
