'use client';

import React from 'react';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

interface LeadVolumeChartProps {
    data: { date: string; leads: number }[];
}

export default function LeadVolumeChart({ data }: LeadVolumeChartProps) {
    return (
        <div className="card p-4">
            <h3 className="text-[13px] font-semibold text-foreground mb-4">Lead Volume</h3>
            <div className="h-48">
                <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={data}>
                        <XAxis
                            dataKey="date"
                            tick={{ fontSize: 10, fill: '#888' }}
                            axisLine={{ stroke: '#E5E5E5' }}
                            tickLine={false}
                            interval={4}
                        />
                        <YAxis
                            tick={{ fontSize: 10, fill: '#888' }}
                            axisLine={false}
                            tickLine={false}
                            width={24}
                        />
                        <Tooltip
                            contentStyle={{
                                background: '#fff',
                                border: '1px solid #E5E5E5',
                                borderRadius: 4,
                                fontSize: 12,
                                padding: '6px 10px',
                            }}
                        />
                        <Line
                            type="monotone"
                            dataKey="leads"
                            stroke="#111111"
                            strokeWidth={1.5}
                            dot={false}
                            activeDot={{ r: 3, fill: '#111' }}
                        />
                    </LineChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
}
