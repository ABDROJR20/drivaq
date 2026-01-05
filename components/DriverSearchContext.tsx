"use client";

import React, { createContext, useContext, useState, ReactNode, useEffect } from 'react';
import { usePathname } from 'next/navigation';

interface DriverSearchContextType {
    searchTerm: string;
    setSearchTerm: (term: string) => void;
}

const DriverSearchContext = createContext<DriverSearchContextType>({
    searchTerm: '',
    setSearchTerm: () => { },
});

export function DriverSearchProvider({ children }: { children: ReactNode }) {
    const [searchTerm, setSearchTerm] = useState('');
    const pathname = usePathname();

    useEffect(() => {
        setSearchTerm('');
    }, [pathname]);

    return (
        <DriverSearchContext.Provider value={{ searchTerm, setSearchTerm }}>
            {children}
        </DriverSearchContext.Provider>
    );
}

export const useDriverSearch = () => useContext(DriverSearchContext);
