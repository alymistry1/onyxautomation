'use client';

import React from 'react';
import { Contact } from '@/lib/types';
import { relativeTime, getLeadSource, getLeadStatus, getLeadType, getLeadCategory, extractCustomField } from '@/lib/utils';
import StatusBadge from './StatusBadge';

interface LeadCardProps {
    contact: Contact;
    isSelected: boolean;
    onClick: () => void;
}

export default function LeadCard({ contact, isSelected, onClick }: LeadCardProps) {
    const type = getLeadType(contact);
    const source = getLeadSource(contact);
    const category = getLeadCategory(contact);
    const status = getLeadStatus(contact);
    const property = extractCustomField(contact, 'property_interest');

    return (
        <button
            onClick={onClick}
            className={`w-full text-left p-3.5 border-b border-border-light transition-all hover:bg-background ${isSelected ? 'border-l-2 border-l-foreground bg-background' : 'border-l-2 border-l-transparent'
                }`}
        >
            <div className="flex items-start justify-between mb-1">
                <span className="text-[13px] font-medium text-foreground">
                    {contact.firstName} {contact.lastName}
                </span>
                <span className="text-[11px] font-medium text-muted-dark capitalize">{type}</span>
            </div>
            <div className="text-[11px] text-muted mb-1.5">
                <span className="capitalize">{source}</span>
                <span className="mx-1">·</span>
                <span className="capitalize">{category}</span>
                <span className="mx-1">·</span>
                <span>{relativeTime(contact.dateAdded)}</span>
            </div>
            <div className="flex items-center justify-between">
                <StatusBadge status={status} />
                {property && (
                    <span className="text-[10px] text-muted truncate ml-2 max-w-[60%] text-right">
                        {property}
                    </span>
                )}
            </div>
        </button>
    );
}
