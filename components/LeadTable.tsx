'use client';

import React from 'react';
import { Contact } from '@/lib/types';
import { relativeTime, getLeadSource, getLeadStatus, getLeadType, getLeadCategory } from '@/lib/utils';
import StatusBadge from './StatusBadge';

interface LeadTableProps {
    contacts: Contact[];
    limit?: number;
}

export default function LeadTable({ contacts, limit = 10 }: LeadTableProps) {
    const leads = contacts.slice(0, limit);

    return (
        <div className="card overflow-hidden">
            <div className="px-4 py-3 border-b border-border">
                <h3 className="text-[13px] font-semibold text-foreground">Recent Leads</h3>
            </div>
            <div className="overflow-x-auto">
                <table className="w-full">
                    <thead>
                        <tr className="border-b border-border-light">
                            <th className="text-left text-[11px] font-medium text-muted uppercase tracking-wider px-4 py-2">Name</th>
                            <th className="text-left text-[11px] font-medium text-muted uppercase tracking-wider px-4 py-2">Type</th>
                            <th className="text-left text-[11px] font-medium text-muted uppercase tracking-wider px-4 py-2">Source</th>
                            <th className="text-left text-[11px] font-medium text-muted uppercase tracking-wider px-4 py-2">Category</th>
                            <th className="text-left text-[11px] font-medium text-muted uppercase tracking-wider px-4 py-2">Status</th>
                            <th className="text-left text-[11px] font-medium text-muted uppercase tracking-wider px-4 py-2">Time</th>
                        </tr>
                    </thead>
                    <tbody>
                        {leads.map((contact) => (
                            <tr key={contact.id} className="border-b border-border-light last:border-0 hover:bg-background transition-colors">
                                <td className="px-4 py-2.5">
                                    <span className="text-[13px] font-medium text-foreground">
                                        {contact.firstName} {contact.lastName}
                                    </span>
                                </td>
                                <td className="px-4 py-2.5">
                                    <span className="text-[12px] text-muted-dark capitalize">{getLeadType(contact)}</span>
                                </td>
                                <td className="px-4 py-2.5">
                                    <span className="text-[12px] text-muted-dark capitalize">{getLeadSource(contact)}</span>
                                </td>
                                <td className="px-4 py-2.5">
                                    <span className="text-[12px] text-muted-dark capitalize">{getLeadCategory(contact)}</span>
                                </td>
                                <td className="px-4 py-2.5">
                                    <StatusBadge status={getLeadStatus(contact)} />
                                </td>
                                <td className="px-4 py-2.5">
                                    <span className="text-[12px] text-muted mono">{relativeTime(contact.dateAdded)}</span>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
