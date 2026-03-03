import { NextRequest, NextResponse } from 'next/server';
import { getConversations, getMessages } from '@/lib/ghl';

export async function GET(
    _req: NextRequest,
    { params }: { params: Promise<{ contactId: string }> }
) {
    try {
        const { contactId } = await params;

        // Get conversations for this contact
        const convData = await getConversations(contactId);
        const conversations = convData?.conversations || [];

        // Get messages for each conversation
        const allMessages = [];
        for (const conv of conversations) {
            const msgData = await getMessages(conv.id);
            const messages = msgData?.messages || [];
            allMessages.push(...messages);
        }

        // Sort by date
        allMessages.sort((a, b) => new Date(a.dateAdded).getTime() - new Date(b.dateAdded).getTime());

        return NextResponse.json({ messages: allMessages, conversations });
    } catch (error) {
        console.error('Conversations API error:', error);
        return NextResponse.json({ error: 'Failed to fetch conversations' }, { status: 500 });
    }
}
