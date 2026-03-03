'use client';

import React from 'react';
import { KPIData } from '@/lib/types';
import { ChartBarIcon, BoltIcon, CalendarIcon, CurrencyIcon, ClockIcon } from './Icons';

interface KPICardsProps {
    data: KPIData;
}

function ChangeIndicator({ value }: { value: number }) {
    const isPositive = value >= 0;
    return (
        <span className={isPositive ? 'change-positive' : 'change-negative'}>
            {isPositive ? '↑' : '↓'} {Math.abs(value)}%
        </span>
    );
}

export default function KPICards({ data }: KPICardsProps) {
    const cards = [
        {
            label: 'Leads',
            value: data.weeklyLeads.toString(),
            change: data.leadChange,
            sub: `${data.totalLeads} this month`,
            icon: <ChartBarIcon size={15} className="text-blue" />,
        },
        {
            label: 'Avg Response',
            value: data.avgResponseTime,
            change: null,
            sub: 'AI-powered',
            icon: <BoltIcon size={15} className="text-amber" />,
        },
        {
            label: 'Booking Rate',
            value: `${data.bookingRate}%`,
            change: data.bookingRateChange,
            sub: `${data.totalAppointments} appointments`,
            icon: <CalendarIcon size={15} className="text-purple" />,
        },
        {
            label: 'Cost/Lead',
            value: `$${data.costPerLead.toFixed(2)}`,
            change: data.costPerLeadChange,
            sub: `$${data.totalSpend} total`,
            icon: <CurrencyIcon size={15} className="text-green" />,
        },
        {
            label: 'Time Saved',
            value: `${data.timeSaved} hrs`,
            change: data.timeSavedChange,
            sub: `${data.totalMinutes} min`,
            icon: <ClockIcon size={15} className="text-teal" />,
        },
    ];

    return (
        <div className="grid grid-cols-5 gap-4">
            {cards.map((card) => (
                <div key={card.label} className="card p-5 hover:shadow-md transition-shadow">
                    <div className="flex items-center gap-2 mb-3">
                        {card.icon}
                        <span className="text-[11px] font-semibold text-muted-dark uppercase tracking-wider">
                            {card.label}
                        </span>
                    </div>
                    <div className="mono text-[28px] font-bold text-foreground leading-none">
                        {card.value}
                    </div>
                    <div className="flex items-center gap-2 mt-2">
                        {card.change !== null && <ChangeIndicator value={card.change} />}
                        <span className="text-[11px] text-muted">{card.sub}</span>
                    </div>
                </div>
            ))}
        </div>
    );
}
