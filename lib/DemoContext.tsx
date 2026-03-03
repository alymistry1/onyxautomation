'use client';

import React, { createContext, useContext, useState, useCallback, ReactNode } from 'react';

interface DemoContextType {
    isDemo: boolean;
    toggleDemo: () => void;
}

const DemoContext = createContext<DemoContextType>({
    isDemo: true,
    toggleDemo: () => { },
});

export function DemoProvider({ children }: { children: ReactNode }) {
    const [isDemo, setIsDemo] = useState(true);
    const toggleDemo = useCallback(() => setIsDemo(prev => !prev), []);

    return (
        <DemoContext.Provider value={{ isDemo, toggleDemo }}>
            {children}
        </DemoContext.Provider>
    );
}

export function useDemo() {
    return useContext(DemoContext);
}
