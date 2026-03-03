'use client';

import React, { ReactNode } from 'react';
import { DemoProvider } from '@/lib/DemoContext';
import AuthGate from '@/components/AuthGate';
import Nav from '@/components/Nav';
import AskOnyx from '@/components/AskOnyx';

export default function ClientLayout({ children }: { children: ReactNode }) {
    return (
        <DemoProvider>
            <AuthGate>
                <Nav />
                <main className="min-h-[calc(100vh-3.5rem)]">
                    {children}
                </main>
                <AskOnyx />
            </AuthGate>
        </DemoProvider>
    );
}
