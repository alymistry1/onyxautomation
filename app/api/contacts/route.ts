import { NextRequest, NextResponse } from 'next/server';
import { searchContacts } from '@/lib/ghl';

export async function GET(req: NextRequest) {
    try {
        const { searchParams } = new URL(req.url);
        const query = searchParams.get('query') || undefined;
        const limit = parseInt(searchParams.get('limit') || '20');

        const data = await searchContacts(query, limit);
        return NextResponse.json(data);
    } catch (error) {
        console.error('Contacts API error:', error);
        return NextResponse.json({ error: 'Failed to fetch contacts' }, { status: 500 });
    }
}
