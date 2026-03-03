'use client';

import React, { useState, useMemo } from 'react';
import { useDemo } from '@/lib/DemoContext';
import { demoSourceData, demoLeadVolume } from '@/lib/demoData';
import { CurrencyIcon, CpuIcon, ChartBarIcon, ClockIcon, QuestionIcon, MessageIcon, HomeIcon, FlameIcon, TrendUpIcon, BuildingIcon } from '@/components/Icons';
import {
    LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer,
    BarChart, Bar, AreaChart, Area,
} from 'recharts';

const tooltipStyle = {
    background: '#fff',
    border: '1px solid #E5E5E5',
    borderRadius: 4,
    fontSize: 12,
    padding: '6px 10px',
};

export default function AnalyticsPage() {
    const { isDemo } = useDemo();
    const [adSpend, setAdSpend] = useState('118');
    const [adSpendPeriod, setAdSpendPeriod] = useState<'weekly' | 'monthly'>('weekly');

    const leadVolume = isDemo ? demoLeadVolume : [];
    const sourceData = isDemo ? demoSourceData : [];

    const totalLeads = isDemo ? 147 : 0;
    const costPerLead = useMemo(() => {
        const spend = parseFloat(adSpend) || 0;
        if (totalLeads === 0) return 0;
        const monthlySpend = adSpendPeriod === 'weekly' ? spend * 4.33 : spend;
        return monthlySpend / totalLeads;
    }, [adSpend, adSpendPeriod]);

    // Generate mock data for analytics
    const responseTimeData = isDemo ? [
        { bucket: '0s', count: 28 }, { bucket: '5s', count: 22 }, { bucket: '10s', count: 15 },
        { bucket: '15s', count: 10 }, { bucket: '20s', count: 7 }, { bucket: '25s', count: 5 },
        { bucket: '30s', count: 4 }, { bucket: '35s', count: 3 }, { bucket: '40s', count: 2 },
        { bucket: '45s', count: 1 }, { bucket: '50s', count: 1 }, { bucket: '55s', count: 0 },
    ] : [];

    const conversionBySource = isDemo ? [
        { source: 'Zillow', leads: 42, appointments: 16, rate: 38 },
        { source: 'Facebook', leads: 38, appointments: 14, rate: 37 },
        { source: 'LoopNet', leads: 24, appointments: 11, rate: 46 },
        { source: 'Realtor', leads: 19, appointments: 6, rate: 32 },
        { source: 'HAR', leads: 14, appointments: 5, rate: 36 },
        { source: 'Homes.com', leads: 10, appointments: 4, rate: 40 },
    ] : [];

    const smsVolume = isDemo ? Array.from({ length: 14 }, (_, i) => ({
        day: new Date(Date.now() - (13 - i) * 86400000).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
        sent: Math.floor(20 + Math.sin(i * 0.8) * 15 + Math.random() * 10),
        received: Math.floor(12 + Math.sin(i * 0.6) * 8 + Math.random() * 6),
    })) : [];

    const callDuration = isDemo ? [
        { range: '0-1m', count: 8 },
        { range: '1-3m', count: 22 },
        { range: '3-5m', count: 15 },
        { range: '5-10m', count: 9 },
        { range: '10m+', count: 4 },
    ] : [];

    // DB Reactivation analytics
    const reactivationData = isDemo ? [
        { week: 'Wk 1', sent: 25, replied: 8, reengaged: 3 },
        { week: 'Wk 2', sent: 25, replied: 11, reengaged: 5 },
        { week: 'Wk 3', sent: 25, replied: 7, reengaged: 2 },
        { week: 'Wk 4', sent: 25, replied: 13, reengaged: 6 },
    ] : [];

    const reactivationStats = isDemo ? {
        totalSent: 100,
        totalReplied: 39,
        totalReengaged: 16,
        responseRate: 39,
        reengagementRate: 16,
        templateVsAI: { template: 35, ai: 65 },
    } : null;

    // CRE vs Residential comparison data
    const creVsResiVolume = isDemo ? Array.from({ length: 12 }, (_, i) => {
        const month = new Date(Date.now() - (11 - i) * 30 * 86400000).toLocaleDateString('en-US', { month: 'short' });
        return {
            month,
            residential: Math.floor(18 + Math.sin(i * 0.5) * 8 + Math.random() * 5),
            commercial: Math.floor(6 + Math.sin(i * 0.7) * 4 + Math.random() * 3),
        };
    }) : [];

    const creVsResiFunnel = isDemo ? {
        residential: { leads: 102, contacted: 72, appointments: 41, showings: 24, won: 2 },
        commercial: { leads: 45, contacted: 26, appointments: 15, showings: 7, won: 1 },
    } : null;

    const creVsResiMetrics = isDemo ? {
        residential: {
            avgDeal: '$8,200',
            avgResponse: '1.2s',
            closeRate: '2.0%',
            avgDaysToClose: 34,
            topSource: 'Zillow',
            costPerLead: '$3.45',
        },
        commercial: {
            avgDeal: '$14,600',
            avgResponse: '1.8s',
            closeRate: '2.2%',
            avgDaysToClose: 58,
            topSource: 'LoopNet',
            costPerLead: '$6.10',
        },
    } : null;

    const creVsResiBySource = isDemo ? [
        { source: 'Zillow', residential: 42, commercial: 0 },
        { source: 'Facebook', residential: 30, commercial: 8 },
        { source: 'LoopNet', residential: 0, commercial: 24 },
        { source: 'Realtor', residential: 14, commercial: 5 },
        { source: 'HAR', residential: 10, commercial: 4 },
        { source: 'Homes.com', residential: 6, commercial: 4 },
    ] : [];

    if (!isDemo) {
        return (
            <div className="max-w-[1400px] mx-auto px-6 py-6">
                <div className="text-center py-20">
                    <p className="text-[13px] text-muted">Switch to Demo Mode to view analytics</p>
                </div>
            </div>
        );
    }

    return (
        <div className="max-w-[1400px] mx-auto px-6 py-6 space-y-6">
            <h1 className="text-[16px] font-semibold text-foreground">Analytics</h1>

            {/* ═══ Ad Spend & Cost Per Lead ═══ */}
            <div className="card p-4">
                <h3 className="text-[13px] font-semibold text-foreground mb-4 flex items-center gap-1.5"><CurrencyIcon size={14} className="text-green" /> Ad Spend & Cost Per Lead</h3>
                <div className="grid grid-cols-3 gap-4">
                    <div className="bg-background rounded-md p-4">
                        <div className="text-[10px] uppercase tracking-wider text-muted font-medium mb-2">Ad Spend Input</div>
                        <div className="flex items-center gap-2">
                            <span className="text-[14px] text-muted">$</span>
                            <input
                                type="number"
                                value={adSpend}
                                onChange={(e) => setAdSpend(e.target.value)}
                                className="w-24 px-2 py-1.5 text-[14px] mono font-bold border border-border rounded-md bg-card focus:outline-none focus:border-foreground"
                            />
                            <select
                                value={adSpendPeriod}
                                onChange={(e) => setAdSpendPeriod(e.target.value as 'weekly' | 'monthly')}
                                className="px-2 py-1.5 text-[11px] border border-border rounded-md bg-card focus:outline-none focus:border-foreground cursor-pointer"
                            >
                                <option value="weekly">/ week</option>
                                <option value="monthly">/ month</option>
                            </select>
                        </div>
                        <div className="text-[9px] text-muted mt-1.5">Manual input — update when you change ad budgets</div>
                    </div>
                    <div className="bg-background rounded-md p-4 text-center">
                        <div className="text-[10px] uppercase tracking-wider text-muted font-medium mb-1">Cost Per Lead</div>
                        <div className="mono text-2xl font-bold text-foreground">${costPerLead.toFixed(2)}</div>
                        <div className="text-[10px] text-green font-medium mt-0.5">↓ 15% vs last month</div>
                    </div>
                    <div className="bg-background rounded-md p-4 text-center">
                        <div className="text-[10px] uppercase tracking-wider text-muted font-medium mb-1">Monthly Ad Spend</div>
                        <div className="mono text-2xl font-bold text-foreground">
                            ${(adSpendPeriod === 'weekly' ? (parseFloat(adSpend) || 0) * 4.33 : parseFloat(adSpend) || 0).toFixed(0)}
                        </div>
                        <div className="text-[10px] text-muted mt-0.5">{totalLeads} leads this month</div>
                    </div>
                </div>
            </div>

            {/* Row 1: Response Time + Lead Volume */}
            <div className="grid grid-cols-2 gap-6">
                <div className="card p-4">
                    <h3 className="text-[13px] font-semibold text-foreground mb-4">Response Time Distribution</h3>
                    <div className="h-48">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={responseTimeData}>
                                <XAxis dataKey="bucket" tick={{ fontSize: 10, fill: '#888' }} axisLine={{ stroke: '#E5E5E5' }} tickLine={false} />
                                <YAxis tick={{ fontSize: 10, fill: '#888' }} axisLine={false} tickLine={false} width={24} />
                                <Tooltip contentStyle={tooltipStyle} />
                                <Bar dataKey="count" fill="#111111" radius={[2, 2, 0, 0]} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                <div className="card p-4">
                    <h3 className="text-[13px] font-semibold text-foreground mb-4">Lead Volume by Source (30 days)</h3>
                    <div className="h-48">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={leadVolume}>
                                <XAxis dataKey="date" tick={{ fontSize: 10, fill: '#888' }} axisLine={{ stroke: '#E5E5E5' }} tickLine={false} interval={4} />
                                <YAxis tick={{ fontSize: 10, fill: '#888' }} axisLine={false} tickLine={false} width={24} />
                                <Tooltip contentStyle={tooltipStyle} />
                                <Area type="monotone" dataKey="leads" stroke="#111" fill="#111" fillOpacity={0.08} strokeWidth={1.5} />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            </div>

            {/* Row 2: Conversion by Source */}
            <div className="card p-4">
                <h3 className="text-[13px] font-semibold text-foreground mb-4">Conversion by Source</h3>
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead>
                            <tr className="border-b border-border-light">
                                <th className="text-left text-[11px] font-medium text-muted uppercase tracking-wider px-4 py-2">Source</th>
                                <th className="text-right text-[11px] font-medium text-muted uppercase tracking-wider px-4 py-2">Leads</th>
                                <th className="text-right text-[11px] font-medium text-muted uppercase tracking-wider px-4 py-2">Appointments</th>
                                <th className="text-right text-[11px] font-medium text-muted uppercase tracking-wider px-4 py-2">Conv. Rate</th>
                                <th className="text-left text-[11px] font-medium text-muted uppercase tracking-wider px-4 py-2 w-[40%]">Bar</th>
                            </tr>
                        </thead>
                        <tbody>
                            {conversionBySource.map((row) => (
                                <tr key={row.source} className="border-b border-border-light last:border-0">
                                    <td className="px-4 py-2.5 text-[12px] font-medium text-foreground">{row.source}</td>
                                    <td className="px-4 py-2.5 text-[12px] mono text-right text-foreground">{row.leads}</td>
                                    <td className="px-4 py-2.5 text-[12px] mono text-right text-foreground">{row.appointments}</td>
                                    <td className="px-4 py-2.5 text-[12px] mono text-right text-foreground">{row.rate}%</td>
                                    <td className="px-4 py-2.5">
                                        <div className="w-full h-2 bg-border-light rounded-sm overflow-hidden">
                                            <div className="h-full bg-foreground rounded-sm" style={{ width: `${row.rate}%` }} />
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* ═══ Database Reactivation Analytics ═══ */}
            <div className="card p-4">
                <h3 className="text-[13px] font-semibold text-foreground mb-4 flex items-center gap-1.5"><TrendUpIcon size={14} className="text-blue" /> Database Reactivation Analytics</h3>
                <div className="grid grid-cols-2 gap-6">
                    {/* Chart */}
                    <div>
                        <div className="text-[11px] font-medium text-muted-dark mb-3">Campaign Performance (Last 4 Weeks)</div>
                        <div className="h-48">
                            <ResponsiveContainer width="100%" height="100%">
                                <BarChart data={reactivationData}>
                                    <XAxis dataKey="week" tick={{ fontSize: 10, fill: '#888' }} axisLine={{ stroke: '#E5E5E5' }} tickLine={false} />
                                    <YAxis tick={{ fontSize: 10, fill: '#888' }} axisLine={false} tickLine={false} width={24} />
                                    <Tooltip contentStyle={tooltipStyle} />
                                    <Bar dataKey="sent" fill="#E5E5E5" radius={[2, 2, 0, 0]} name="Sent" />
                                    <Bar dataKey="replied" fill="#888888" radius={[2, 2, 0, 0]} name="Replied" />
                                    <Bar dataKey="reengaged" fill="#111111" radius={[2, 2, 0, 0]} name="Re-engaged" />
                                </BarChart>
                            </ResponsiveContainer>
                        </div>
                        <div className="flex gap-4 mt-2 justify-center">
                            <div className="flex items-center gap-1.5"><span className="w-3 h-2 bg-border inline-block rounded-sm" /> <span className="text-[10px] text-muted">Sent</span></div>
                            <div className="flex items-center gap-1.5"><span className="w-3 h-2 bg-muted inline-block rounded-sm" /> <span className="text-[10px] text-muted">Replied</span></div>
                            <div className="flex items-center gap-1.5"><span className="w-3 h-2 bg-foreground inline-block rounded-sm" /> <span className="text-[10px] text-muted">Re-engaged</span></div>
                        </div>
                    </div>

                    {/* Stats */}
                    {reactivationStats && (
                        <div className="space-y-3">
                            <div className="grid grid-cols-3 gap-3">
                                <div className="bg-background rounded-md p-3 text-center">
                                    <div className="mono text-lg font-bold text-foreground">{reactivationStats.totalSent}</div>
                                    <div className="text-[10px] text-muted">Sent</div>
                                </div>
                                <div className="bg-background rounded-md p-3 text-center">
                                    <div className="mono text-lg font-bold text-foreground">{reactivationStats.totalReplied}</div>
                                    <div className="text-[10px] text-muted">Replied</div>
                                </div>
                                <div className="bg-background rounded-md p-3 text-center">
                                    <div className="mono text-lg font-bold text-foreground">{reactivationStats.totalReengaged}</div>
                                    <div className="text-[10px] text-muted">Re-engaged</div>
                                </div>
                            </div>
                            <div className="bg-background rounded-md p-3">
                                <div className="flex justify-between items-center mb-2">
                                    <span className="text-[11px] text-muted-dark">Response Rate</span>
                                    <span className="mono text-[12px] font-semibold text-foreground">{reactivationStats.responseRate}%</span>
                                </div>
                                <div className="w-full h-2 bg-border-light rounded-full overflow-hidden">
                                    <div className="h-full bg-foreground rounded-full" style={{ width: `${reactivationStats.responseRate}%` }} />
                                </div>
                            </div>
                            <div className="bg-background rounded-md p-3">
                                <div className="flex justify-between items-center mb-2">
                                    <span className="text-[11px] text-muted-dark">Re-engagement Rate</span>
                                    <span className="mono text-[12px] font-semibold text-foreground">{reactivationStats.reengagementRate}%</span>
                                </div>
                                <div className="w-full h-2 bg-border-light rounded-full overflow-hidden">
                                    <div className="h-full bg-green rounded-full" style={{ width: `${reactivationStats.reengagementRate}%` }} />
                                </div>
                            </div>
                            <div className="bg-background rounded-md p-3">
                                <div className="text-[10px] uppercase tracking-wider text-muted font-medium mb-2">Template vs AI Performance</div>
                                <div className="flex gap-2 items-center">
                                    <div className="flex-1">
                                        <div className="flex justify-between text-[10px] mb-0.5">
                                            <span className="text-muted">Template</span>
                                            <span className="text-foreground font-medium">{reactivationStats.templateVsAI.template}%</span>
                                        </div>
                                        <div className="w-full h-1.5 bg-border-light rounded-full overflow-hidden">
                                            <div className="h-full bg-muted rounded-full" style={{ width: `${reactivationStats.templateVsAI.template}%` }} />
                                        </div>
                                    </div>
                                    <span className="text-[10px] text-muted">vs</span>
                                    <div className="flex-1">
                                        <div className="flex justify-between text-[10px] mb-0.5">
                                            <span className="text-muted">AI</span>
                                            <span className="text-foreground font-medium">{reactivationStats.templateVsAI.ai}%</span>
                                        </div>
                                        <div className="w-full h-1.5 bg-border-light rounded-full overflow-hidden">
                                            <div className="h-full bg-foreground rounded-full" style={{ width: `${reactivationStats.templateVsAI.ai}%` }} />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </div>

            {/* Row 3: SMS Volume + Call Duration */}
            <div className="grid grid-cols-2 gap-6">
                <div className="card p-4">
                    <h3 className="text-[13px] font-semibold text-foreground mb-4">SMS Volume (14 days)</h3>
                    <div className="h-48">
                        <ResponsiveContainer width="100%" height="100%">
                            <LineChart data={smsVolume}>
                                <XAxis dataKey="day" tick={{ fontSize: 10, fill: '#888' }} axisLine={{ stroke: '#E5E5E5' }} tickLine={false} interval={2} />
                                <YAxis tick={{ fontSize: 10, fill: '#888' }} axisLine={false} tickLine={false} width={24} />
                                <Tooltip contentStyle={tooltipStyle} />
                                <Line type="monotone" dataKey="sent" stroke="#111" strokeWidth={1.5} dot={false} name="Sent" />
                                <Line type="monotone" dataKey="received" stroke="#888" strokeWidth={1} strokeDasharray="3 3" dot={false} name="Received" />
                            </LineChart>
                        </ResponsiveContainer>
                    </div>
                    <div className="flex gap-4 mt-2 justify-center">
                        <div className="flex items-center gap-1.5"><span className="w-4 h-0.5 bg-foreground inline-block" /> <span className="text-[10px] text-muted">Sent</span></div>
                        <div className="flex items-center gap-1.5"><span className="w-4 h-0.5 bg-muted inline-block border-t border-dashed" /> <span className="text-[10px] text-muted">Received</span></div>
                    </div>
                </div>

                <div className="card p-4">
                    <h3 className="text-[13px] font-semibold text-foreground mb-4">Call Duration Distribution</h3>
                    <div className="h-48">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={callDuration}>
                                <XAxis dataKey="range" tick={{ fontSize: 10, fill: '#888' }} axisLine={{ stroke: '#E5E5E5' }} tickLine={false} />
                                <YAxis tick={{ fontSize: 10, fill: '#888' }} axisLine={false} tickLine={false} width={24} />
                                <Tooltip contentStyle={tooltipStyle} />
                                <Bar dataKey="count" fill="#111111" radius={[2, 2, 0, 0]} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            </div>

            {/* ═══ Inbound Receptionist AI Trends ═══ */}
            <div className="card p-4">
                <div className="flex items-center gap-2 mb-4">
                    <h3 className="text-[13px] font-semibold text-foreground flex items-center gap-1.5"><CpuIcon size={14} className="text-purple" /> Inbound Receptionist — AI Trends</h3>
                    <span className="text-[9px] px-1.5 py-0.5 bg-purple-bg text-purple rounded-full font-medium">Auto-generated</span>
                </div>
                <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2.5">
                        <div className="text-[11px] font-medium text-muted-dark mb-1">Voice Call Insights</div>
                        {[
                            { icon: <ChartBarIcon size={13} className="text-blue" />, text: 'Average call duration trending up to 4.2 min — leads are engaging more deeply with Vapi.' },
                            { icon: <ClockIcon size={13} className="text-amber" />, text: 'Peak call times: 11am-1pm and 5pm-7pm CST. Consider scheduling Mickey\'s manual callbacks around these windows.' },
                            { icon: <QuestionIcon size={13} className="text-purple" />, text: 'Top unanswered question: "Can you negotiate on rent?" (14 calls). Consider adding a Vapi response for this.' },
                        ].map((t, i) => (
                            <div key={i} className="flex gap-2 py-2 px-3 bg-background rounded-md">
                                <span className="shrink-0 mt-0.5">{t.icon}</span>
                                <p className="text-[11px] text-foreground leading-relaxed">{t.text}</p>
                            </div>
                        ))}
                    </div>
                    <div className="space-y-2.5">
                        <div className="text-[11px] font-medium text-muted-dark mb-1">SMS Insights</div>
                        {[
                            { icon: <MessageIcon size={13} className="text-teal" />, text: 'Average response time to inbound SMS: 1.4 seconds. Leads who get sub-5s responses convert 3x more.' },
                            { icon: <HomeIcon size={13} className="text-blue" />, text: 'Most requested: 3-bed homes under $350K in Sugar Land and Katy. 32% of all SMS inquiries.' },
                            { icon: <FlameIcon size={13} className="text-red" />, text: '4 leads this week mentioned competing agents/properties — time-sensitive follow-up recommended.' },
                        ].map((t, i) => (
                            <div key={i} className="flex gap-2 py-2 px-3 bg-background rounded-md">
                                <span className="shrink-0 mt-0.5">{t.icon}</span>
                                <p className="text-[11px] text-foreground leading-relaxed">{t.text}</p>
                            </div>
                        ))}
                    </div>
                </div>
                <div className="mt-3 pt-3 border-t border-border-light text-right">
                    <span className="text-[9px] text-muted">Based on 47 conversations · Updated 2 hours ago</span>
                </div>
            </div>

            {/* ═══ CRE vs Residential Analytics ═══ */}
            <div className="card p-4">
                <div className="flex items-center gap-2 mb-5">
                    <h3 className="text-[13px] font-semibold text-foreground flex items-center gap-1.5">
                        <BuildingIcon size={14} className="text-indigo" /> Commercial vs Residential
                    </h3>
                    <span className="text-[9px] px-1.5 py-0.5 bg-indigo-bg text-indigo rounded-full font-medium">GHL Tags</span>
                </div>

                {/* Lead Volume Trend — dual line */}
                <div className="grid grid-cols-2 gap-6 mb-6">
                    <div>
                        <div className="text-[11px] font-medium text-muted-dark mb-3">Lead Volume (12 months)</div>
                        <div className="h-48">
                            <ResponsiveContainer width="100%" height="100%">
                                <AreaChart data={creVsResiVolume}>
                                    <XAxis dataKey="month" tick={{ fontSize: 10, fill: '#888' }} axisLine={{ stroke: '#E5E5E5' }} tickLine={false} />
                                    <YAxis tick={{ fontSize: 10, fill: '#888' }} axisLine={false} tickLine={false} width={24} />
                                    <Tooltip contentStyle={tooltipStyle} />
                                    <Area type="monotone" dataKey="residential" stroke="#10B981" fill="#10B981" fillOpacity={0.08} strokeWidth={1.5} name="Residential" />
                                    <Area type="monotone" dataKey="commercial" stroke="#6366F1" fill="#6366F1" fillOpacity={0.08} strokeWidth={1.5} name="Commercial" />
                                </AreaChart>
                            </ResponsiveContainer>
                        </div>
                        <div className="flex gap-4 mt-2 justify-center">
                            <div className="flex items-center gap-1.5"><span className="w-3 h-0.5 rounded-full inline-block" style={{ background: '#10B981' }} /> <span className="text-[10px] text-muted">Residential</span></div>
                            <div className="flex items-center gap-1.5"><span className="w-3 h-0.5 rounded-full inline-block" style={{ background: '#6366F1' }} /> <span className="text-[10px] text-muted">Commercial</span></div>
                        </div>
                    </div>

                    {/* Source Breakdown — stacked bar */}
                    <div>
                        <div className="text-[11px] font-medium text-muted-dark mb-3">Leads by Source</div>
                        <div className="h-48">
                            <ResponsiveContainer width="100%" height="100%">
                                <BarChart data={creVsResiBySource}>
                                    <XAxis dataKey="source" tick={{ fontSize: 10, fill: '#888' }} axisLine={{ stroke: '#E5E5E5' }} tickLine={false} />
                                    <YAxis tick={{ fontSize: 10, fill: '#888' }} axisLine={false} tickLine={false} width={24} />
                                    <Tooltip contentStyle={tooltipStyle} />
                                    <Bar dataKey="residential" stackId="a" fill="#10B981" radius={[0, 0, 0, 0]} name="Residential" />
                                    <Bar dataKey="commercial" stackId="a" fill="#6366F1" radius={[2, 2, 0, 0]} name="Commercial" />
                                </BarChart>
                            </ResponsiveContainer>
                        </div>
                        <div className="flex gap-4 mt-2 justify-center">
                            <div className="flex items-center gap-1.5"><span className="w-3 h-2 rounded-sm inline-block" style={{ background: '#10B981' }} /> <span className="text-[10px] text-muted">Residential</span></div>
                            <div className="flex items-center gap-1.5"><span className="w-3 h-2 rounded-sm inline-block" style={{ background: '#6366F1' }} /> <span className="text-[10px] text-muted">Commercial</span></div>
                        </div>
                    </div>
                </div>

                {/* Conversion Funnel Comparison */}
                {creVsResiFunnel && (
                    <div className="mb-6">
                        <div className="text-[11px] font-medium text-muted-dark mb-3">Conversion Funnel</div>
                        <div className="grid grid-cols-5 gap-3">
                            {(['leads', 'contacted', 'appointments', 'showings', 'won'] as const).map((stage) => {
                                const resiVal = creVsResiFunnel.residential[stage];
                                const creVal = creVsResiFunnel.commercial[stage];
                                const maxVal = Math.max(resiVal, creVal);
                                return (
                                    <div key={stage} className="bg-background rounded-md p-3">
                                        <div className="text-[10px] uppercase tracking-wider text-muted font-medium mb-2 text-center">
                                            {stage === 'won' ? 'Won' : stage.charAt(0).toUpperCase() + stage.slice(1)}
                                        </div>
                                        <div className="space-y-2">
                                            <div>
                                                <div className="flex justify-between text-[10px] mb-0.5">
                                                    <span className="flex items-center gap-1"><HomeIcon size={9} className="text-green" /> Resi</span>
                                                    <span className="mono font-medium text-foreground">{resiVal}</span>
                                                </div>
                                                <div className="w-full h-1.5 bg-border-light rounded-full overflow-hidden">
                                                    <div className="h-full rounded-full" style={{ width: `${(resiVal / maxVal) * 100}%`, background: '#10B981' }} />
                                                </div>
                                            </div>
                                            <div>
                                                <div className="flex justify-between text-[10px] mb-0.5">
                                                    <span className="flex items-center gap-1"><BuildingIcon size={9} className="text-indigo" /> CRE</span>
                                                    <span className="mono font-medium text-foreground">{creVal}</span>
                                                </div>
                                                <div className="w-full h-1.5 bg-border-light rounded-full overflow-hidden">
                                                    <div className="h-full rounded-full" style={{ width: `${(creVal / maxVal) * 100}%`, background: '#6366F1' }} />
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                )}

                {/* Deal Metrics Comparison */}
                {creVsResiMetrics && (
                    <div>
                        <div className="text-[11px] font-medium text-muted-dark mb-3">Key Metrics Comparison</div>
                        <div className="overflow-x-auto">
                            <table className="w-full">
                                <thead>
                                    <tr className="border-b border-border-light">
                                        <th className="text-left text-[11px] font-medium text-muted uppercase tracking-wider px-4 py-2">Metric</th>
                                        <th className="text-center text-[11px] font-medium uppercase tracking-wider px-4 py-2" style={{ color: '#10B981' }}>
                                            <span className="flex items-center gap-1 justify-center"><HomeIcon size={10} className="text-green" /> Residential</span>
                                        </th>
                                        <th className="text-center text-[11px] font-medium uppercase tracking-wider px-4 py-2" style={{ color: '#6366F1' }}>
                                            <span className="flex items-center gap-1 justify-center"><BuildingIcon size={10} className="text-indigo" /> Commercial</span>
                                        </th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {[
                                        { label: 'Avg Commission', resi: creVsResiMetrics.residential.avgDeal, cre: creVsResiMetrics.commercial.avgDeal },
                                        { label: 'Avg Response Time', resi: creVsResiMetrics.residential.avgResponse, cre: creVsResiMetrics.commercial.avgResponse },
                                        { label: 'Close Rate', resi: creVsResiMetrics.residential.closeRate, cre: creVsResiMetrics.commercial.closeRate },
                                        { label: 'Avg Days to Close', resi: `${creVsResiMetrics.residential.avgDaysToClose}`, cre: `${creVsResiMetrics.commercial.avgDaysToClose}` },
                                        { label: 'Top Source', resi: creVsResiMetrics.residential.topSource, cre: creVsResiMetrics.commercial.topSource },
                                        { label: 'Cost Per Lead', resi: creVsResiMetrics.residential.costPerLead, cre: creVsResiMetrics.commercial.costPerLead },
                                    ].map((row) => (
                                        <tr key={row.label} className="border-b border-border-light last:border-0">
                                            <td className="px-4 py-2.5 text-[12px] font-medium text-foreground">{row.label}</td>
                                            <td className="px-4 py-2.5 text-[12px] mono text-center text-foreground">{row.resi}</td>
                                            <td className="px-4 py-2.5 text-[12px] mono text-center text-foreground">{row.cre}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                )}
            </div>

            {/* Row 4: Revenue Attribution */}
            <div className="card p-4">
                <h3 className="text-[13px] font-semibold text-foreground mb-4">Revenue Attribution</h3>
                <div className="grid grid-cols-4 gap-4">
                    {[
                        { label: 'Won Deals', value: '3', sub: 'This month' },
                        { label: 'Avg Commission', value: '$8,400', sub: 'Per deal' },
                        { label: 'Total Revenue', value: '$25,200', sub: 'Month to date' },
                        { label: 'ROI', value: `${((25200 / ((parseFloat(adSpend) || 1) * (adSpendPeriod === 'weekly' ? 4.33 : 1))) * 100).toFixed(0)}%`, sub: 'On ad spend' },
                    ].map((item) => (
                        <div key={item.label} className="text-center py-4 bg-background rounded-md">
                            <div className="mono text-xl font-bold text-foreground">{item.value}</div>
                            <div className="text-[11px] font-medium text-muted-dark mt-0.5">{item.label}</div>
                            <div className="text-[10px] text-muted">{item.sub}</div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
