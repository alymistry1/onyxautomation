'use client';

import React from 'react';
import { FunnelData } from '@/lib/types';

interface FunnelChartProps {
    data: FunnelData;
}

export default function FunnelChart({ data }: FunnelChartProps) {
    const maxValue = data.leads;
    const stages = [
        { label: 'Leads', value: data.leads },
        { label: 'Contacted', value: data.contacted },
        { label: 'Appointments', value: data.appointments },
        { label: 'Showings', value: data.showings },
    ];

    const conversions = [
        { label: 'Lead→Contact', value: maxValue > 0 ? Math.round((data.contacted / data.leads) * 100) : 0 },
        { label: 'Contact→Appt', value: data.contacted > 0 ? Math.round((data.appointments / data.contacted) * 100) : 0 },
        { label: 'Appt→Showing', value: data.appointments > 0 ? Math.round((data.showings / data.appointments) * 100) : 0 },
        { label: 'Overall', value: maxValue > 0 ? Math.round((data.showings / data.leads) * 100) : 0 },
    ];

    return (
        <div className="card p-4">
            <h3 className="text-[13px] font-semibold text-foreground mb-4">Conversion Funnel</h3>
            <div className="space-y-3">
                {stages.map((stage) => {
                    const pct = maxValue > 0 ? (stage.value / maxValue) * 100 : 0;
                    return (
                        <div key={stage.label}>
                            <div className="flex justify-between items-center mb-1">
                                <span className="text-[12px] text-muted-dark">{stage.label}</span>
                                <span className="mono text-[12px] font-semibold text-foreground">{stage.value}</span>
                            </div>
                            <div className="w-full h-3 bg-border-light rounded-sm overflow-hidden">
                                <div
                                    className="h-full bg-foreground rounded-sm transition-all duration-700"
                                    style={{ width: `${pct}%` }}
                                />
                            </div>
                        </div>
                    );
                })}
            </div>
            <div className="flex justify-between mt-4 pt-3 border-t border-border-light">
                {conversions.map((c) => (
                    <div key={c.label} className="text-center">
                        <div className="mono text-[12px] font-semibold text-foreground">{c.value}%</div>
                        <div className="text-[10px] text-muted">{c.label}</div>
                    </div>
                ))}
            </div>
        </div>
    );
}
