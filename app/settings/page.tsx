'use client';

import React, { useState } from 'react';
import { BuildingIcon, CpuIcon, PhoneIcon, ShieldIcon, GearIcon, LinkIcon, BoltIcon, MessageIcon, WrenchIcon } from '@/components/Icons';

interface SettingField {
    label: string;
    value: string;
    masked?: boolean;
    key: string;
}

interface SettingsGroup {
    title: string;
    icon: React.ReactNode;
    fields: SettingField[];
}

function SettingsCard({ group, values, onChange }: {
    group: SettingsGroup;
    values: Record<string, string>;
    onChange: (key: string, val: string) => void;
}) {
    const [revealed, setRevealed] = useState<Set<string>>(new Set());
    const [editing, setEditing] = useState<string | null>(null);
    const [editValue, setEditValue] = useState('');

    const toggleReveal = (key: string) => {
        setRevealed(prev => {
            const next = new Set(prev);
            if (next.has(key)) next.delete(key);
            else next.add(key);
            return next;
        });
    };

    const startEdit = (field: SettingField) => {
        setEditing(field.key);
        setEditValue(values[field.key] || field.value);
    };

    const saveEdit = (key: string) => {
        onChange(key, editValue);
        setEditing(null);
    };

    const maskValue = (val: string) => {
        if (!val || val === 'Not set') return 'Not set';
        if (val.length <= 8) return '••••••••';
        return val.slice(0, 6) + '••••••••••••';
    };

    return (
        <div className="card p-5">
            <div className="flex items-center gap-2 mb-4">
                {group.icon}
                <h3 className="text-[14px] font-semibold text-foreground">{group.title}</h3>
            </div>
            <div className="space-y-1">
                {group.fields.map((field) => {
                    const currentVal = values[field.key] || field.value;
                    const isEditing = editing === field.key;
                    const isRevealed = revealed.has(field.key);
                    const isEmpty = !currentVal || currentVal === 'Not set';

                    return (
                        <div key={field.key} className="flex items-center justify-between py-2.5 px-3 rounded-lg hover:bg-background/60 transition-colors group">
                            <span className="text-[12px] text-muted-dark min-w-[180px] font-medium">{field.label}</span>
                            <div className="flex items-center gap-2 flex-1 justify-end">
                                {isEditing ? (
                                    <div className="flex items-center gap-1.5">
                                        <input
                                            type="text"
                                            value={editValue}
                                            onChange={(e) => setEditValue(e.target.value)}
                                            className="px-2.5 py-1.5 text-[11px] mono border border-border rounded-lg bg-background focus:outline-none focus:border-indigo focus:ring-1 focus:ring-indigo/20 w-72 transition-all"
                                            autoFocus
                                        />
                                        <button
                                            onClick={() => saveEdit(field.key)}
                                            className="px-3 py-1.5 text-[10px] font-semibold btn-primary rounded-lg"
                                        >
                                            Save
                                        </button>
                                        <button
                                            onClick={() => setEditing(null)}
                                            className="px-2 py-1.5 text-[10px] text-muted hover:text-foreground transition-colors"
                                        >
                                            Cancel
                                        </button>
                                    </div>
                                ) : (
                                    <>
                                        <span className={`text-[11px] mono truncate max-w-xs ${isEmpty ? 'text-red italic' : 'text-foreground'}`}>
                                            {field.masked && !isRevealed ? maskValue(currentVal) : currentVal}
                                        </span>
                                        {!isEmpty && (
                                            <span className="w-1.5 h-1.5 rounded-full bg-green flex-shrink-0" />
                                        )}
                                        {isEmpty && (
                                            <span className="w-1.5 h-1.5 rounded-full bg-red flex-shrink-0" />
                                        )}
                                        <div className="flex items-center gap-0.5 opacity-0 group-hover:opacity-100 transition-opacity">
                                            {field.masked && (
                                                <button
                                                    onClick={() => toggleReveal(field.key)}
                                                    className="p-1 text-muted hover:text-foreground rounded-md hover:bg-border-light transition-all"
                                                    title={isRevealed ? 'Hide' : 'Reveal'}
                                                >
                                                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                        {isRevealed ? (
                                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3.98 8.223A10.477 10.477 0 001.934 12C3.226 16.338 7.244 19.5 12 19.5c.993 0 1.953-.138 2.863-.395M6.228 6.228A10.45 10.45 0 0112 4.5c4.756 0 8.773 3.162 10.065 7.498a10.523 10.523 0 01-4.293 5.774M6.228 6.228L3 3m3.228 3.228l3.65 3.65m7.894 7.894L21 21m-3.228-3.228l-3.65-3.65m0 0a3 3 0 10-4.243-4.243m4.242 4.242L9.88 9.88" />
                                                        ) : (
                                                            <>
                                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z" />
                                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                                                            </>
                                                        )}
                                                    </svg>
                                                </button>
                                            )}
                                            <button
                                                onClick={() => startEdit(field)}
                                                className="p-1 text-muted hover:text-foreground rounded-md hover:bg-border-light transition-all"
                                                title="Edit"
                                            >
                                                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L10.582 16.07a4.5 4.5 0 01-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 011.13-1.897l8.932-8.931zm0 0L19.5 7.125" />
                                                </svg>
                                            </button>
                                        </div>
                                    </>
                                )}
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}

function WebhookCard() {
    const webhooks = [
        { label: 'Speed-to-Lead (Resi)', url: 'https://amistry.app.n8n.cloud/webhook/ghl-new-lead' },
        { label: 'Speed-to-Lead (CRE)', url: 'https://amistry.app.n8n.cloud/webhook/ghl-new-lead-cre' },
        { label: 'Vapi Call-End', url: 'https://amistry.app.n8n.cloud/webhook/vapi-call-ended' },
        { label: 'Inbound SMS', url: 'https://amistry.app.n8n.cloud/webhook/ghl-inbound-sms' },
        { label: 'Twilio Inbound Voice', url: 'https://amistry.app.n8n.cloud/webhook/twilio-inbound-voice' },
        { label: 'Twilio Vapi Fallback', url: 'https://amistry.app.n8n.cloud/webhook/twilio-vapi-fallback' },
        { label: 'Book Appointment Tool', url: 'https://amistry.app.n8n.cloud/webhook/tool-book-appointment' },
        { label: 'Email Parser', url: 'Gmail trigger — internal' },
    ];

    const copyToClipboard = (text: string) => navigator.clipboard.writeText(text);

    return (
        <div className="card p-5">
            <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                    <LinkIcon size={16} className="text-muted-dark" />
                    <h3 className="text-[14px] font-semibold text-foreground">Webhook URLs</h3>
                </div>
                <button
                    onClick={() => {
                        const all = webhooks.filter(w => w.url.startsWith('http')).map(w => `${w.label}: ${w.url}`).join('\n');
                        navigator.clipboard.writeText(all);
                    }}
                    className="text-[10px] font-medium text-indigo hover:text-indigo/80 transition-colors"
                >
                    Copy all
                </button>
            </div>
            <div className="space-y-2">
                {webhooks.map((wh) => (
                    <div key={wh.label} className="flex items-center justify-between py-2 px-3 rounded-lg hover:bg-background/60 transition-colors group">
                        <div className="min-w-[160px]">
                            <div className="text-[11px] font-medium text-muted-dark">{wh.label}</div>
                        </div>
                        <div className="flex items-center gap-2 flex-1 justify-end">
                            <span className="text-[10px] mono text-foreground truncate max-w-md">{wh.url}</span>
                            {wh.url.startsWith('http') && (
                                <button
                                    onClick={() => copyToClipboard(wh.url)}
                                    className="p-1 text-muted hover:text-foreground opacity-0 group-hover:opacity-100 transition-all rounded-md hover:bg-border-light"
                                    title="Copy"
                                >
                                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15.666 3.888A2.25 2.25 0 0013.5 2.25h-3c-1.03 0-1.9.693-2.166 1.638m7.332 0c.055.194.084.4.084.612v0a.75.75 0 01-.75.75H9.75a.75.75 0 01-.75-.75v0c0-.212.03-.418.084-.612m7.332 0c.646.049 1.288.11 1.927.184 1.1.128 1.907 1.077 1.907 2.185V19.5a2.25 2.25 0 01-2.25 2.25H6.75A2.25 2.25 0 014.5 19.5V6.257c0-1.108.806-2.057 1.907-2.185a48.208 48.208 0 011.927-.184" />
                                    </svg>
                                </button>
                            )}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

function ToggleSwitch({ active, onToggle }: { active: boolean; onToggle: () => void }) {
    return (
        <button onClick={onToggle} className={`relative w-10 h-5.5 rounded-full transition-colors ${active ? 'bg-green' : 'bg-border'}`}>
            <span className={`absolute top-[2px] w-[18px] h-[18px] rounded-full bg-white transition-transform shadow-sm ${active ? 'left-[20px]' : 'left-[2px]'}`} />
        </button>
    );
}

function WorkflowControls() {
    const [resiActive, setResiActive] = useState(true);
    const [creActive, setCreActive] = useState(true);
    const [voiceActive, setVoiceActive] = useState(true);
    const [smsActive, setSmsActive] = useState(true);
    const [templateActive, setTemplateActive] = useState(false);
    const [aiActive, setAiActive] = useState(false);
    const [frequency, setFrequency] = useState('90');

    const workflows = [
        { label: 'Speed-to-Lead — Residential', desc: 'Auto SMS + Vapi call for new resi leads', active: resiActive, toggle: () => setResiActive(!resiActive), color: 'text-green' },
        { label: 'Speed-to-Lead — Commercial (CRE)', desc: 'Auto SMS + Vapi call for new CRE leads', active: creActive, toggle: () => setCreActive(!creActive), color: 'text-blue' },
        { label: 'Inbound Voice Receptionist', desc: 'Twilio → Vapi AI voice handling', active: voiceActive, toggle: () => setVoiceActive(!voiceActive), color: 'text-purple' },
        { label: 'Inbound SMS Receptionist', desc: 'AI-powered SMS conversation handling', active: smsActive, toggle: () => setSmsActive(!smsActive), color: 'text-teal' },
        { label: 'DB Reactivation — Template', desc: 'Send fixed template to cold leads', active: templateActive, toggle: () => setTemplateActive(!templateActive), color: 'text-amber' },
        { label: 'DB Reactivation — AI Messages', desc: 'Claude generates personalized outreach', active: aiActive, toggle: () => setAiActive(!aiActive), color: 'text-pink' },
    ];

    return (
        <div className="card p-5">
            <div className="flex items-center gap-2 mb-4">
                <BoltIcon size={16} className="text-amber" />
                <h3 className="text-[14px] font-semibold text-foreground">Workflow Controls</h3>
            </div>
            <div className="space-y-1">
                {workflows.map((wf) => (
                    <div key={wf.label} className="flex items-center justify-between py-3 px-3 rounded-lg hover:bg-background/60 transition-colors">
                        <div>
                            <div className="text-[12px] font-medium text-foreground">{wf.label}</div>
                            <div className="text-[10px] text-muted">{wf.desc}</div>
                        </div>
                        <div className="flex items-center gap-3">
                            <span className={`text-[10px] font-semibold ${wf.active ? wf.color : 'text-muted'}`}>
                                {wf.active ? 'Active' : 'Paused'}
                            </span>
                            <ToggleSwitch active={wf.active} onToggle={wf.toggle} />
                        </div>
                    </div>
                ))}
            </div>
            <div className="mt-4 pt-4 border-t border-border-light flex items-center justify-between px-3">
                <span className="text-[11px] font-medium text-muted-dark">Reactivation Frequency</span>
                <select
                    value={frequency}
                    onChange={(e) => setFrequency(e.target.value)}
                    className="px-3 py-1.5 text-[11px] border border-border rounded-lg bg-card focus:outline-none focus:border-indigo cursor-pointer"
                >
                    <option value="30">Every 30 days</option>
                    <option value="60">Every 60 days</option>
                    <option value="90">Every 90 days</option>
                    <option value="120">Every 120 days</option>
                </select>
            </div>
        </div>
    );
}

export default function SettingsPage() {
    const [values, setValues] = useState<Record<string, string>>({});
    const [slackTestSent, setSlackTestSent] = useState(false);

    const handleChange = (key: string, val: string) => {
        setValues(prev => ({ ...prev, [key]: val }));
    };

    const groups: SettingsGroup[] = [
        {
            title: 'GoHighLevel',
            icon: <BuildingIcon size={16} className="text-muted-dark" />,
            fields: [
                { label: 'GHL API Key', value: 'pit-aebf319b-0c06-4850-a2be-f3d47e20110e', masked: true, key: 'ghl_api_key' },
                { label: 'GHL Location ID', value: 'rgZVa1qksyZiRK22leQz', masked: true, key: 'ghl_location_id' },
            ],
        },
        {
            title: 'AI / LLM',
            icon: <CpuIcon size={16} className="text-muted-dark" />,
            fields: [
                { label: 'LLM API Key (Claude / OpenAI)', value: 'Not set', masked: true, key: 'llm_api_key' },
                { label: 'Model', value: 'claude-sonnet-4-20250514', masked: false, key: 'llm_model' },
            ],
        },
        {
            title: 'Vapi Voice AI',
            icon: <PhoneIcon size={16} className="text-muted-dark" />,
            fields: [
                { label: 'Vapi API Key', value: '90ce672b-a562-4ab8-b942-9a57d35fbc18', masked: true, key: 'vapi_api_key' },
                { label: 'Buyer Assistant — Resi', value: '9a2cc931-e202-4af2-b052-bc4063890082', masked: false, key: 'vapi_buyer_resi' },
                { label: 'Seller Assistant — Resi', value: '2f945664-f3f5-4353-88e7-f5e12d9b86ca', masked: false, key: 'vapi_seller_resi' },
                { label: 'Buyer Assistant — CRE', value: '5763bd54-2b1a-4a2b-b73f-ac56fdba01ac', masked: false, key: 'vapi_buyer_cre' },
                { label: 'Seller Assistant — CRE', value: '035cd25a-c476-4991-a350-be00fded6472', masked: false, key: 'vapi_seller_cre' },
                { label: 'Phone Number ID', value: 'Not set', masked: false, key: 'vapi_phone_id' },
            ],
        },
        {
            title: 'Authentication',
            icon: <ShieldIcon size={16} className="text-muted-dark" />,
            fields: [
                { label: 'Dashboard Password', value: 'mpr2024', masked: true, key: 'dashboard_password' },
                { label: 'Admin Password', value: 'admin2024', masked: true, key: 'admin_password' },
                { label: 'Webhook Auth Token (GHL↔n8n)', value: 'mpr_wh_example_token_q4', masked: true, key: 'webhook_auth' },
                { label: 'Twilio Fallback Token', value: 'mpr_tw_example_token_m3', masked: true, key: 'twilio_fallback' },
                { label: 'Vapi Tool Token', value: 'fc62e10c-example-token-a', masked: true, key: 'vapi_tool_token' },
                { label: 'Settings Encryption Key', value: 'mpr-settings-key-2024', masked: true, key: 'encryption_key' },
            ],
        },
    ];

    const agentConfig: SettingsGroup = {
        title: 'Agent Configuration',
        icon: <GearIcon size={16} className="text-muted-dark" />,
        fields: [
            { label: 'Agent Name', value: 'Mickey', masked: false, key: 'agent_name' },
            { label: 'Agency Name', value: 'MPR Group', masked: false, key: 'agency_name' },
            { label: 'Timezone', value: 'America/Chicago', masked: false, key: 'timezone' },
            { label: 'AI Wait (seconds)', value: '90', masked: false, key: 'ai_wait' },
            { label: 'Follow-up Hours', value: '72', masked: false, key: 'followup_hours' },
            { label: 'Reactivation Days', value: '90', masked: false, key: 'reactivation_days' },
        ],
    };

    return (
        <div className="max-w-[900px] mx-auto px-6 py-6 space-y-5">
            <div className="flex items-center justify-between mb-2">
                <div>
                    <h1 className="text-[20px] font-bold text-foreground">Settings</h1>
                    <p className="text-[12px] text-muted mt-0.5">Manage credentials, workflows, and system configuration</p>
                </div>
                <div className="flex gap-2">
                    <button className="px-3 py-1.5 text-[11px] font-medium text-muted-dark border border-border rounded-lg hover:bg-card transition-colors">
                        Test All Connections
                    </button>
                    <button className="px-3 py-1.5 text-[11px] font-medium text-muted-dark border border-border rounded-lg hover:bg-card transition-colors">
                        Export Config
                    </button>
                </div>
            </div>

            <WorkflowControls />

            {groups.map((g) => (
                <SettingsCard key={g.title} group={g} values={values} onChange={handleChange} />
            ))}

            {/* Slack */}
            <div className="card p-5">
                <div className="flex items-center gap-2 mb-4">
                    <MessageIcon size={16} className="text-muted-dark" />
                    <h3 className="text-[14px] font-semibold text-foreground">Slack Integration</h3>
                </div>
                <div className="flex items-center justify-between py-2.5 px-3 rounded-lg hover:bg-background/60 transition-colors">
                    <span className="text-[12px] text-muted-dark font-medium">Webhook URL</span>
                    <div className="flex items-center gap-2">
                        <span className="text-[11px] mono text-foreground">https://hooks.slack.com/services/T0AGXHA14F8/B0AH•••</span>
                        <span className="w-1.5 h-1.5 rounded-full bg-green" />
                        <span className="text-[10px] text-green font-medium">Connected</span>
                    </div>
                </div>
                <div className="mt-3 flex items-center gap-2 px-3">
                    <button
                        onClick={() => setSlackTestSent(true)}
                        className="px-3 py-1.5 text-[11px] font-medium text-muted-dark border border-border rounded-lg hover:bg-background transition-colors"
                    >
                        Send test message
                    </button>
                    {slackTestSent && <span className="text-[10px] text-green font-medium">✓ Sent</span>}
                </div>
            </div>

            {/* n8n */}
            <div className="card p-5">
                <div className="flex items-center gap-2 mb-4">
                    <WrenchIcon size={16} className="text-muted-dark" />
                    <h3 className="text-[14px] font-semibold text-foreground">n8n Instance</h3>
                </div>
                <div className="flex items-center justify-between py-2.5 px-3 rounded-lg">
                    <div>
                        <div className="text-[12px] text-muted-dark font-medium">Base URL</div>
                        <div className="text-[11px] mono text-foreground mt-0.5">https://amistry.app.n8n.cloud</div>
                    </div>
                    <div className="flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-green" />
                        <span className="text-[10px] text-green font-medium">Connected</span>
                    </div>
                </div>
            </div>

            <WebhookCard />
            <SettingsCard group={agentConfig} values={values} onChange={handleChange} />

            {/* Footer */}
            <div className="text-center py-4">
                <p className="text-[10px] text-muted">Onyx Automation Services · Licensed to Mickey Patel</p>
            </div>
        </div>
    );
}
