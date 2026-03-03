import { NextRequest, NextResponse } from 'next/server';
import { getContact } from '@/lib/ghl';

export async function GET(
    _req: NextRequest,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const { id } = await params;
        const data = await getContact(id);
        return NextResponse.json(data);
    } catch (error) {
        console.error('Contact API error:', error);
        return NextResponse.json({ error: 'Failed to fetch contact' }, { status: 500 });
    }
}
