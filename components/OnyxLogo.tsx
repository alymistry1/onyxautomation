'use client';

import React from 'react';

interface OnyxLogoProps {
    size?: number;
    className?: string;
}

export default function OnyxLogo({ size = 28, className = '' }: OnyxLogoProps) {
    return (
        <svg width={size} height={size} viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
            <rect width="120" height="120" rx="24" fill="url(#onyx-gradient)" />
            <ellipse cx="60" cy="60" rx="24" ry="34" stroke="white" strokeWidth="9" fill="none" />
            <defs>
                <linearGradient id="onyx-gradient" x1="0" y1="0" x2="120" y2="120" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#F5A623" />
                    <stop offset="100%" stopColor="#E8920D" />
                </linearGradient>
            </defs>
        </svg>
    );
}
