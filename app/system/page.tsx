'use client';

import React from 'react';
import { useDemo } from '@/lib/DemoContext';

const workflows = [
    { name: 'Speed-to-Lead + Receptionist', active: true },
    { name: 'DB Reactivation (Template)', active: false },
    { name: 'DB Reactivation (AI)', active: false },
    { name: 'Email Lead Parser', active: false },
    { name: 'Twilio Inbound', active: true },
];

const apiServices = [
    { name: 'GoHighLevel', endpoint: 'services.leadconnectorhq.com', status: 'connected' },
    { name: 'Vapi', endpoint: 'api.vapi.ai', status: 'connected' },
    { name: 'n8n', endpoint: 'amistry.app.n8n.cloud', status: 'connected' },
    { name: 'Anthropic (Claude)', endpoint: 'api.anthropic.com', status: 'not_configured' },
    { name: 'Twilio', endpoint: 'api.twilio.com', status: 'connected' },
];

const costBreakdown = [
    { service: 'Vapi', usage: '142 min × $0.05/min', cost: 7.10 },
    { service: 'Claude', usage: '~48K tokens', cost: 0.72 },
    { service: 'Twilio (SMS)', usage: '847 msgs × $0.0079', cost: 6.69 },
    { service: 'GHL', usage: 'Flat monthly', cost: 97.00 },
    { service: 'n8n', usage: 'Cloud plan', cost: 24.00 },
];

export default function SystemPage() {
    const { isDemo } = useDemo();

    const totalCost = costBreakdown.reduce((sum, item) => sum + item.cost, 0);

    if (!isDemo) {
        return (
            <div className="max-w-[1400px] mx-auto px-6 py-6">
                <div className="text-center py-20">
                    <p className="text-[13px] text-muted">Switch to Demo Mode to view system status</p>
                </div>
            </div>
        );
    }

    return (
        <div className="max-w-[1400px] mx-auto px-6 py-6 space-y-6">
            <h1 className="text-[16px] font-semibold text-foreground">System</h1>

            <div className="grid grid-cols-2 gap-6">
                {/* API Health Checks */}
                <div className="card p-4">
                    <h3 className="text-[13px] font-semibold text-foreground mb-4">API Health Checks</h3>
                    <div className="space-y-3">
                        {apiServices.map((svc) => (
                            <div key={svc.name} className="flex items-center justify-between py-2 border-b border-border-light last:border-0">
                                <div>
                                    <div className="text-[12px] font-medium text-foreground">{svc.name}</div>
                                    <div className="text-[10px] text-muted mono">{svc.endpoint}</div>
                                </div>
                                <div className="flex items-center gap-1.5">
                                    <span className={`w-1.5 h-1.5 rounded-full ${svc.status === 'connected' ? 'bg-green' : svc.status === 'not_configured' ? 'bg-amber' : 'bg-red'
                                        }`} />
                                    <span className={`text-[11px] ${svc.status === 'connected' ? 'text-green' : svc.status === 'not_configured' ? 'text-amber' : 'text-red'
                                        }`}>
                                        {svc.status === 'connected' ? 'Connected' : svc.status === 'not_configured' ? 'Not configured' : 'Error'}
                                    </span>
                                </div>
                            </div>
                        ))}
                    </div>
                    <button className="mt-3 w-full py-2 text-[11px] font-medium text-muted-dark border border-border rounded-md hover:bg-background transition-colors">
                        Test All Connections
                    </button>
                </div>

                {/* Workflow Status */}
                <div className="card p-4">
                    <h3 className="text-[13px] font-semibold text-foreground mb-4">Workflow Status</h3>
                    <div className="space-y-3">
                        {workflows.map((wf) => (
                            <div key={wf.name} className="flex items-center justify-between py-2 border-b border-border-light last:border-0">
                                <div className="flex items-center gap-2">
                                    <span className={`w-1.5 h-1.5 rounded-full ${wf.active ? 'bg-green' : 'bg-muted'}`} />
                                    <span className="text-[12px] text-foreground">{wf.name}</span>
                                </div>
                                <button className={`px-2.5 py-1 text-[10px] font-medium rounded-md border transition-colors ${wf.active
                                        ? 'bg-green-bg text-green border-green/20'
                                        : 'bg-background text-muted border-border'
                                    }`}>
                                    {wf.active ? 'Active' : 'Inactive'}
                                </button>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Recent Errors */}
            <div className="card p-4">
                <h3 className="text-[13px] font-semibold text-foreground mb-4">Recent Errors (24h)</h3>
                <div className="bg-background rounded-md p-4 text-center">
                    <div className="text-2xl mb-1">✅</div>
                    <p className="text-[12px] text-muted">No errors in the last 24 hours</p>
                </div>
            </div>

            {/* Cost Tracker */}
            <div className="card p-4">
                <h3 className="text-[13px] font-semibold text-foreground mb-4">Monthly Cost Tracker</h3>
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead>
                            <tr className="border-b border-border-light">
                                <th className="text-left text-[11px] font-medium text-muted uppercase tracking-wider px-4 py-2">Service</th>
                                <th className="text-left text-[11px] font-medium text-muted uppercase tracking-wider px-4 py-2">Usage</th>
                                <th className="text-right text-[11px] font-medium text-muted uppercase tracking-wider px-4 py-2">Cost</th>
                            </tr>
                        </thead>
                        <tbody>
                            {costBreakdown.map((item) => (
                                <tr key={item.service} className="border-b border-border-light last:border-0">
                                    <td className="px-4 py-2.5 text-[12px] font-medium text-foreground">{item.service}</td>
                                    <td className="px-4 py-2.5 text-[12px] text-muted-dark">{item.usage}</td>
                                    <td className="px-4 py-2.5 text-[12px] mono text-right font-medium text-foreground">${item.cost.toFixed(2)}</td>
                                </tr>
                            ))}
                            <tr className="bg-background">
                                <td className="px-4 py-2.5 text-[12px] font-semibold text-foreground" colSpan={2}>Total Monthly</td>
                                <td className="px-4 py-2.5 text-[14px] mono text-right font-bold text-foreground">${totalCost.toFixed(2)}</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Configuration */}
            <div className="card p-4">
                <h3 className="text-[13px] font-semibold text-foreground mb-4">Configuration</h3>
                <div className="grid grid-cols-2 gap-4">
                    {[
                        ['GHL Location', 'rgZVa1q•••••••••Qz'],
                        ['Timezone', 'America/Chicago'],
                        ['AI Wait Time', '90 seconds'],
                        ['Follow-up Window', '72 hours'],
                        ['Reactivation Period', '90 days'],
                        ['Claude Model', 'claude-sonnet-4-20250514'],
                    ].map(([label, value]) => (
                        <div key={label} className="flex justify-between items-center py-2 border-b border-border-light">
                            <span className="text-[11px] text-muted">{label}</span>
                            <span className="text-[11px] mono text-foreground">{value}</span>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
