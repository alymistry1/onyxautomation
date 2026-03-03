'use client';

import React, { useState, useRef, useEffect } from 'react';
import { useDemo } from '@/lib/DemoContext';
import {
    demoContacts, demoKPIs, demoFunnel, demoSourceData, demoSystemHealth,
} from '@/lib/demoData';
import { MessageIcon } from './Icons';

interface ChatMessage {
    role: 'user' | 'assistant';
    content: string;
}

export default function AskOnyx() {
    const { isDemo } = useDemo();
    const [open, setOpen] = useState(false);
    const [input, setInput] = useState('');
    const [messages, setMessages] = useState<ChatMessage[]>([]);
    const [loading, setLoading] = useState(false);
    const scrollRef = useRef<HTMLDivElement>(null);
    const inputRef = useRef<HTMLInputElement>(null);

    useEffect(() => {
        if (open && inputRef.current) inputRef.current.focus();
    }, [open]);

    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
        }
    }, [messages, loading]);

    const sendMessage = async () => {
        const text = input.trim();
        if (!text || loading) return;

        const userMsg: ChatMessage = { role: 'user', content: text };
        setMessages((prev) => [...prev, userMsg]);
        setInput('');
        setLoading(true);

        try {
            // Build context from demo data or empty
            const context = isDemo ? {
                kpis: demoKPIs,
                contacts: demoContacts,
                funnel: demoFunnel,
                sources: demoSourceData,
                systemHealth: demoSystemHealth,
            } : {};

            const res = await fetch('/api/chat', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    message: text,
                    history: messages.slice(-10),
                    context,
                }),
            });

            const data = await res.json();
            const assistantMsg: ChatMessage = {
                role: 'assistant',
                content: data.reply || 'No response received.',
            };
            setMessages((prev) => [...prev, assistantMsg]);
        } catch {
            setMessages((prev) => [...prev, {
                role: 'assistant',
                content: 'Connection error. Please try again.',
            }]);
        } finally {
            setLoading(false);
        }
    };

    const handleKey = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            sendMessage();
        }
    };

    const suggestions = [
        'Which leads need follow-up today?',
        'How are commercial leads performing vs residential?',
        'What is our cost per lead this month?',
        'Summarize our hottest leads right now',
    ];

    return (
        <>
            {/* Floating trigger button */}
            <button
                onClick={() => setOpen(!open)}
                className="fixed bottom-6 right-6 z-50 w-12 h-12 rounded-full flex items-center justify-center shadow-lg transition-all hover:scale-105"
                style={{
                    background: 'linear-gradient(135deg, #6366F1, #4F46E5)',
                    boxShadow: '0 4px 20px rgba(99, 102, 241, 0.35)',
                }}
                title="Ask Onyx"
            >
                {open ? (
                    <svg width={18} height={18} viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth={2} strokeLinecap="round">
                        <path d="M18 6L6 18" /><path d="M6 6l12 12" />
                    </svg>
                ) : (
                    <MessageIcon size={20} className="text-white" />
                )}
            </button>

            {/* Chat panel */}
            {open && (
                <div
                    className="fixed bottom-20 right-6 z-50 w-[400px] flex flex-col overflow-hidden"
                    style={{
                        height: '520px',
                        borderRadius: 16,
                        background: '#FFFFFF',
                        border: '1px solid var(--color-border)',
                        boxShadow: '0 8px 40px rgba(0, 0, 0, 0.12), 0 2px 8px rgba(0, 0, 0, 0.06)',
                    }}
                >
                    {/* Header */}
                    <div
                        className="px-4 py-3 flex items-center gap-3 shrink-0"
                        style={{
                            background: 'linear-gradient(135deg, #6366F1, #4F46E5)',
                        }}
                    >
                        <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center">
                            <MessageIcon size={16} className="text-white" />
                        </div>
                        <div className="flex-1">
                            <div className="text-[13px] font-semibold text-white">Ask Onyx</div>
                            <div className="text-[10px] text-white/70">Powered by your dashboard data</div>
                        </div>
                        <button
                            onClick={() => { setMessages([]); }}
                            className="text-[10px] text-white/60 hover:text-white transition-colors px-2 py-1 rounded"
                        >
                            Clear
                        </button>
                    </div>

                    {/* Messages */}
                    <div ref={scrollRef} className="flex-1 overflow-y-auto px-4 py-3 space-y-3" style={{ background: '#FAFAF8' }}>
                        {messages.length === 0 && !loading && (
                            <div className="space-y-3 pt-2">
                                <p className="text-[12px] text-muted text-center">
                                    Ask me anything about your leads, performance, or analytics.
                                </p>
                                <div className="space-y-1.5">
                                    {suggestions.map((s) => (
                                        <button
                                            key={s}
                                            onClick={() => { setInput(s); }}
                                            className="w-full text-left text-[11px] text-muted-dark px-3 py-2 rounded-lg border border-border hover:border-indigo hover:text-indigo transition-colors bg-white"
                                        >
                                            {s}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        )}

                        {messages.map((msg, i) => (
                            <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                                <div
                                    className={`max-w-[85%] px-3 py-2 rounded-xl text-[12px] leading-relaxed ${msg.role === 'user'
                                            ? 'bg-indigo text-white rounded-br-sm'
                                            : 'bg-white border border-border text-foreground rounded-bl-sm'
                                        }`}
                                    style={{
                                        whiteSpace: 'pre-wrap',
                                        wordBreak: 'break-word',
                                    }}
                                >
                                    {msg.content}
                                </div>
                            </div>
                        ))}

                        {loading && (
                            <div className="flex justify-start">
                                <div className="bg-white border border-border rounded-xl rounded-bl-sm px-3 py-2 flex items-center gap-1.5">
                                    <span className="w-1.5 h-1.5 bg-muted rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                                    <span className="w-1.5 h-1.5 bg-muted rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                                    <span className="w-1.5 h-1.5 bg-muted rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Input */}
                    <div className="px-3 py-2.5 border-t border-border shrink-0 bg-white">
                        <div className="flex items-center gap-2">
                            <input
                                ref={inputRef}
                                type="text"
                                value={input}
                                onChange={(e) => setInput(e.target.value)}
                                onKeyDown={handleKey}
                                placeholder="Ask about your leads, analytics..."
                                className="flex-1 text-[12px] px-3 py-2 rounded-lg border border-border bg-background focus:outline-none focus:border-indigo transition-colors"
                                disabled={loading}
                            />
                            <button
                                onClick={sendMessage}
                                disabled={!input.trim() || loading}
                                className="p-2 rounded-lg transition-all disabled:opacity-30"
                                style={{
                                    background: input.trim() ? '#6366F1' : 'transparent',
                                }}
                            >
                                <svg width={14} height={14} viewBox="0 0 24 24" fill="none" stroke={input.trim() ? 'white' : '#888'} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M22 2L11 13" /><path d="M22 2L15 22l-4-9-9-4z" />
                                </svg>
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
}
