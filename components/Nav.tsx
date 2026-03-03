'use client';

import React, { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useDemo } from '@/lib/DemoContext';
import OnyxLogo from './OnyxLogo';

const navLinks = [
    { href: '/', label: 'Overview' },
    { href: '/leads', label: 'Leads' },
    { href: '/analytics', label: 'Analytics' },
    { href: '/system', label: 'System' },
];

export default function Nav() {
    const pathname = usePathname();
    const { isDemo, toggleDemo } = useDemo();

    return (
        <nav className="sticky top-0 z-50 h-14 border-b border-border bg-card flex items-center justify-between px-6">
            {/* Left: Onyx Logo */}
            <div className="flex items-center gap-2.5">
                <Link href="/" className="flex items-center gap-2.5 text-foreground no-underline">
                    <OnyxLogo size={26} />
                    <span className="font-semibold text-[15px] tracking-tight">Onyx</span>
                </Link>
            </div>

            {/* Center: Nav Links */}
            <div className="flex items-center gap-1">
                {navLinks.map((link) => {
                    const isActive = link.href === '/' ? pathname === '/' : pathname.startsWith(link.href);
                    return (
                        <Link
                            key={link.href}
                            href={link.href}
                            className={`px-3.5 py-1.5 rounded-full text-[13px] font-medium transition-all no-underline ${isActive
                                ? 'bg-foreground text-card'
                                : 'text-muted-dark hover:text-foreground hover:bg-border-light'
                                }`}
                        >
                            {link.label}
                        </Link>
                    );
                })}
            </div>

            {/* Right: Status + Demo Toggle + Settings + Avatar */}
            <div className="flex items-center gap-3">
                {/* Demo Toggle */}
                <button
                    onClick={toggleDemo}
                    className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-[12px] font-medium transition-all border ${isDemo
                        ? 'bg-accent-bg border-accent/25 text-accent-dark'
                        : 'bg-green-bg border-green/25 text-green'
                        }`}
                >
                    <span className={`w-1.5 h-1.5 rounded-full ${isDemo ? 'bg-accent' : 'bg-green'}`} />
                    {isDemo ? 'Demo Mode' : 'Live Mode'}
                </button>

                {/* System Status */}
                <div className="flex items-center gap-1.5 text-[12px] text-muted">
                    <span className="w-1.5 h-1.5 rounded-full bg-green" />
                    All systems operational
                </div>

                {/* Settings Link */}
                <Link
                    href="/settings"
                    className="text-muted hover:text-foreground transition-colors p-1"
                    title="Settings"
                >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.594 3.94c.09-.542.56-.94 1.11-.94h2.593c.55 0 1.02.398 1.11.94l.213 1.281c.063.374.313.686.645.87.074.04.147.083.22.127.324.196.72.257 1.075.124l1.217-.456a1.125 1.125 0 011.37.49l1.296 2.247a1.125 1.125 0 01-.26 1.431l-1.003.827c-.293.24-.438.613-.431.992a6.759 6.759 0 010 .255c-.007.378.138.75.43.99l1.005.828c.424.35.534.954.26 1.43l-1.298 2.247a1.125 1.125 0 01-1.369.491l-1.217-.456c-.355-.133-.75-.072-1.076.124a6.57 6.57 0 01-.22.128c-.331.183-.581.495-.644.869l-.213 1.28c-.09.543-.56.941-1.11.941h-2.594c-.55 0-1.02-.398-1.11-.94l-.213-1.281c-.062-.374-.312-.686-.644-.87a6.52 6.52 0 01-.22-.127c-.325-.196-.72-.257-1.076-.124l-1.217.456a1.125 1.125 0 01-1.369-.49l-1.297-2.247a1.125 1.125 0 01.26-1.431l1.004-.827c.292-.24.437-.613.43-.992a6.932 6.932 0 010-.255c.007-.378-.138-.75-.43-.99l-1.004-.828a1.125 1.125 0 01-.26-1.43l1.297-2.247a1.125 1.125 0 011.37-.491l1.216.456c.356.133.751.072 1.076-.124.072-.044.146-.087.22-.128.332-.183.582-.495.644-.869l.214-1.281z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                </Link>

                {/* Avatar + Sign Out Dropdown */}
                <AvatarDropdown />
            </div>
        </nav>
    );
}

function AvatarDropdown() {
    const [open, setOpen] = useState(false);
    const ref = useRef<HTMLDivElement>(null);

    useEffect(() => {
        function handleClickOutside(e: MouseEvent) {
            if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
        }
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const handleSignOut = () => {
        localStorage.removeItem('mpr_auth');
        window.location.reload();
    };

    return (
        <div className="relative" ref={ref}>
            <button
                onClick={() => setOpen(!open)}
                className="w-7 h-7 rounded-full bg-accent text-white flex items-center justify-center text-[11px] font-semibold cursor-pointer hover:opacity-90 transition-opacity shadow-sm"
            >
                MP
            </button>
            {open && (
                <div className="absolute right-0 top-9 w-44 card border border-border rounded-xl shadow-lg py-1 z-50">
                    <div className="px-3 py-2.5 border-b border-border-light">
                        <div className="text-[12px] font-semibold text-foreground">Mickey Patel</div>
                        <div className="text-[10px] text-muted">Licensed User · MPR Group</div>
                    </div>
                    <div className="px-3 py-1.5 border-b border-border-light">
                        <div className="text-[9px] text-muted">Powered by Onyx Automation</div>
                    </div>
                    <button
                        onClick={handleSignOut}
                        className="w-full text-left px-3 py-2 text-[12px] text-red hover:bg-red-bg transition-colors rounded-b-xl"
                    >
                        Sign out
                    </button>
                </div>
            )}
        </div>
    );
}
