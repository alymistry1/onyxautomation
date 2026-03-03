'use client';

import React, { useState } from 'react';
import { Contact, Note } from '@/lib/types';
import { formatDate, formatPhone, getLeadType, getLeadSource, getLeadCategory, extractCustomField, relativeTime } from '@/lib/utils';
import { CallPrepSummary, Message } from '@/lib/types';
import StatusBadge from './StatusBadge';
import CallPrep from './CallPrep';
import ConversationTimeline from './ConversationTimeline';
import { getLeadStatus } from '@/lib/utils';
import { useDemo } from '@/lib/DemoContext';
import { PhoneIcon, MessageIcon, MailIcon, NotepadIcon } from './Icons';

interface LeadDetailProps {
    contact: Contact;
    messages: Message[];
    notes: Note[];
    summary: CallPrepSummary | null;
    onRegenerate?: () => void;
    summaryLoading?: boolean;
    onAddNote?: (body: string) => void;
}

export default function LeadDetail({
    contact,
    messages,
    notes,
    summary,
    onRegenerate,
    summaryLoading,
    onAddNote,
}: LeadDetailProps) {
    const { isDemo } = useDemo();
    const [newNote, setNewNote] = useState('');
    const [contactDetailsOpen, setContactDetailsOpen] = useState(false);
    const [smsOpen, setSmsOpen] = useState(false);
    const [smsText, setSmsText] = useState('');
    const [smsSending, setSmsSending] = useState(false);
    const [smsSent, setSmsSent] = useState(false);
    const [smsError, setSmsError] = useState('');

    const type = getLeadType(contact);
    const source = getLeadSource(contact);
    const category = getLeadCategory(contact);
    const status = getLeadStatus(contact);
    const property = extractCustomField(contact, 'property_interest');
    const fullAddress = [contact.address1, contact.city, contact.state, contact.postalCode].filter(Boolean).join(', ');

    const handleSubmitNote = () => {
        if (!newNote.trim()) return;
        onAddNote?.(newNote.trim());
        setNewNote('');
    };

    const handleSendSMS = async () => {
        if (!smsText.trim()) return;
        setSmsSending(true);
        setSmsError('');
        setSmsSent(false);

        if (isDemo) {
            // In demo mode, simulate sending
            await new Promise(r => setTimeout(r, 800));
            setSmsSent(true);
            setSmsText('');
            setSmsSending(false);
            setTimeout(() => setSmsSent(false), 3000);
            return;
        }

        try {
            const res = await fetch('/api/sms', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    contactId: contact.id,
                    message: smsText.trim(),
                }),
            });

            if (res.ok) {
                setSmsSent(true);
                setSmsText('');
                setTimeout(() => setSmsSent(false), 3000);
            } else {
                const data = await res.json();
                setSmsError(data.error || 'Failed to send');
            }
        } catch {
            setSmsError('Connection error');
        } finally {
            setSmsSending(false);
        }
    };

    const charCount = smsText.length;

    return (
        <div className="h-full overflow-y-auto" style={{ maxHeight: 'calc(100vh - 8rem)' }}>
            {/* Header */}
            <div className="p-5 border-b border-border">
                <div className="flex items-start justify-between mb-2">
                    <div>
                        <h2 className="text-lg font-semibold text-foreground">
                            {contact.firstName} {contact.lastName}
                        </h2>
                        <div className="text-[12px] text-muted mt-0.5">
                            <span className="capitalize">{type}</span>
                            <span className="mx-1.5">·</span>
                            <span className="capitalize">{category}</span>
                            <span className="mx-1.5">·</span>
                            <span className="capitalize">{source}</span>
                            <span className="mx-3">
                                <StatusBadge status={status} />
                            </span>
                        </div>
                    </div>
                    {/* Action buttons */}
                    <div className="flex items-center gap-2">
                        {contact.phone && (
                            <a
                                href={`tel:${contact.phone}`}
                                className="px-3 py-1.5 text-[11px] font-medium border border-border rounded-lg hover:bg-background transition-colors text-foreground no-underline"
                            >
                                <PhoneIcon size={12} className="text-foreground" /> Call
                            </a>
                        )}
                        {contact.phone && (
                            <button
                                onClick={() => setSmsOpen(!smsOpen)}
                                className={`px-3 py-1.5 text-[11px] font-medium border rounded-lg transition-all ${smsOpen
                                    ? 'border-blue bg-blue-bg text-blue'
                                    : 'border-border hover:bg-background text-foreground'
                                    }`}
                            >
                                <MessageIcon size={12} className={smsOpen ? 'text-blue' : 'text-foreground'} /> Text
                            </button>
                        )}
                        {contact.email && (
                            <a
                                href={`mailto:${contact.email}`}
                                className="px-3 py-1.5 text-[11px] font-medium border border-border rounded-lg hover:bg-background transition-colors text-foreground no-underline"
                            >
                                <MailIcon size={12} className="text-foreground" /> Email
                            </a>
                        )}
                    </div>
                </div>
                <div className="text-[12px] text-muted-dark space-y-0.5">
                    {contact.phone && <div>{formatPhone(contact.phone)} · {contact.email}</div>}
                    {fullAddress && <div>{fullAddress}</div>}
                    {property && !fullAddress && <div>{property}</div>}
                    <div className="text-muted">Added {formatDate(contact.dateAdded)} · {relativeTime(contact.dateAdded)}</div>
                </div>
            </div>

            {/* SMS Compose Panel */}
            {smsOpen && contact.phone && (
                <div className="mx-5 mt-4 card p-4" style={{ background: '#F8FAFC' }}>
                    <div className="flex items-center justify-between mb-2">
                        <h3 className="text-[13px] font-semibold text-foreground flex items-center gap-1.5"><MessageIcon size={14} className="text-blue" /> Send SMS to {contact.firstName}</h3>
                        <span className="text-[10px] mono text-muted">{formatPhone(contact.phone)}</span>
                    </div>
                    <div className="relative">
                        <textarea
                            value={smsText}
                            onChange={(e) => setSmsText(e.target.value)}
                            placeholder="Type your message..."
                            className="w-full px-3 py-2.5 text-[12px] border border-border rounded-lg bg-card focus:outline-none focus:border-blue focus:ring-1 focus:ring-blue/20 transition-all resize-none"
                            rows={3}
                            maxLength={1600}
                        />
                        <span className={`absolute bottom-2 right-2 text-[9px] ${charCount > 160 ? 'text-amber' : 'text-muted'}`}>
                            {charCount}/160 {charCount > 160 ? `(${Math.ceil(charCount / 160)} segments)` : ''}
                        </span>
                    </div>
                    <div className="flex items-center justify-between mt-2">
                        <div className="flex items-center gap-2">
                            {smsError && <span className="text-[10px] text-red">{smsError}</span>}
                            {smsSent && <span className="text-[10px] text-green font-medium">✓ Message sent via Twilio</span>}
                        </div>
                        <div className="flex items-center gap-2">
                            <button
                                onClick={() => { setSmsOpen(false); setSmsText(''); }}
                                className="px-3 py-1.5 text-[11px] text-muted hover:text-foreground transition-colors"
                            >
                                Cancel
                            </button>
                            <button
                                onClick={handleSendSMS}
                                disabled={!smsText.trim() || smsSending}
                                className="px-4 py-1.5 text-[11px] font-semibold btn-primary rounded-lg disabled:opacity-40 disabled:cursor-not-allowed"
                            >
                                {smsSending ? 'Sending...' : 'Send SMS'}
                            </button>
                        </div>
                    </div>
                    <div className="text-[9px] text-muted mt-1.5">
                        Sent via GoHighLevel → Twilio · Your main business number
                    </div>
                </div>
            )}

            {/* Content */}
            <div className="p-5 space-y-5">
                {/* Call Prep - THE KEY FEATURE */}
                <CallPrep
                    summary={summary}
                    onRegenerate={onRegenerate}
                    loading={summaryLoading}
                />

                {/* Mickey's Notes */}
                <div className="card p-4">
                    <h3 className="text-[13px] font-semibold text-foreground mb-3 flex items-center gap-1.5"><NotepadIcon size={14} className="text-muted-dark" /> Notes</h3>
                    <div className="flex gap-2 mb-3">
                        <textarea
                            value={newNote}
                            onChange={(e) => setNewNote(e.target.value)}
                            placeholder="Add a note..."
                            className="flex-1 px-3 py-2 text-[12px] border border-border rounded-lg bg-background focus:outline-none focus:border-blue focus:ring-1 focus:ring-blue/20 transition-all resize-none"
                            rows={2}
                        />
                        <button
                            onClick={handleSubmitNote}
                            disabled={!newNote.trim()}
                            className="px-3 py-2 text-[11px] font-medium bg-foreground text-card rounded-lg hover:bg-accent-light transition-colors disabled:opacity-30 self-end"
                        >
                            Save
                        </button>
                    </div>
                    {notes.length > 0 && (
                        <div className="space-y-2 border-t border-border-light pt-3">
                            {notes.map((note) => (
                                <div key={note.id} className="text-[12px] text-foreground bg-background rounded-lg px-3 py-2">
                                    <p>{note.body}</p>
                                    <span className="text-[10px] text-muted mt-1 block">{relativeTime(note.dateAdded)}</span>
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                {/* Conversation Timeline */}
                <ConversationTimeline messages={messages} contactName={contact.firstName} />

                {/* Contact Details (Collapsible) */}
                <div className="card overflow-hidden">
                    <button
                        onClick={() => setContactDetailsOpen(!contactDetailsOpen)}
                        className="w-full px-4 py-3 flex items-center justify-between text-[13px] font-semibold text-foreground hover:bg-background transition-colors"
                    >
                        Contact Details
                        <span className={`text-muted transition-transform ${contactDetailsOpen ? 'rotate-180' : ''}`}>
                            ▼
                        </span>
                    </button>
                    {contactDetailsOpen && (
                        <div className="px-4 pb-4 border-t border-border-light pt-3">
                            <div className="grid grid-cols-2 gap-3">
                                {[
                                    ['Lead Type', type],
                                    ['Source', source],
                                    ['Category', category],
                                    ['Property Interest', property || '—'],
                                    ['Consent Date', extractCustomField(contact, 'consent_date') ? formatDate(extractCustomField(contact, 'consent_date')) : '—'],
                                    ['Consent Method', extractCustomField(contact, 'consent_method') || '—'],
                                    ['DNC Status', extractCustomField(contact, 'dnc_status') || 'No'],
                                    ['Date Added', formatDate(contact.dateAdded)],
                                ].map(([label, value]) => (
                                    <div key={label}>
                                        <div className="text-[10px] uppercase tracking-wider text-muted font-medium">{label}</div>
                                        <div className="text-[12px] text-foreground capitalize">{value}</div>
                                    </div>
                                ))}
                            </div>
                            {contact.tags && contact.tags.length > 0 && (
                                <div className="mt-3 pt-3 border-t border-border-light">
                                    <div className="text-[10px] uppercase tracking-wider text-muted font-medium mb-1.5">Tags</div>
                                    <div className="flex flex-wrap gap-1">
                                        {contact.tags.map((tag) => (
                                            <span key={tag} className="px-2 py-0.5 bg-background text-[10px] text-muted-dark rounded-md border border-border-light">
                                                {tag}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
