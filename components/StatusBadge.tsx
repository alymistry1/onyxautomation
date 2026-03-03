'use client';

import React from 'react';

interface StatusBadgeProps {
    status: string;
    size?: 'sm' | 'md';
}

const statusConfig: Record<string, { bg: string; text: string; label: string }> = {
    new: { bg: 'bg-green-bg', text: 'text-green', label: 'new' },
    contacted: { bg: 'bg-amber-bg', text: 'text-amber', label: 'contacted' },
    appointment: { bg: 'bg-purple-bg', text: 'text-purple', label: 'appointment' },
    won: { bg: 'bg-[#ECFDF5]', text: 'text-[#059669]', label: 'won' },
    lost: { bg: 'bg-red-bg', text: 'text-red', label: 'lost' },
};

export default function StatusBadge({ status, size = 'sm' }: StatusBadgeProps) {
    const config = statusConfig[status] || statusConfig.new;
    const sizeClasses = size === 'sm' ? 'px-2 py-0.5 text-[11px]' : 'px-3 py-1 text-xs';

    return (
        <span className={`inline-flex items-center rounded-full font-medium tracking-wide lowercase ${config.bg} ${config.text} ${sizeClasses}`}>
            {config.label}
        </span>
    );
}
