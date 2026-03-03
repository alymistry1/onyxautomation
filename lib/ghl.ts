const GHL_BASE_URL = 'https://services.leadconnectorhq.com';

async function ghlFetch(path: string, options?: RequestInit) {
    const apiKey = process.env.GHL_API_KEY;
    if (!apiKey) throw new Error('GHL_API_KEY not configured');

    const url = `${GHL_BASE_URL}${path}`;
    const res = await fetch(url, {
        ...options,
        headers: {
            'Authorization': `Bearer ${apiKey}`,
            'Content-Type': 'application/json',
            'Version': '2021-07-28',
            ...options?.headers,
        },
    });

    if (!res.ok) {
        const text = await res.text();
        throw new Error(`GHL API error ${res.status}: ${text}`);
    }

    return res.json();
}

export async function searchContacts(query?: string, limit = 20) {
    const locationId = process.env.GHL_LOCATION_ID;
    let path = `/contacts/?locationId=${locationId}&limit=${limit}`;
    if (query) path += `&query=${encodeURIComponent(query)}`;
    return ghlFetch(path);
}

export async function getContact(contactId: string) {
    return ghlFetch(`/contacts/${contactId}`);
}

export async function getContactNotes(contactId: string) {
    return ghlFetch(`/contacts/${contactId}/notes`);
}

export async function createContactNote(contactId: string, body: string) {
    return ghlFetch(`/contacts/${contactId}/notes`, {
        method: 'POST',
        body: JSON.stringify({ body }),
    });
}

export async function getConversations(contactId: string) {
    const locationId = process.env.GHL_LOCATION_ID;
    return ghlFetch(`/conversations/search?locationId=${locationId}&contactId=${contactId}`);
}

export async function getMessages(conversationId: string) {
    return ghlFetch(`/conversations/${conversationId}/messages`);
}

export async function getAppointments(startTime: string, endTime: string) {
    const locationId = process.env.GHL_LOCATION_ID;
    return ghlFetch(`/calendars/events?locationId=${locationId}&startTime=${startTime}&endTime=${endTime}`);
}

export async function updateContactTags(contactId: string, tags: string[]) {
    return ghlFetch(`/contacts/${contactId}`, {
        method: 'PUT',
        body: JSON.stringify({ tags }),
    });
}
