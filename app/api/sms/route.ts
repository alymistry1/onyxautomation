import { NextRequest, NextResponse } from 'next/server';

const GHL_BASE_URL = 'https://services.leadconnectorhq.com';

export async function POST(req: NextRequest) {
    try {
        const { contactId, message } = await req.json();

        if (!contactId || !message) {
            return NextResponse.json({ error: 'contactId and message are required' }, { status: 400 });
        }

        const apiKey = process.env.GHL_API_KEY;
        if (!apiKey) {
            return NextResponse.json({ error: 'GHL_API_KEY not configured' }, { status: 500 });
        }

        // GHL Conversations API - create a new message
        // First, find or create a conversation for this contact
        const locationId = process.env.GHL_LOCATION_ID;

        // Search for existing conversation
        const searchRes = await fetch(
            `${GHL_BASE_URL}/conversations/search?locationId=${locationId}&contactId=${contactId}`,
            {
                headers: {
                    'Authorization': `Bearer ${apiKey}`,
                    'Content-Type': 'application/json',
                    'Version': '2021-07-28',
                },
            }
        );

        if (!searchRes.ok) {
            const text = await searchRes.text();
            return NextResponse.json({ error: `Failed to search conversations: ${text}` }, { status: 500 });
        }

        const searchData = await searchRes.json();
        let conversationId = searchData.conversations?.[0]?.id;

        // If no conversation exists, create one
        if (!conversationId) {
            const createRes = await fetch(`${GHL_BASE_URL}/conversations/`, {
                method: 'POST',
                headers: {
                    'Authorization': `Bearer ${apiKey}`,
                    'Content-Type': 'application/json',
                    'Version': '2021-07-28',
                },
                body: JSON.stringify({
                    locationId,
                    contactId,
                }),
            });

            if (!createRes.ok) {
                const text = await createRes.text();
                return NextResponse.json({ error: `Failed to create conversation: ${text}` }, { status: 500 });
            }

            const createData = await createRes.json();
            conversationId = createData.conversation?.id || createData.id;
        }

        // Send the message via GHL (routed through Twilio)
        const msgRes = await fetch(`${GHL_BASE_URL}/conversations/messages`, {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${apiKey}`,
                'Content-Type': 'application/json',
                'Version': '2021-07-28',
            },
            body: JSON.stringify({
                type: 'SMS',
                contactId,
                message,
                conversationId,
                conversationProviderId: 'twilio',
            }),
        });

        if (!msgRes.ok) {
            const text = await msgRes.text();
            return NextResponse.json({ error: `Failed to send message: ${text}` }, { status: 500 });
        }

        const msgData = await msgRes.json();
        return NextResponse.json({ success: true, messageId: msgData.messageId || msgData.id });
    } catch (error) {
        return NextResponse.json({ error: `Server error: ${error}` }, { status: 500 });
    }
}
