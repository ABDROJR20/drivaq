"use client";

import React, { createContext, useContext, useState, ReactNode } from 'react';

interface StatusContextType {
    isOnline: boolean;
    toggleStatus: () => void;
}

const StatusContext = createContext<StatusContextType | undefined>(undefined);

export function StatusProvider({ children }: { children: ReactNode }) {
    const [isOnline, setIsOnline] = useState(false);

    const toggleStatus = () => {
        setIsOnline((prev) => !prev);
    };

    return (
        <StatusContext.Provider value={{ isOnline, toggleStatus }}>
            {children}
        </StatusContext.Provider>
    );
}

export function useStatus() {
    const context = useContext(StatusContext);
    if (context === undefined) {
        throw new Error('useStatus must be used within a StatusProvider');
    }
    return context;
}
