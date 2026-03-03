import { NextResponse } from 'next/server';

export async function GET() {
    // Settings page reads - return safe masked values
    const settings = {
        ghlApiKey: maskKey(process.env.GHL_API_KEY),
        ghlLocationId: maskKey(process.env.GHL_LOCATION_ID),
        anthropicApiKey: maskKey(process.env.ANTHROPIC_API_KEY),
        vapiApiKey: maskKey(process.env.VAPI_API_KEY),
        dashboardPassword: '••••••••',
        adminPassword: '••••••••',
        n8nBaseUrl: process.env.N8N_BASE_URL || '',
        vapiAssistants: {
            resiBuyer: '9a2cc931-e202-4af2-b052-bc4063890082',
            resiSeller: '2f945664-f3f5-4353-88e7-f5e12d9b86ca',
            creBuyer: '5763bd54-2b1a-4a2b-b73f-ac56fdba01ac',
            creSeller: '035cd25a-c476-4991-a350-be00fded6472',
        },
        webhooks: [
            { label: 'Speed-to-Lead (Resi)', url: 'https://amistry.app.n8n.cloud/webhook/ghl-new-lead' },
            { label: 'Speed-to-Lead (CRE)', url: 'https://amistry.app.n8n.cloud/webhook/ghl-new-lead-cre' },
            { label: 'Vapi Call-End', url: 'https://amistry.app.n8n.cloud/webhook/vapi-call-ended' },
            { label: 'Inbound SMS', url: 'https://amistry.app.n8n.cloud/webhook/ghl-inbound-sms' },
            { label: 'Twilio Inbound Voice', url: 'https://amistry.app.n8n.cloud/webhook/twilio-inbound-voice' },
            { label: 'Twilio Vapi Fallback', url: 'https://amistry.app.n8n.cloud/webhook/twilio-vapi-fallback' },
            { label: 'Book Appointment Tool', url: 'https://amistry.app.n8n.cloud/webhook/tool-book-appointment' },
            { label: 'Email Parser', url: 'Gmail trigger — internal, no URL' },
        ],
        authTokens: {
            webhookAuth: maskKey('mpr_wh_example_token_q4'),
            twilioFallback: maskKey('mpr_tw_example_token_m3'),
            vapiTool: maskKey('fc62e10c-example-token-a'),
        },
        agentConfig: {
            agentName: 'Mickey',
            agencyName: 'MPR Group',
            timezone: 'America/Chicago',
            claudeModel: 'claude-sonnet-4-20250514',
            aiWaitSec: 90,
            followUpHours: 72,
            reactivationDays: 90,
        },
    };

    return NextResponse.json(settings);
}

function maskKey(key: string | undefined): string {
    if (!key) return 'Not set';
    if (key.length <= 7) return '•'.repeat(key.length);
    return key.slice(0, 7) + '•'.repeat(Math.min(key.length - 7, 12));
}
