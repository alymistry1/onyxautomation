import { NextResponse } from 'next/server';
import { getAppointments } from '@/lib/ghl';

export async function GET() {
    try {
        const now = new Date();
        const startTime = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000).toISOString();
        const endTime = new Date(now.getTime() + 30 * 24 * 60 * 60 * 1000).toISOString();

        const data = await getAppointments(startTime, endTime);
        return NextResponse.json(data);
    } catch (error) {
        console.error('Appointments API error:', error);
        return NextResponse.json({ error: 'Failed to fetch appointments' }, { status: 500 });
    }
}
