import { NextRequest, NextResponse } from 'next/server';
import { getContactNotes, createContactNote } from '@/lib/ghl';

export async function GET(
    _req: NextRequest,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const { id } = await params;
        const data = await getContactNotes(id);
        return NextResponse.json(data);
    } catch (error) {
        console.error('Notes API error:', error);
        return NextResponse.json({ error: 'Failed to fetch notes' }, { status: 500 });
    }
}

export async function POST(
    req: NextRequest,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const { id } = await params;
        const { body } = await req.json();
        const data = await createContactNote(id, body);
        return NextResponse.json(data);
    } catch (error) {
        console.error('Create note error:', error);
        return NextResponse.json({ error: 'Failed to create note' }, { status: 500 });
    }
}
