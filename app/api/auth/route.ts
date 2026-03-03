import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
    const { password } = await req.json();
    const dashboardPassword = process.env.DASHBOARD_PASSWORD || 'mpr2024';

    if (password === dashboardPassword) {
        return NextResponse.json({ success: true });
    }

    return NextResponse.json({ error: 'Invalid password' }, { status: 401 });
}
