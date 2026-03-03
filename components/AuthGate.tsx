'use client';

import React, { useState, useEffect, ReactNode } from 'react';
import OnyxLogo from './OnyxLogo';

interface AuthGateProps {
    children: ReactNode;
}

export default function AuthGate({ children }: AuthGateProps) {
    const [authenticated, setAuthenticated] = useState(false);
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const session = localStorage.getItem('mpr_auth');
        if (session === 'authenticated') {
            setAuthenticated(true);
        }
        setLoading(false);
    }, []);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');

        try {
            const res = await fetch('/api/auth', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ password }),
            });

            if (res.ok) {
                localStorage.setItem('mpr_auth', 'authenticated');
                setAuthenticated(true);
            } else {
                setError('Invalid password');
            }
        } catch {
            setError('Connection error');
        }
    };

    if (loading) {
        return (
            <div className="min-h-screen bg-background flex items-center justify-center">
                <div className="flex items-center gap-3">
                    <OnyxLogo size={32} />
                    <span className="text-muted text-sm">Loading...</span>
                </div>
            </div>
        );
    }

    if (!authenticated) {
        return (
            <div className="min-h-screen bg-background flex items-center justify-center">
                {/* Subtle gradient background */}
                <div className="absolute inset-0 bg-gradient-to-br from-accent-bg via-background to-background pointer-events-none" />

                <div className="w-full max-w-sm relative z-10">
                    <div className="card p-8" style={{ borderRadius: 16 }}>
                        <div className="text-center mb-8">
                            <div className="flex justify-center mb-4">
                                <OnyxLogo size={48} />
                            </div>
                            <h1 className="text-xl font-bold text-foreground tracking-tight">Welcome back</h1>
                            <p className="text-[12px] text-muted mt-1">Sign in to your Onyx dashboard</p>
                        </div>
                        <form onSubmit={handleSubmit}>
                            <div className="mb-4">
                                <label className="block text-[11px] font-medium text-muted-dark mb-1.5">
                                    Password
                                </label>
                                <input
                                    type="password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    className="w-full px-3.5 py-2.5 text-sm border border-border rounded-lg bg-background focus:outline-none focus:border-focus focus:ring-1 focus:ring-focus-ring transition-all"
                                    placeholder="Enter your password"
                                    autoFocus
                                />
                            </div>
                            {error && (
                                <p className="text-xs text-red mb-3">{error}</p>
                            )}
                            <button
                                type="submit"
                                className="w-full py-2.5 btn-onyx text-sm font-semibold rounded-lg"
                            >
                                Sign in
                            </button>
                        </form>
                    </div>
                    <div className="text-center mt-5 space-y-1">
                        <p className="text-[11px] text-muted-dark font-medium">
                            Onyx Automation Services
                        </p>
                        <p className="text-[10px] text-muted">
                            Licensed to Mickey Patel · MPR Group
                        </p>
                    </div>
                </div>
            </div>
        );
    }

    return <>{children}</>;
}
