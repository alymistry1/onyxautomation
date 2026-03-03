'use client';

import React from 'react';

interface DonutChartProps {
    buyerPercent: number;
    sellerPercent: number;
}

export default function DonutChart({ buyerPercent, sellerPercent }: DonutChartProps) {
    const radius = 50;
    const circumference = 2 * Math.PI * radius;
    const buyerDash = (buyerPercent / 100) * circumference;
    const sellerDash = (sellerPercent / 100) * circumference;

    return (
        <div className="card p-4">
            <h3 className="text-[13px] font-semibold text-foreground mb-4">Lead Types</h3>
            <div className="flex items-center justify-center">
                <div className="relative">
                    <svg width="120" height="120" viewBox="0 0 120 120">
                        {/* Seller arc */}
                        <circle
                            cx="60" cy="60" r={radius}
                            fill="none"
                            stroke="#E5E5E5"
                            strokeWidth="12"
                        />
                        {/* Buyer arc */}
                        <circle
                            cx="60" cy="60" r={radius}
                            fill="none"
                            stroke="#111111"
                            strokeWidth="12"
                            strokeDasharray={`${buyerDash} ${circumference - buyerDash}`}
                            strokeDashoffset={circumference * 0.25}
                            strokeLinecap="round"
                            className="transition-all duration-500"
                        />
                    </svg>
                    <div className="absolute inset-0 flex items-center justify-center">
                        <span className="mono text-lg font-bold text-foreground">{buyerPercent}%</span>
                    </div>
                </div>
            </div>
            <div className="flex justify-center gap-6 mt-4">
                <div className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-foreground" />
                    <span className="text-[11px] text-muted">Buyers {buyerPercent}%</span>
                </div>
                <div className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-border" />
                    <span className="text-[11px] text-muted">Sellers {sellerPercent}%</span>
                </div>
            </div>
        </div>
    );
}
