'use client';

import React from 'react';

interface SystemHealthProps {
    data: {
        n8n: { status: string; label: string };
        vapi: { status: string; label: string };
        twilio: { status: string; label: string };
        claude: { status: string; label: string };
        errors24h: number;
        vapiMinutes: { used: number; total: number };
        smsSent: number;
        monthlyCost: number;
    };
}

function StatusDot({ status }: { status: string }) {
    const color = status === 'operational' ? 'bg-green' : status === 'degraded' ? 'bg-amber' : 'bg-red';
    return <span className={`w-1.5 h-1.5 rounded-full ${color}`} />;
}

export default function SystemHealth({ data }: SystemHealthProps) {
    const services = [data.n8n, data.vapi, data.twilio, data.claude];
    const vapiPct = (data.vapiMinutes.used / data.vapiMinutes.total) * 100;

    return (
        <div className="card p-4">
            <h3 className="text-[13px] font-semibold text-foreground mb-3">System Health</h3>

            {/* Service statuses */}
            <div className="grid grid-cols-2 gap-2 mb-4">
                {services.map((svc) => (
                    <div key={svc.label} className="flex items-center gap-1.5">
                        <StatusDot status={svc.status} />
                        <span className="text-[11px] text-muted-dark">{svc.label}</span>
                    </div>
                ))}
            </div>

            {/* Metrics */}
            <div className="border-t border-border-light pt-3 space-y-2.5">
                <div className="flex justify-between items-center">
                    <span className="text-[11px] text-muted">Errors (24h)</span>
                    <span className="mono text-[12px] font-medium text-foreground">{data.errors24h}</span>
                </div>

                {/* Vapi minutes progress bar */}
                <div>
                    <div className="flex justify-between items-center mb-1">
                        <span className="text-[11px] text-muted">Vapi minutes</span>
                        <span className="mono text-[11px] text-muted">{data.vapiMinutes.used} / {data.vapiMinutes.total}</span>
                    </div>
                    <div className="w-full h-1.5 bg-border-light rounded-full overflow-hidden">
                        <div
                            className="h-full bg-foreground rounded-full transition-all duration-500"
                            style={{ width: `${vapiPct}%` }}
                        />
                    </div>
                </div>

                <div className="flex justify-between items-center">
                    <span className="text-[11px] text-muted">SMS sent</span>
                    <span className="mono text-[12px] font-medium text-foreground">{data.smsSent}</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-[11px] text-muted">Monthly cost</span>
                    <span className="mono text-[12px] font-medium text-foreground">${data.monthlyCost}</span>
                </div>
            </div>
        </div>
    );
}
