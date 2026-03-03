import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
    try {
        const { messages, contactInfo } = await req.json();
        const apiKey = process.env.ANTHROPIC_API_KEY;

        if (!apiKey) {
            return NextResponse.json({
                error: 'Anthropic API key not configured',
                summary: null
            }, { status: 400 });
        }

        // Format messages into transcript
        const transcript = messages.map((msg: { direction: string; type: string; body: string; dateAdded: string }) => {
            const sender = msg.direction === 'inbound' ? contactInfo?.firstName || 'Lead' : 'AI Assistant';
            const type = msg.type === 'Call' ? '[Phone Call]' : '[SMS]';
            return `${sender} ${type} (${new Date(msg.dateAdded).toLocaleString()}): ${msg.body}`;
        }).join('\n\n');

        const systemPrompt = `You are a briefing assistant for real estate agent Mickey Patel at MPR Group in Houston, TX. 
You summarize AI-lead conversations so Mickey can pick up calls naturally.

Rules:
- Write in second person addressing Mickey ("Sarah reached out about...")
- Be concise — this is a quick-glance briefing before a call
- Include: what they want, key details, unanswered questions, tone/engagement, suggested next step
- Format with a narrative paragraph first, then bullet points for key details
- Flag anything time-sensitive (e.g., "she needs to move by March 1")
- Note if the lead seems hot, warm, or cold based on engagement

Return your response as JSON with this structure:
{
  "summary": "narrative paragraph here",
  "keyPoints": ["point 1", "point 2", ...],
  "suggestedNextStep": "what Mickey should do next",
  "tone": "hot|warm|cold"
}`;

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
                messages: [{
                    role: 'user',
                    content: `Contact: ${contactInfo?.firstName} ${contactInfo?.lastName}
Property Interest: ${contactInfo?.propertyInterest || 'Not specified'}
Lead Source: ${contactInfo?.source || 'Not specified'}

Conversation:
${transcript}`
                }],
            }),
        });

        if (!res.ok) {
            const errorText = await res.text();
            console.error('Claude API error:', errorText);
            return NextResponse.json({ error: 'Failed to generate summary' }, { status: 500 });
        }

        const data = await res.json();
        const content = data.content[0]?.text || '';

        // Try to parse as JSON
        try {
            const parsed = JSON.parse(content);
            return NextResponse.json(parsed);
        } catch {
            // If not valid JSON, return as plain summary
            return NextResponse.json({
                summary: content,
                keyPoints: [],
                suggestedNextStep: '',
                tone: 'warm',
            });
        }
    } catch (error) {
        console.error('Summarize error:', error);
        return NextResponse.json({ error: 'Failed to generate summary' }, { status: 500 });
    }
}
