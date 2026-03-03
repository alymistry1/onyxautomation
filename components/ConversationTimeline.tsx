'use client';

import React from 'react';
import { Message } from '@/lib/types';
import { formatDate, formatTime } from '@/lib/utils';
import { PhoneIcon, MessageIcon, MailIcon } from './Icons';

interface ConversationTimelineProps {
    messages: Message[];
    contactName?: string;
}

export default function ConversationTimeline({ messages, contactName = 'Lead' }: ConversationTimelineProps) {
    if (!messages || messages.length === 0) {
        return (
            <div className="card p-4">
                <h3 className="text-[13px] font-semibold text-foreground mb-3">Conversation Timeline</h3>
                <p className="text-[12px] text-muted">No conversation history available.</p>
            </div>
        );
    }

    // Group messages by date
    const grouped: Record<string, Message[]> = {};
    messages.forEach((msg) => {
        const date = formatDate(msg.dateAdded);
        if (!grouped[date]) grouped[date] = [];
        grouped[date].push(msg);
    });

    const dateKeys = Object.keys(grouped).reverse();

    return (
        <div className="card p-4">
            <h3 className="text-[13px] font-semibold text-foreground mb-4">Conversation Timeline</h3>
            <div className="space-y-5">
                {dateKeys.map((date) => (
                    <div key={date}>
                        {/* Date separator */}
                        <div className="flex items-center gap-3 mb-3">
                            <div className="h-px bg-border flex-1" />
                            <span className="text-[10px] font-medium text-muted uppercase tracking-wider">{date}</span>
                            <div className="h-px bg-border flex-1" />
                        </div>

                        {/* Messages for this date */}
                        <div className="space-y-3">
                            {grouped[date].map((msg, i) => {
                                const isInbound = msg.direction === 'inbound';
                                const isCall = msg.type === 'Call' || msg.type === 2;
                                const isSMS = msg.type === 'SMS' || msg.type === 1;
                                const typeLabel = isCall ? 'Call' : isSMS ? 'SMS' : 'Email';
                                const duration = msg.meta?.duration as string | undefined;

                                const senderLabel = isInbound
                                    ? `${contactName} (${typeLabel})`
                                    : `AI (${typeLabel})`;

                                return (
                                    <div key={i} className={`flex gap-2.5 ${isInbound ? '' : ''}`}>
                                        {/* Direction arrow */}
                                        <div className={`mt-0.5 text-[12px] font-mono ${isInbound ? 'text-blue' : 'text-muted'
                                            }`}>
                                            {isInbound ? '←' : '→'}
                                        </div>

                                        {/* Message content */}
                                        <div className="flex-1 min-w-0">
                                            <div className="flex items-center gap-2 mb-0.5">
                                                <span className={`text-[11px] font-medium ${isInbound ? 'text-blue' : 'text-muted-dark'
                                                    }`}>
                                                    {senderLabel}
                                                </span>
                                                <span className="text-[10px] text-muted">
                                                    {formatTime(msg.dateAdded)}
                                                </span>
                                                {duration && (
                                                    <span className="text-[10px] text-muted">
                                                        · {duration}
                                                    </span>
                                                )}
                                                {/* Type icon */}
                                                <span className="text-[10px]">
                                                    {isCall ? <PhoneIcon size={10} className="text-muted" /> : isSMS ? <MessageIcon size={10} className="text-muted" /> : <MailIcon size={10} className="text-muted" />}
                                                </span>
                                            </div>
                                            <div className={`text-[12px] leading-relaxed rounded-md px-3 py-2 ${isInbound
                                                ? 'bg-blue-bg text-foreground border border-blue/10'
                                                : 'bg-background text-foreground border border-border-light'
                                                }`}>
                                                {msg.body}
                                            </div>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
