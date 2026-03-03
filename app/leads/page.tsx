'use client';

import React, { useState, useMemo } from 'react';
import { useDemo } from '@/lib/DemoContext';
import { demoContacts, demoConversations, demoCallPrepSummaries, demoNotes } from '@/lib/demoData';
import { getLeadType, getLeadSource, getLeadCategory, getLeadStatus } from '@/lib/utils';
import LeadCard from '@/components/LeadCard';
import LeadDetail from '@/components/LeadDetail';

const sourceOptions = ['All', 'Facebook', 'Zillow', 'LoopNet', 'Realtor', 'Homes', 'HAR'];
const typeOptions = ['All', 'Buyer', 'Seller'];
const categoryOptions = ['All', 'Commercial', 'Residential'];
const statusOptions = ['All', 'New', 'Contacted', 'Appointment', 'Won', 'Lost'];

export default function LeadsPage() {
    const { isDemo } = useDemo();
    const [selectedId, setSelectedId] = useState<string | null>(null);
    const [searchQuery, setSearchQuery] = useState('');
    const [filterType, setFilterType] = useState('All');
    const [filterSource, setFilterSource] = useState('All');
    const [filterCategory, setFilterCategory] = useState('All');
    const [filterStatus, setFilterStatus] = useState('All');

    const contacts = isDemo ? demoContacts : [];

    const filtered = useMemo(() => {
        return contacts.filter((c) => {
            const q = searchQuery.toLowerCase();
            if (q && !`${c.firstName} ${c.lastName} ${c.email} ${c.phone}`.toLowerCase().includes(q)) return false;
            if (filterType !== 'All' && getLeadType(c) !== filterType.toLowerCase()) return false;
            if (filterSource !== 'All' && getLeadSource(c) !== filterSource.toLowerCase()) return false;
            if (filterCategory !== 'All' && getLeadCategory(c) !== filterCategory.toLowerCase()) return false;
            if (filterStatus !== 'All' && getLeadStatus(c) !== filterStatus.toLowerCase()) return false;
            return true;
        });
    }, [contacts, searchQuery, filterType, filterSource, filterCategory, filterStatus]);

    const selectedContact = filtered.find(c => c.id === selectedId) || null;
    const selectedMessages = selectedContact ? (demoConversations[selectedContact.id] || []) : [];
    const selectedSummary = selectedContact ? (demoCallPrepSummaries[selectedContact.id] || null) : null;
    const selectedNotes = selectedContact ? (demoNotes[selectedContact.id] || []) : [];

    return (
        <div className="flex h-[calc(100vh-3.5rem)]">
            {/* Left Panel: Search + Lead List */}
            <div className="w-[40%] border-r border-border flex flex-col bg-card">
                {/* Search & Filter Bar */}
                <div className="p-3 border-b border-border space-y-2">
                    <div className="relative">
                        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted text-[13px]">🔍</span>
                        <input
                            type="text"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            placeholder="Search leads..."
                            className="w-full pl-8 pr-3 py-2 text-[12px] border border-border rounded-md bg-background focus:outline-none focus:border-foreground transition-colors"
                        />
                    </div>
                    <div className="flex gap-1.5 flex-wrap">
                        <FilterSelect label="Type" value={filterType} options={typeOptions} onChange={setFilterType} />
                        <FilterSelect label="Source" value={filterSource} options={sourceOptions} onChange={setFilterSource} />
                        <FilterSelect label="Category" value={filterCategory} options={categoryOptions} onChange={setFilterCategory} />
                        <FilterSelect label="Status" value={filterStatus} options={statusOptions} onChange={setFilterStatus} />
                    </div>
                </div>

                {/* List */}
                <div className="flex-1 overflow-y-auto">
                    {filtered.length === 0 ? (
                        <div className="p-6 text-center text-[12px] text-muted">
                            {isDemo ? 'No leads match your filters' : 'Switch to Demo Mode to see example data'}
                        </div>
                    ) : (
                        filtered.map((contact) => (
                            <LeadCard
                                key={contact.id}
                                contact={contact}
                                isSelected={selectedId === contact.id}
                                onClick={() => setSelectedId(contact.id)}
                            />
                        ))
                    )}
                </div>

                {/* Count footer */}
                <div className="px-3 py-2 border-t border-border-light text-[11px] text-muted">
                    {filtered.length} lead{filtered.length !== 1 ? 's' : ''}
                </div>
            </div>

            {/* Right Panel: Lead Detail */}
            <div className="w-[60%] bg-card">
                {selectedContact ? (
                    <LeadDetail
                        contact={selectedContact}
                        messages={selectedMessages}
                        notes={selectedNotes}
                        summary={selectedSummary}
                        onRegenerate={() => { }}
                        summaryLoading={false}
                        onAddNote={(body) => {
                            console.log('Adding note:', body);
                        }}
                    />
                ) : (
                    <div className="h-full flex items-center justify-center">
                        <div className="text-center">
                            <div className="text-2xl mb-2">📋</div>
                            <p className="text-[13px] text-muted">Select a lead to view details</p>
                            <p className="text-[11px] text-muted mt-1">Click on any lead card to see their Call Prep and conversation history</p>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}

function FilterSelect({ label, value, options, onChange }: {
    label: string;
    value: string;
    options: string[];
    onChange: (val: string) => void;
}) {
    return (
        <select
            value={value}
            onChange={(e) => onChange(e.target.value)}
            className="px-2 py-1 text-[11px] border border-border rounded-md bg-background text-muted-dark focus:outline-none focus:border-foreground cursor-pointer"
            title={label}
        >
            {options.map((opt) => (
                <option key={opt} value={opt}>
                    {opt === 'All' ? `${label}: All` : opt}
                </option>
            ))}
        </select>
    );
}
