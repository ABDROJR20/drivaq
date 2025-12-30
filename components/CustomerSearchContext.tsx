"use client";

import React, { createContext, useContext, useState, ReactNode } from 'react';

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

    return (
        <CustomerSearchContext.Provider value={{ searchTerm, setSearchTerm }}>
            {children}
        </CustomerSearchContext.Provider>
    );
}

export const useCustomerSearch = () => useContext(CustomerSearchContext);
