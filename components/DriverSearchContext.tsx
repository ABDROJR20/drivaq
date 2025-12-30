"use client";

import React, { createContext, useContext, useState, ReactNode } from 'react';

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

    return (
        <DriverSearchContext.Provider value={{ searchTerm, setSearchTerm }}>
            {children}
        </DriverSearchContext.Provider>
    );
}

export const useDriverSearch = () => useContext(DriverSearchContext);
