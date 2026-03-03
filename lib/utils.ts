export function relativeTime(date: string | Date): string {
    const now = new Date();
    const d = new Date(date);
    const diffMs = now.getTime() - d.getTime();
    const diffSec = Math.floor(diffMs / 1000);
    const diffMin = Math.floor(diffSec / 60);
    const diffHr = Math.floor(diffMin / 60);
    const diffDay = Math.floor(diffHr / 24);

    if (diffSec < 60) return 'just now';
    if (diffMin < 60) return `${diffMin}m ago`;
    if (diffHr < 24) return `${diffHr}h ago`;
    if (diffDay < 7) return `${diffDay}d ago`;
    return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

export function formatPhone(phone: string): string {
    if (!phone) return '';
    const cleaned = phone.replace(/\D/g, '');
    if (cleaned.length === 10) {
        return `(${cleaned.slice(0, 3)}) ${cleaned.slice(3, 6)}-${cleaned.slice(6)}`;
    }
    if (cleaned.length === 11 && cleaned[0] === '1') {
        return `+1 (${cleaned.slice(1, 4)}) ${cleaned.slice(4, 7)}-${cleaned.slice(7)}`;
    }
    return phone;
}

export function formatDate(date: string | Date): string {
    return new Date(date).toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
    });
}

export function formatTime(date: string | Date): string {
    return new Date(date).toLocaleTimeString('en-US', {
        hour: 'numeric',
        minute: '2-digit',
        hour12: true,
    });
}

export function formatDateTime(date: string | Date): string {
    return `${formatDate(date)} ${formatTime(date)}`;
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function extractCustomField(contact: any, fieldKey: string): string {
    if (!contact?.customFields) return '';
    const field = contact.customFields.find(
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        (f: any) => f.id === fieldKey || f.key === fieldKey || f.fieldKey === fieldKey
    );
    return field?.value || field?.fieldValue || '';
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function getLeadSource(contact: any): string {
    const sourceField = extractCustomField(contact, 'lead_source');
    if (sourceField) return sourceField;

    const tags: string[] = contact?.tags || [];
    const sourceMap: Record<string, string> = {
        facebook_lead: 'facebook',
        zillow_lead: 'zillow',
        loopnet_lead: 'loopnet',
        realtor_lead: 'realtor',
        homes_lead: 'homes',
        har_lead: 'har',
    };
    for (const tag of tags) {
        if (sourceMap[tag]) return sourceMap[tag];
    }
    return 'direct';
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function getLeadStatus(contact: any): string {
    const tags: string[] = contact?.tags || [];
    if (tags.includes('won')) return 'won';
    if (tags.includes('lost')) return 'lost';
    if (tags.includes('appointment_set')) return 'appointment';
    if (tags.includes('contacted')) return 'contacted';
    return 'new';
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function getLeadType(contact: any): string {
    const typeField = extractCustomField(contact, 'lead_type');
    if (typeField) return typeField;
    const tags: string[] = contact?.tags || [];
    if (tags.includes('seller')) return 'seller';
    if (tags.includes('buyer')) return 'buyer';
    return 'buyer';
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function getLeadCategory(contact: any): string {
    const tags: string[] = contact?.tags || [];
    if (tags.includes('commercial')) return 'commercial';
    if (tags.includes('residential')) return 'residential';
    return 'residential';
}

export function cn(...classes: (string | boolean | undefined | null)[]): string {
    return classes.filter(Boolean).join(' ');
}
