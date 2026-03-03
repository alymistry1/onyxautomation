export interface Contact {
    id: string;
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    tags: string[];
    dateAdded: string;
    customFields: CustomField[];
    address1?: string;
    city?: string;
    state?: string;
    postalCode?: string;
    source?: string;
    country?: string;
}

export interface CustomField {
    id: string;
    key?: string;
    fieldKey?: string;
    value?: string;
    fieldValue?: string;
}

export interface Note {
    id: string;
    body: string;
    dateAdded: string;
    contactId?: string;
}

export interface Conversation {
    id: string;
    contactId: string;
    locationId?: string;
    lastMessageDate?: string;
    type?: string;
}

export interface Message {
    id?: string;
    type: number | string;
    body: string;
    direction: 'inbound' | 'outbound';
    dateAdded: string;
    messageType?: string;
    source?: string;
    contentType?: string;
    meta?: Record<string, unknown>;
}

export interface Appointment {
    id: string;
    title: string;
    contactId: string;
    startTime: string;
    endTime: string;
    status: string;
    calendarId?: string;
}

export interface KPIData {
    totalLeads: number;
    leadChange: number;
    avgResponseTime: string;
    bookingRate: number;
    bookingRateChange: number;
    totalAppointments: number;
    costPerLead: number;
    costPerLeadChange: number;
    totalSpend: number;
    timeSaved: number;
    timeSavedChange: number;
    totalMinutes: number;
    weeklyLeads: number;
}

export interface CallPrepSummary {
    contactId: string;
    summary: string;
    keyPoints: string[];
    suggestedNextStep: string;
    generatedAt: string;
    tone?: string;
}

export interface FunnelData {
    leads: number;
    contacted: number;
    appointments: number;
    showings: number;
}

export interface SourceData {
    source: string;
    count: number;
}
