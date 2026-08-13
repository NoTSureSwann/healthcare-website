"use client";
// @ts-nocheck

import React, { useState, useEffect, useRef } from 'react';
import * as aiReact from '@ai-sdk/react';
const useChat: any = aiReact.useChat;
import { motion, AnimatePresence } from 'framer-motion';
import { X, Send, Bot, User, Loader2 } from 'lucide-react';
import { IonFab, IonFabButton, IonIcon } from '@ionic/react';
import { chatbubbleEllipsesOutline } from 'ionicons/icons';

export default function ChatbotWidget() {
  const [isOpen, setIsOpen] = useState(false);
  
  // Listen for custom event to open chatbot from anywhere
  useEffect(() => {
    const handleOpen = () => setIsOpen(true);
    document.addEventListener('open-chatbot', handleOpen);
    return () => document.removeEventListener('open-chatbot', handleOpen);
  }, []);

  // @ts-ignore
  const { messages, input, handleInputChange, handleSubmit, isLoading } = useChat({
    api: '/api/chat',
    body: {
      timezone: Intl.DateTimeFormat().resolvedOptions().timeZone || 'Asia/Jakarta'
    },
    initialMessages: [
      {
        id: '1',
        role: 'assistant',
        content: 'Halo! Saya Zavo, asisten perawat virtual Anda. Ada yang bisa saya bantu hari ini? Apakah Anda ingin menjadwalkan kunjungan atau memiliki keluhan kesehatan?',
      },
    ],
  });

  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  return (
    <>
      <div className="fixed bottom-6 right-6 z-50">
        {!isOpen && (
          <IonFab>
            <IonFabButton onClick={() => setIsOpen(true)} color="primary" aria-label="Buka Chatbot Perawat AI Zavo">
              <IonIcon icon={chatbubbleEllipsesOutline} aria-hidden="true" />
            </IonFabButton>
          </IonFab>
        )}
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            transition={{ type: "spring", stiffness: 300, damping: 25 }}
            className="fixed bottom-6 right-6 sm:bottom-24 sm:right-6 w-[90vw] sm:w-[400px] h-[80vh] sm:h-[600px] max-h-[800px] bg-white dark:bg-slate-900 rounded-2xl shadow-2xl overflow-hidden flex flex-col z-50 border border-slate-200 dark:border-slate-800"
            role="dialog"
            aria-label="Chatbot Perawat AI Zavo"
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-blue-600 to-cyan-500 p-4 text-white flex justify-between items-center shrink-0">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm">
                  <Bot size={24} className="text-white" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-bold text-lg leading-tight">Zavo Assistant</h3>
                  <p className="text-xs text-blue-100">Perawat Digital (AI)</p>
                </div>
              </div>
              <button 
                onClick={() => setIsOpen(false)}
                className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-white/20 transition-colors"
                aria-label="Tutup Chatbot"
              >
                <X size={20} aria-hidden="true" />
              </button>
            </div>

            {/* Chat Area */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-50 dark:bg-slate-900/50">
              {messages.map((m: any) => (
                <div key={m.id} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[85%] rounded-2xl p-3 ${
                    m.role === 'user' 
                      ? 'bg-blue-600 text-white rounded-br-sm shadow-md' 
                      : 'bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-100 border border-slate-100 dark:border-slate-700 rounded-bl-sm shadow-sm'
                  }`}>
                    {m.role === 'assistant' && (
                      <div className="flex items-center gap-2 mb-1">
                        <Bot size={14} className="text-blue-500" />
                        <span className="text-xs font-semibold text-slate-500">Zavo</span>
                      </div>
                    )}
                    
                    <div className="text-sm whitespace-pre-wrap leading-relaxed">
                      {m.content}
                    </div>

                    {/* Tool Calls Rendering (if any) */}
                    {(m as any).toolInvocations?.map((toolCall: any) => (
                      <div key={toolCall.toolCallId} className="mt-3 p-3 bg-slate-100 dark:bg-slate-900 rounded-lg text-xs border border-slate-200 dark:border-slate-700">
                        <p className="font-semibold text-slate-600 dark:text-slate-300 mb-1">
                          Sedang melakukan tindakan: {toolCall.toolName === 'cariFaskes' ? 'Mencari Faskes Terdekat...' : 'Mengecek Jadwal...'}
                        </p>
                        {'result' in toolCall ? (
                          <div className="mt-2 text-emerald-600 dark:text-emerald-400">
                            Berhasil mendapatkan data.
                          </div>
                        ) : (
                          <div className="flex items-center gap-2 text-slate-500">
                            <Loader2 size={12} className="animate-spin" />
                            Memproses...
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
              {isLoading && messages[messages.length - 1]?.role === 'user' && (
                <div className="flex justify-start">
                  <div className="bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700 rounded-2xl rounded-bl-sm p-4 shadow-sm">
                    <div className="flex gap-1">
                      <motion.div animate={{ y: [0, -5, 0] }} transition={{ repeat: Infinity, duration: 0.6 }} className="w-2 h-2 bg-blue-400 rounded-full" />
                      <motion.div animate={{ y: [0, -5, 0] }} transition={{ repeat: Infinity, duration: 0.6, delay: 0.2 }} className="w-2 h-2 bg-blue-400 rounded-full" />
                      <motion.div animate={{ y: [0, -5, 0] }} transition={{ repeat: Infinity, duration: 0.6, delay: 0.4 }} className="w-2 h-2 bg-blue-400 rounded-full" />
                    </div>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Input Area */}
            <div className="p-3 bg-white dark:bg-slate-900 border-t border-slate-100 dark:border-slate-800 shrink-0">
              
              {/* Quick Action Chips (R&D) */}
              <div className="flex gap-2 overflow-x-auto pb-3 hide-scrollbar">
                <button 
                  onClick={() => {
                    handleInputChange({ target: { value: 'Saya butuh cari faskes terdekat' } } as any);
                  }}
                  className="whitespace-nowrap px-3 py-1.5 bg-blue-50 hover:bg-blue-100 dark:bg-blue-900/30 dark:hover:bg-blue-900/50 text-blue-600 dark:text-blue-300 rounded-full text-xs font-medium transition-colors border border-blue-100 dark:border-blue-800"
                >
                  🏥 Cari Klinik
                </button>
                <button 
                  onClick={() => {
                    handleInputChange({ target: { value: 'Cek ketersediaan jadwal dokter gigi' } } as any);
                  }}
                  className="whitespace-nowrap px-3 py-1.5 bg-emerald-50 hover:bg-emerald-100 dark:bg-emerald-900/30 dark:hover:bg-emerald-900/50 text-emerald-600 dark:text-emerald-300 rounded-full text-xs font-medium transition-colors border border-emerald-100 dark:border-emerald-800"
                >
                  📅 Cek Jadwal Gigi
                </button>
                <button 
                  onClick={() => {
                    handleInputChange({ target: { value: 'Saya merasa demam dan sakit tenggorokan, apa yang harus saya lakukan?' } } as any);
                  }}
                  className="whitespace-nowrap px-3 py-1.5 bg-rose-50 hover:bg-rose-100 dark:bg-rose-900/30 dark:hover:bg-rose-900/50 text-rose-600 dark:text-rose-300 rounded-full text-xs font-medium transition-colors border border-rose-100 dark:border-rose-800"
                >
                  🤒 Cek Gejala Demam
                </button>
              </div>

              <form onSubmit={handleSubmit} className="flex items-end gap-2">
                <textarea
                  value={input}
                  onChange={handleInputChange}
                  placeholder="Ketik keluhan atau pertanyaan..."
                  className="w-full bg-slate-100 dark:bg-slate-800 text-sm rounded-xl py-3 px-4 resize-none outline-none focus:ring-2 focus:ring-blue-500/50 dark:text-slate-100"
                  rows={1}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && !e.shiftKey) {
                      e.preventDefault();
                      handleSubmit(e);
                    }
                  }}
                  style={{ minHeight: '44px', maxHeight: '120px' }}
                />
                <button 
                  type="submit"
                  disabled={!input.trim() || isLoading}
                  className="w-11 h-11 shrink-0 bg-blue-600 text-white rounded-xl flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed hover:bg-blue-700 transition-colors"
                >
                  <Send size={18} className="ml-1" />
                </button>
              </form>
              <div className="text-center mt-2">
                <p className="text-[10px] text-slate-400">AI dapat berbuat salah. Jangan gunakan untuk kegawatdaruratan medis.</p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
