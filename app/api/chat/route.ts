import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
    try {
        const { message, history, context } = await req.json();
        const apiKey = process.env.ANTHROPIC_API_KEY;

        if (!apiKey) {
            return NextResponse.json({
                reply: "LLM API key not configured. Go to Settings to add your Anthropic API key.",
            });
        }

        // Build system prompt with all available data context
        const systemPrompt = `You are Onyx, the AI assistant for the MPR Group lead management dashboard. You help real estate agent Mickey Patel manage leads, understand analytics, and make decisions.

You have access to the following dashboard data:

${context?.kpis ? `## Current KPIs
- Weekly leads: ${context.kpis.weeklyLeads}
- Total leads this month: ${context.kpis.totalLeads}
- Lead change: ${context.kpis.leadChange > 0 ? '+' : ''}${context.kpis.leadChange}%
- Avg response time: ${context.kpis.avgResponseTime}
- Booking rate: ${context.kpis.bookingRate}% (${context.kpis.bookingRateChange > 0 ? '+' : ''}${context.kpis.bookingRateChange}% change)
- Total appointments: ${context.kpis.totalAppointments}
- Cost per lead: $${context.kpis.costPerLead?.toFixed(2)}
- Total ad spend: $${context.kpis.totalSpend}
- Time saved: ${context.kpis.timeSaved} hrs (${context.kpis.totalMinutes} min)` : ''}

${context?.contacts ? `## Leads (${context.contacts.length} total)
${context.contacts.map((c: { firstName: string; lastName: string; tags: string[]; dateAdded: string; city?: string; state?: string; customFields?: { key?: string; fieldKey?: string; value?: string; fieldValue?: string }[] }) => {
            const type = c.tags?.find((t: string) => ['buyer', 'seller'].includes(t)) || 'unknown';
            const category = c.tags?.find((t: string) => ['residential', 'commercial'].includes(t)) || 'unknown';
            const status = c.tags?.find((t: string) => ['contacted', 'appointment_set', 'won', 'lost'].includes(t)) || 'new';
            const source = c.customFields?.find((f: { key?: string; fieldKey?: string }) => f.key === 'lead_source' || f.fieldKey === 'lead_source');
            const interest = c.customFields?.find((f: { key?: string; fieldKey?: string }) => f.key === 'property_interest' || f.fieldKey === 'property_interest');
            return `- ${c.firstName} ${c.lastName}: ${type}/${category}, status=${status}, source=${source?.value || source?.fieldValue || 'unknown'}, location=${c.city || ''}${c.state ? ' ' + c.state : ''}, interest="${interest?.value || interest?.fieldValue || 'not specified'}", added=${c.dateAdded}`;
        }).join('\n')}` : ''}

${context?.funnel ? `## Funnel
- Leads: ${context.funnel.leads}
- Contacted: ${context.funnel.contacted}
- Appointments: ${context.funnel.appointments}
- Showings: ${context.funnel.showings}` : ''}

${context?.sources ? `## Lead Sources
${context.sources.map((s: { source: string; count: number }) => `- ${s.source}: ${s.count} leads`).join('\n')}` : ''}

${context?.systemHealth ? `## System Health
- n8n: ${context.systemHealth.n8n?.status}
- Vapi: ${context.systemHealth.vapi?.status}
- Twilio: ${context.systemHealth.twilio?.status}
- Claude: ${context.systemHealth.claude?.status}
- Errors (24h): ${context.systemHealth.errors24h}
- Vapi minutes: ${context.systemHealth.vapiMinutes?.used}/${context.systemHealth.vapiMinutes?.total}
- SMS sent: ${context.systemHealth.smsSent}
- Monthly cost: $${context.systemHealth.monthlyCost}` : ''}

## Rules
- Be concise and helpful. Use data from the dashboard to answer questions.
- If asked about a specific lead, reference their details from the data above.
- If asked about trends or performance, use the KPI and analytics data.
- You can do calculations (conversion rates, averages, comparisons).
- Format numbers nicely and use bullet points for clarity.
- If you don't have the data to answer, say so clearly.
- Keep responses short — 2-3 paragraphs max unless the user asks for detail.
- You're talking to Mickey, the real estate agent who owns MPR Group in Houston, TX.`;

        // Build message history for conversation
        const messages = [];

        // Add history
        if (history && history.length > 0) {
            for (const msg of history.slice(-10)) { // Keep last 10 messages for context
                messages.push({
                    role: msg.role,
                    content: msg.content,
                });
            }
        }

        // Add current message
        messages.push({
            role: 'user',
            content: message,
        });

        const res = await fetch('https://api.anthropic.com/v1/messages', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'x-api-key': apiKey,
                'anthropic-version': '2023-06-01',
            },
            body: JSON.stringify({
                model: 'claude-sonnet-4-20250514',
                max_tokens: 1024,
                system: systemPrompt,
                messages,
            }),
        });

        if (!res.ok) {
            const errorText = await res.text();
            console.error('Claude API error:', errorText);
            return NextResponse.json({ reply: 'Sorry, I had trouble connecting to the AI. Please check your API key in Settings.' });
        }

        const data = await res.json();
        const reply = data.content[0]?.text || 'I didn\'t get a response. Please try again.';

        return NextResponse.json({ reply });
    } catch (error) {
        console.error('Chat error:', error);
        return NextResponse.json({ reply: 'Something went wrong. Please try again.' });
    }
}
