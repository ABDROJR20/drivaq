"use client";

import React, { createContext, useContext, useState, ReactNode, useEffect } from 'react';
import { useUser } from './UserContext';

interface StatusContextType {
    isOnline: boolean;
    toggleStatus: () => void;
}

const StatusContext = createContext<StatusContextType | undefined>(undefined);

export function StatusProvider({ children }: { children: ReactNode }) {
    const { user } = useUser();
    const [isOnline, setIsOnline] = useState(false);

    // Fetch initial status
    useEffect(() => {
        const fetchStatus = async () => {
            if (!user?.email) return;
            try {
                const res = await fetch(`/api/driver/status?email=${user.email}`);
                if (res.ok) {
                    const data = await res.json();
                    setIsOnline(data.isOnline);
                }
            } catch (error) {
                console.error("Failed to fetch status:", error);
            }
        };
        fetchStatus();
    }, [user?.email]);

    const toggleStatus = async () => {
        if (!user) return;

        const newStatus = !isOnline;
        setIsOnline(newStatus); // Optimistic update

        try {
            const res = await fetch('/api/driver/status', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    email: user.email,
                    status: newStatus ? 'online' : 'offline'
                }),
            });

            if (!res.ok) {
                setIsOnline(!newStatus); // Revert on failure
                console.error("Failed to update status");
            }
        } catch (error) {
            setIsOnline(!newStatus);
            console.error("Error toggling status:", error);
        }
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
