'use client';

import React from 'react';
import { SourceData } from '@/lib/types';

interface SourceChartProps {
    data: SourceData[];
}

export default function SourceChart({ data }: SourceChartProps) {
    const maxCount = Math.max(...data.map(d => d.count));

    return (
        <div className="card p-4">
            <h3 className="text-[13px] font-semibold text-foreground mb-4">By Source</h3>
            <div className="space-y-3">
                {data.map((item) => {
                    const pct = maxCount > 0 ? (item.count / maxCount) * 100 : 0;
                    return (
                        <div key={item.source}>
                            <div className="flex justify-between items-center mb-1">
                                <span className="text-[12px] text-muted-dark">{item.source}</span>
                                <span className="mono text-[12px] font-semibold text-foreground">{item.count}</span>
                            </div>
                            <div className="w-full h-2 bg-border-light rounded-sm overflow-hidden">
                                <div
                                    className="h-full bg-foreground rounded-sm transition-all duration-500"
                                    style={{ width: `${pct}%` }}
                                />
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}
