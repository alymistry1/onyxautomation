'use client';

import React from 'react';
import { useDemo } from '@/lib/DemoContext';
import { demoContacts, demoKPIs, demoFunnel, demoSourceData, demoLeadVolume, demoSystemHealth } from '@/lib/demoData';
import { getLeadType } from '@/lib/utils';
import KPICards from '@/components/KPICards';
import LeadTable from '@/components/LeadTable';
import DonutChart from '@/components/DonutChart';
import SystemHealth from '@/components/SystemHealth';
import FunnelChart from '@/components/FunnelChart';
import SourceChart from '@/components/SourceChart';
import LeadVolumeChart from '@/components/LeadVolumeChart';

export default function OverviewPage() {
  const { isDemo } = useDemo();

  // In demo mode, use demo data
  const contacts = isDemo ? demoContacts : [];
  const kpis = isDemo ? demoKPIs : {
    totalLeads: 0, leadChange: 0, avgResponseTime: '—', bookingRate: 0,
    bookingRateChange: 0, totalAppointments: 0, costPerLead: 0,
    costPerLeadChange: 0, totalSpend: 0, timeSaved: 0,
    timeSavedChange: 0, totalMinutes: 0, weeklyLeads: 0,
  };

  const buyers = contacts.filter(c => getLeadType(c) === 'buyer').length;
  const sellers = contacts.filter(c => getLeadType(c) === 'seller').length;
  const buyerPct = contacts.length > 0 ? Math.round((buyers / contacts.length) * 100) : 50;
  const sellerPct = 100 - buyerPct;

  return (
    <div className="max-w-[1400px] mx-auto px-6 py-6 space-y-6">
      {/* KPI Cards */}
      <KPICards data={kpis} />

      {/* Main Content: Table + Sidebar */}
      <div className="grid grid-cols-[1fr_340px] gap-6">
        {/* Left: Recent Leads Table */}
        <div className="space-y-6">
          <LeadTable contacts={contacts} limit={10} />
        </div>

        {/* Right: Sidebar */}
        <div className="space-y-4">
          <DonutChart buyerPercent={buyerPct} sellerPercent={sellerPct} />
          <SystemHealth data={isDemo ? demoSystemHealth : demoSystemHealth} />

          {/* Quick Actions */}
          <div className="card p-4">
            <h3 className="text-[13px] font-semibold text-foreground mb-3">Quick Actions</h3>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-[12px] text-muted-dark">Workflows</span>
                <button className="px-2.5 py-1 text-[11px] font-medium bg-green-bg text-green rounded-md border border-green/20">
                  Running
                </button>
              </div>
              <button className="w-full text-left px-3 py-2 text-[12px] text-muted-dark hover:text-foreground hover:bg-background rounded-md transition-colors border border-border-light">
                Broadcast SMS to segment
              </button>
              <button className="w-full text-left px-3 py-2 text-[12px] text-muted-dark hover:text-foreground hover:bg-background rounded-md transition-colors border border-border-light">
                Export leads to CSV
              </button>
              <button className="w-full text-left px-3 py-2 text-[12px] text-muted-dark hover:text-foreground hover:bg-background rounded-md transition-colors border border-border-light">
                Edit knowledge base
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-2 gap-6">
        <LeadVolumeChart data={isDemo ? demoLeadVolume : []} />
        <SourceChart data={isDemo ? demoSourceData : []} />
      </div>

      {/* Conversion Funnel */}
      <FunnelChart data={isDemo ? demoFunnel : { leads: 0, contacted: 0, appointments: 0, showings: 0 }} />
    </div>
  );
}
