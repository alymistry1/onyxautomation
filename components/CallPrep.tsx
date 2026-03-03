'use client';

import React, { useState } from 'react';
import { CallPrepSummary } from '@/lib/types';
import { relativeTime } from '@/lib/utils';
import { FlameIcon, ClockIcon, CurrencyIcon, ChartBarIcon, HomeIcon, ClipboardIcon } from './Icons';

interface CallPrepProps {
    summary: CallPrepSummary | null;
    onRegenerate?: () => void;
    loading?: boolean;
}

const quickTags = [
    { label: 'Hot lead', icon: <FlameIcon size={12} className="text-red" /> },
    { label: 'Needs follow-up', icon: <ClockIcon size={12} className="text-amber" /> },
    { label: 'Price sensitive', icon: <CurrencyIcon size={12} className="text-green" /> },
    { label: 'Investor', icon: <ChartBarIcon size={12} className="text-blue" /> },
    { label: 'First-time buyer', icon: <HomeIcon size={12} className="text-purple" /> },
];

export default function CallPrep({ summary, onRegenerate, loading }: CallPrepProps) {
    const [activeTags, setActiveTags] = useState<Set<string>>(new Set());

    const toggleTag = (label: string) => {
        setActiveTags(prev => {
            const next = new Set(prev);
            if (next.has(label)) next.delete(label);
            else next.add(label);
            return next;
        });
    };

    if (!summary && !loading) {
        return (
            <div className="rounded-lg border border-callprep-border bg-callprep-bg p-5">
                <div className="flex items-center justify-between mb-3">
                    <h3 className="text-[13px] font-semibold text-foreground flex items-center gap-1.5">
                        <ClipboardIcon size={14} className="text-muted-dark" /> Call Prep
                    </h3>
                </div>
                <p className="text-[13px] text-muted">
                    No conversation data available yet. Summary will be generated once the lead has interacted with the AI system.
                </p>
                {onRegenerate && (
                    <button
                        onClick={onRegenerate}
                        className="mt-3 text-[11px] font-medium text-muted-dark hover:text-foreground transition-colors"
                    >
                        Generate Summary →
                    </button>
                )}
            </div>
        );
    }

    return (
        <div className="rounded-lg border border-callprep-border bg-callprep-bg p-5">
            {/* Header */}
            <div className="flex items-center justify-between mb-3">
                <h3 className="text-[13px] font-semibold text-foreground flex items-center gap-1.5">
                    <ClipboardIcon size={14} className="text-muted-dark" /> Call Prep
                </h3>
                <div className="flex items-center gap-3">
                    {summary && (
                        <span className="text-[10px] text-muted">Updated {relativeTime(summary.generatedAt)}</span>
                    )}
                    {onRegenerate && (
                        <button
                            onClick={onRegenerate}
                            disabled={loading}
                            className="text-[11px] font-medium text-muted-dark hover:text-foreground transition-colors disabled:opacity-50"
                        >
                            {loading ? 'Generating...' : '↻ Regenerate'}
                        </button>
                    )}
                </div>
            </div>

            {loading ? (
                <div className="space-y-2 animate-pulse">
                    <div className="h-3 bg-border-light rounded w-full" />
                    <div className="h-3 bg-border-light rounded w-5/6" />
                    <div className="h-3 bg-border-light rounded w-4/6" />
                </div>
            ) : summary ? (
                <>
                    {/* Summary narrative */}
                    <p className="text-[13px] text-foreground leading-relaxed mb-3">
                        {summary.summary}
                    </p>

                    {/* Key points */}
                    {summary.keyPoints.length > 0 && (
                        <div className="mb-3">
                            <div className="text-[11px] font-semibold text-muted-dark uppercase tracking-wider mb-1.5">
                                Key points
                            </div>
                            <ul className="space-y-1">
                                {summary.keyPoints.map((point, i) => (
                                    <li key={i} className="text-[12px] text-foreground flex items-start gap-1.5">
                                        <span className="text-muted mt-0.5">•</span>
                                        <span>{point}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    )}

                    {/* Suggested next step */}
                    {summary.suggestedNextStep && (
                        <div className="bg-white/60 rounded-md px-3 py-2 border border-callprep-border">
                            <div className="text-[10px] font-semibold text-muted uppercase tracking-wider mb-0.5">
                                Suggested next step
                            </div>
                            <p className="text-[12px] text-foreground">{summary.suggestedNextStep}</p>
                        </div>
                    )}
                </>
            ) : null}

            {/* Quick Context Tags */}
            <div className="flex flex-wrap gap-1.5 mt-4 pt-3 border-t border-callprep-border">
                {quickTags.map((tag) => (
                    <button
                        key={tag.label}
                        onClick={() => toggleTag(tag.label)}
                        className={`px-2.5 py-1 rounded-md text-[11px] transition-all border flex items-center gap-1 ${activeTags.has(tag.label)
                            ? 'bg-foreground text-card border-foreground'
                            : 'bg-white border-border text-muted-dark hover:border-foreground'
                            }`}
                    >
                        {tag.icon} {tag.label}
                    </button>
                ))}
            </div>
        </div>
    );
}
