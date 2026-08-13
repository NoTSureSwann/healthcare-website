"use client";
// @ts-nocheck

import React, { useState, useEffect, useRef } from 'react';
import * as aiReact from '@ai-sdk/react';
const useChat: any = aiReact.useChat;
import { motion, AnimatePresence } from 'framer-motion';
import { X, Send, Bot, Loader2, Trash2, Headset, Mic, ThumbsUp, ThumbsDown, Check, MessageCircle } from 'lucide-react';

const DB_NAME = 'zavora-chat-db';
const STORE_NAME = 'messages-store';

const initDB = (): Promise<IDBDatabase> => {
  return new Promise((resolve, reject) => {
    if (typeof window === 'undefined' || !window.indexedDB) {
      return reject('indexedDB is not available');
    }
    const request = indexedDB.open(DB_NAME, 1);
    request.onupgradeneeded = (e: any) => {
      if (!e.target.result.objectStoreNames.contains(STORE_NAME)) {
        e.target.result.createObjectStore(STORE_NAME);
      }
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
};

const saveMessages = async (msgs: any[]) => {
  try {
    const db = await initDB();
    const tx = db.transaction(STORE_NAME, 'readwrite');
    tx.objectStore(STORE_NAME).put(msgs, 'history');
  } catch (e) {
    console.error('Error saving chat history:', e);
  }
};

const loadMessages = async (): Promise<any[]> => {
  try {
    const db = await initDB();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readonly');
      const request = tx.objectStore(STORE_NAME).get('history');
      request.onsuccess = () => resolve(request.result || []);
      request.onerror = () => reject(request.error);
    });
  } catch (e) {
    return [];
  }
};

const clearMessagesDB = async () => {
  try {
    const db = await initDB();
    const tx = db.transaction(STORE_NAME, 'readwrite');
    tx.objectStore(STORE_NAME).delete('history');
  } catch(e) {}
};

const DEFAULT_MESSAGE = {
  id: '1',
  role: 'assistant',
  content: 'Halo! Saya Zavo, asisten perawat virtual Anda. Ada yang bisa saya bantu hari ini? Apakah Anda ingin menjadwalkan kunjungan atau memiliki keluhan kesehatan?',
};
const emergencyKeywords = ['nyeri dada', 'sesak napas', 'sesak nafas', 'pendarahan', 'tidak sadarkan diri', 'pingsan', 'kejang'];

export default function ChatbotWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [isEmergency, setIsEmergency] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);
  const [isHandoff, setIsHandoff] = useState(false);
  
  const [isListening, setIsListening] = useState(false);
  const [speechSupported, setSpeechSupported] = useState(true);
  const [ratings, setRatings] = useState<Record<string, 'up' | 'down'>>({});
  
  useEffect(() => {
    if (typeof window !== 'undefined') {
      if (!('SpeechRecognition' in window) && !('webkitSpeechRecognition' in window)) {
        setSpeechSupported(false);
      }
    }
  }, []);

  const handleVoiceRecording = () => {
    if (isListening) return;
    
    // @ts-ignore
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) return;
    
    const recognition = new SpeechRecognition();
    recognition.lang = 'id-ID';
    recognition.interimResults = false;
    
    recognition.onstart = () => setIsListening(true);
    
    recognition.onresult = (event: any) => {
      const transcript = event.results[0][0].transcript;
      handleInputChange({ target: { value: input ? `${input} ${transcript}` : transcript } } as any);
      setIsListening(false);
    };
    
    recognition.onerror = () => setIsListening(false);
    recognition.onend = () => setIsListening(false);
    
    recognition.start();
  };

  const handleRating = async (messageId: string, rating: 'up' | 'down') => {
    if (ratings[messageId]) return;
    
    setRatings(prev => ({ ...prev, [messageId]: rating }));
    try {
      await fetch('/api/feedback', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messageId, rating, timestamp: new Date().toISOString() })
      });
    } catch (e) {}
  };
  
  // Listen for custom event to open chatbot from anywhere
  useEffect(() => {
    const handleOpen = () => setIsOpen(true);
    document.addEventListener('open-chatbot', handleOpen);
    return () => document.removeEventListener('open-chatbot', handleOpen);
  }, []);

  // @ts-ignore
  const { messages, input, handleInputChange, handleSubmit, isLoading, setMessages } = useChat({
    api: '/api/chat',
    body: {
      timezone: Intl.DateTimeFormat().resolvedOptions().timeZone || 'Asia/Jakarta'
    },
    initialMessages: [DEFAULT_MESSAGE],
  });

  useEffect(() => {
    loadMessages().then(msgs => {
      if (msgs && msgs.length > 0) {
        setMessages(msgs);
      }
      setIsLoaded(true);
    });
  }, [setMessages]);

  useEffect(() => {
    if (isLoaded && messages.length > 0) {
      saveMessages(messages);
    }
  }, [messages, isLoaded]);

  const handleClearHistory = async () => {
    await clearMessagesDB();
    setMessages([DEFAULT_MESSAGE]);
  };

  useEffect(() => {
    const lowerInput = input.toLowerCase();
    const isEmerg = emergencyKeywords.some(keyword => lowerInput.includes(keyword));
    if (isEmerg && !isEmergency) {
      setIsEmergency(true);
    }
  }, [input, isEmergency]);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  return (
    <>
      <div className="fixed bottom-6 right-6 z-50">
        {!isOpen && (
          <button 
            onClick={() => setIsOpen(true)} 
            className="w-14 h-14 bg-blue-600 hover:bg-blue-700 text-white rounded-full flex items-center justify-center shadow-lg transition-transform hover:scale-105"
            aria-label="Buka Chatbot Perawat AI Zavo"
          >
            <MessageCircle className="w-7 h-7" aria-hidden="true" />
          </button>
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
              <div className="flex items-center gap-1">
                <button 
                  onClick={() => setIsHandoff(true)}
                  className="px-2 py-1 bg-white/20 hover:bg-white/30 rounded-lg text-xs font-semibold flex items-center gap-1 transition-colors mr-1"
                  title="Bicara dengan Perawat/CS"
                >
                  <Headset size={14} />
                  <span className="hidden sm:inline">CS / Perawat</span>
                </button>
                <button 
                  onClick={handleClearHistory}
                  className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-white/20 transition-colors"
                  title="Mulai obrolan baru"
                  aria-label="Mulai obrolan baru"
                >
                  <Trash2 size={16} aria-hidden="true" />
                </button>
                <button 
                  onClick={() => setIsOpen(false)}
                  className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-white/20 transition-colors"
                  aria-label="Tutup Chatbot"
                >
                  <X size={20} aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Emergency Banner */}
            {isEmergency && (
              <div className="bg-red-500 text-white p-3 flex justify-between items-center text-sm shrink-0 shadow-inner z-10">
                <div className="flex-1">
                  <span className="font-bold block">🚨 Indikasi Darurat Medis!</span>
                  Segera hubungi IGD/Ambulans.
                </div>
                <a href="tel:119" className="bg-white text-red-600 px-3 py-1.5 rounded-full font-bold shadow-sm whitespace-nowrap text-xs mx-2">
                  Hubungi 119
                </a>
                <button onClick={() => setIsEmergency(false)} className="text-white hover:text-red-200">
                  <X size={16} />
                </button>
              </div>
            )}

            {isHandoff ? (
              <div className="flex-1 flex flex-col items-center justify-center p-6 bg-slate-50 dark:bg-slate-900/50 text-center">
                <div className="w-16 h-16 bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded-full flex items-center justify-center mb-4">
                  <Headset size={32} />
                </div>
                <h4 className="font-bold text-lg mb-2 text-slate-800 dark:text-slate-100">Menghubungkan Anda ke petugas...</h4>
                <p className="text-sm text-slate-500 mb-6">Perkiraan waktu tunggu: 2-3 menit.</p>
                <a href="https://wa.me/6281234567890" target="_blank" rel="noreferrer" className="bg-emerald-500 hover:bg-emerald-600 text-white px-6 py-2.5 rounded-full font-bold shadow-md transition-colors flex items-center gap-2">
                  Lanjutkan via WhatsApp
                </a>
                <button onClick={() => setIsHandoff(false)} className="mt-4 text-sm text-blue-600 dark:text-blue-400 font-semibold">
                  Kembali ke Chat AI
                </button>
              </div>
            ) : (
              <>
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

                    {/* Rating UI */}
                    {m.role === 'assistant' && (
                      <div className="flex items-center gap-2 mt-2 pt-2 border-t border-slate-200 dark:border-slate-700">
                        <button 
                          onClick={() => handleRating(m.id, 'up')}
                          disabled={!!ratings[m.id]}
                          className={`p-1 rounded transition-colors ${ratings[m.id] === 'up' ? 'text-emerald-500' : 'text-slate-400 hover:text-emerald-500 hover:bg-slate-100 dark:hover:bg-slate-700'} ${ratings[m.id] && ratings[m.id] !== 'up' ? 'opacity-30' : ''}`}
                        >
                          <ThumbsUp size={12} />
                        </button>
                        <button 
                          onClick={() => handleRating(m.id, 'down')}
                          disabled={!!ratings[m.id]}
                          className={`p-1 rounded transition-colors ${ratings[m.id] === 'down' ? 'text-rose-500' : 'text-slate-400 hover:text-rose-500 hover:bg-slate-100 dark:hover:bg-slate-700'} ${ratings[m.id] && ratings[m.id] !== 'down' ? 'opacity-30' : ''}`}
                        >
                          <ThumbsDown size={12} />
                        </button>
                        {ratings[m.id] && <span className="text-[10px] text-slate-500 flex items-center gap-1"><Check size={10} className="text-emerald-500"/> Terkirim</span>}
                      </div>
                    )}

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
                    const isOffHours = new Date().getHours() < 8 || new Date().getHours() >= 20;
                    handleInputChange({ target: { value: isOffHours ? 'Jam berapa faskes buka besok?' : 'Saya butuh cari faskes terdekat' } } as any);
                  }}
                  className="whitespace-nowrap px-3 py-1.5 bg-blue-50 hover:bg-blue-100 dark:bg-blue-900/30 dark:hover:bg-blue-900/50 text-blue-600 dark:text-blue-300 rounded-full text-xs font-medium transition-colors border border-blue-100 dark:border-blue-800"
                >
                  {(new Date().getHours() < 8 || new Date().getHours() >= 20) ? '🕒 Jam berapa buka?' : '🏥 Cari Klinik'}
                </button>
                <button 
                  onClick={() => {
                    const hasHistoryBooking = messages.some((m: any) => m.role === 'user' && m.content.toLowerCase().includes('jadwal'));
                    handleInputChange({ target: { value: hasHistoryBooking ? 'Cek status booking kemarin' : 'Cek ketersediaan jadwal dokter gigi' } } as any);
                  }}
                  className="whitespace-nowrap px-3 py-1.5 bg-emerald-50 hover:bg-emerald-100 dark:bg-emerald-900/30 dark:hover:bg-emerald-900/50 text-emerald-600 dark:text-emerald-300 rounded-full text-xs font-medium transition-colors border border-emerald-100 dark:border-emerald-800"
                >
                  {messages.some((m: any) => m.role === 'user' && m.content.toLowerCase().includes('jadwal')) ? '📋 Status Booking' : '📅 Cek Jadwal Gigi'}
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
                <div className="relative flex-1">
                  <textarea
                    value={input}
                    onChange={handleInputChange}
                    placeholder="Ketik keluhan atau pertanyaan..."
                    className="w-full bg-slate-100 dark:bg-slate-800 text-sm rounded-xl py-3 pl-4 pr-10 resize-none outline-none focus:ring-2 focus:ring-blue-500/50 dark:text-slate-100"
                    rows={1}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' && !e.shiftKey) {
                        e.preventDefault();
                        handleSubmit(e);
                      }
                    }}
                    style={{ minHeight: '44px', maxHeight: '120px' }}
                  />
                  {speechSupported && (
                    <button
                      type="button"
                      onClick={handleVoiceRecording}
                      className={`absolute right-2 top-2 w-8 h-8 flex items-center justify-center rounded-lg transition-colors ${isListening ? 'bg-red-100 text-red-500 animate-pulse' : 'text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700 dark:text-slate-300'}`}
                      title="Rekam pertanyaan dengan suara"
                      aria-label="Rekam pertanyaan dengan suara"
                    >
                      <Mic size={16} />
                    </button>
                  )}
                </div>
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
            </>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
