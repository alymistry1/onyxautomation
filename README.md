# Onyx — MPR Group Lead Management Dashboard

AI-powered lead management platform for MPR Group real estate. Built with Next.js 16, integrated with GoHighLevel, Vapi Voice AI, Twilio SMS, Claude LLM, Slack, and n8n automation.

---

## Quick Start

```bash
npm install
npm run dev
# Open http://localhost:3000
# Password: mpr2024
```

---

## Architecture

```
app/
├── page.tsx                 # Overview — KPIs, lead table, funnel, charts
├── leads/page.tsx           # Lead list + detail view with SMS, call prep
├── analytics/page.tsx       # Ad spend, conversions, CRE vs Resi, AI trends
├── settings/page.tsx        # Full credential & workflow management
├── system/page.tsx          # System health, costs, workflow status
├── layout.tsx               # Root layout with auth gate
├── globals.css              # Design system — warm whites, vibrant palette
└── api/
    ├── auth/route.ts        # Password authentication
    ├── contacts/route.ts    # GHL contact fetch + search
    ├── contacts/[id]/       # Individual contact + notes
    ├── appointments/route.ts# GHL appointment data
    ├── conversations/       # GHL conversation history
    ├── sms/route.ts         # Send SMS via GHL → Twilio
    ├── summarize/route.ts   # Claude AI call prep summaries
    └── settings/route.ts    # Read/write system config

components/
├── Icons.tsx                # SVG icon library (20+ line icons)
├── KPICards.tsx              # 5 KPI cards with change indicators
├── LeadTable.tsx             # Sortable, filterable lead table
├── LeadCard.tsx              # Lead list sidebar cards
├── LeadDetail.tsx            # Full lead view — SMS compose, notes
├── CallPrep.tsx              # AI-generated call prep summaries
├── ConversationTimeline.tsx  # SMS/Call/Email thread viewer
├── StatusBadge.tsx           # Colored status pills
├── Nav.tsx                   # Navigation bar with system status
├── AuthGate.tsx              # Login gate with password auth
├── ClientLayout.tsx          # Client-side layout wrapper
├── OnyxLogo.tsx              # Animated Onyx brand logo
├── DonutChart.tsx            # Buyer/Seller donut chart
├── FunnelChart.tsx           # Lead → Showing conversion funnel
├── LeadVolumeChart.tsx       # 30-day lead volume line chart
├── SourceChart.tsx           # Lead source bar chart
└── SystemHealth.tsx          # Service status indicators

lib/
├── types.ts                 # TypeScript interfaces for all data
├── utils.ts                 # Formatters, parsers, helpers
├── ghl.ts                   # GoHighLevel API client
├── demoData.ts              # Full demo dataset (15 contacts)
└── DemoContext.tsx           # Demo mode toggle context
```

---

## Pages

### Overview (`/`)
KPI cards (Leads, Avg Response, Booking Rate, Cost/Lead, Time Saved), recent leads table, lead type donut, system health, quick actions, funnel chart, volume chart, source breakdown.

### Leads (`/leads`)
Searchable, filterable lead list with type/source/category/status filters. Click any lead for full detail view with:
- Contact info and status badge
- Action buttons (Call, Text, Email) with SVG icons
- SMS compose panel — send live texts via GHL/Twilio
- AI Call Prep — Claude-generated summaries with key points and suggested next steps
- Quick tags (Hot lead, Needs follow-up, Price sensitive, Investor, First-time buyer)
- Conversation timeline (SMS, Call, Email threads)
- Notes with add/save

### Analytics (`/analytics`)
- Ad Spend & Cost Per Lead — manual spend input with auto-calculated CPL
- Response Time Distribution — bar chart
- Lead Volume by Source — 30-day area chart
- Conversion by Source — table with visual bars
- Database Reactivation — campaign performance, response rates, template vs AI comparison
- **Commercial vs Residential** — 12-month dual-line trend, stacked source bars, side-by-side conversion funnel, key metrics table (commission, close rate, days to close, CPL, top source)
- Inbound Receptionist AI Trends — voice call and SMS insights (auto-generated)
- Revenue Attribution — won deals, avg commission, total revenue, ROI

### Settings (`/settings`)
Full credential and workflow control:
- Workflow toggles (Speed-to-Lead Resi/CRE, Inbound Voice/SMS, DB Reactivation)
- GoHighLevel — API Key, Location ID
- AI/LLM — API Key, Model
- Vapi Voice AI — API Key, 4 Assistant IDs (Buyer/Seller x Resi/CRE), Phone Number ID
- Authentication — Dashboard password, admin password, webhook tokens, encryption key
- Slack — Webhook URL with connection status
- n8n — Instance URL with connection status
- Webhooks — 8 webhook URLs with copy-all
- Agent Configuration — Name, agency, timezone, hours

All fields have inline editing, reveal/hide for sensitive values, and green/red status dots.

### System (`/system`)
Workflow status, service health (n8n, Vapi, Twilio, Claude), monthly cost breakdown, error logs.

---

## Integrations

| Service | Purpose | Config |
|---------|---------|--------|
| **GoHighLevel** | CRM, contacts, conversations, SMS via Twilio | `GHL_API_KEY`, `GHL_LOCATION_ID` |
| **Vapi** | AI voice receptionist (4 assistants) | `VAPI_API_KEY`, `VAPI_*_ID` |
| **Claude** | Call prep summaries, AI insights | `ANTHROPIC_API_KEY` |
| **Twilio** | SMS send/receive (via GHL) | Configured in GHL |
| **Slack** | Lead notifications | `SLACK_WEBHOOK_URL` |
| **n8n** | Workflow automation | `N8N_BASE_URL` |

---

## Design System

- **Background**: Warm white `#F5F4F1` — cozy, not sterile
- **Cards**: White with warm borders, 14px radius, soft shadows
- **Primary action**: Indigo `#6366F1`
- **Brand (Onyx)**: Orange `#F5A623` — logo and login only
- **Status colors**: Green, blue, purple, amber, red, teal, pink
- **Change indicators**: Pill badges — green `↑ 12%`, red `↓ 15%`
- **Icons**: Clean SVG line icons via `components/Icons.tsx` (no emojis)
- **Typography**: Geist Sans + Geist Mono

---

## Environment Variables

```env
GHL_API_KEY=
GHL_LOCATION_ID=
DASHBOARD_PASSWORD=mpr2024
ANTHROPIC_API_KEY=
VAPI_API_KEY=
VAPI_BUYER_RESI_ID=
VAPI_SELLER_RESI_ID=
VAPI_BUYER_CRE_ID=
VAPI_SELLER_CRE_ID=
VAPI_PHONE_NUMBER_ID=
SLACK_WEBHOOK_URL=
N8N_BASE_URL=
```

---

## Demo Mode

Toggle in the nav bar. Provides 15 realistic Houston-area real estate contacts (residential + commercial), full conversation threads, call prep summaries, and populated analytics. All demo data is in `lib/demoData.ts`.

---

## Lead Tagging (GHL)

Leads are tagged in GoHighLevel with:
- **Type**: `buyer` / `seller`
- **Category**: `residential` / `commercial`
- **Source**: `zillow_lead`, `facebook_lead`, `loopnet_lead`, `realtor_lead`, `har_lead`, `homes_lead`
- **Status**: `contacted`, `appointment_set`, `won`, `lost`

The CRE vs Residential analytics section reads these tags to split performance data.
