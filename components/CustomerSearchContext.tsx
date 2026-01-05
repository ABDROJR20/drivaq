"use client";

import React, { createContext, useContext, useState, ReactNode, useEffect } from 'react';
import { usePathname } from 'next/navigation';

interface CustomerSearchContextType {
    searchTerm: string;
    setSearchTerm: (term: string) => void;
}

const CustomerSearchContext = createContext<CustomerSearchContextType>({
    searchTerm: '',
    setSearchTerm: () => { },
});

export function CustomerSearchProvider({ children }: { children: ReactNode }) {
    const [searchTerm, setSearchTerm] = useState('');
    const pathname = usePathname();

    useEffect(() => {
        setSearchTerm('');
    }, [pathname]);

    return (
        <CustomerSearchContext.Provider value={{ searchTerm, setSearchTerm }}>
            {children}
        </CustomerSearchContext.Provider>
    );
}

export const useCustomerSearch = () => useContext(CustomerSearchContext);
