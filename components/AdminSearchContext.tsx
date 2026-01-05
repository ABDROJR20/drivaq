"use client";

import React, { createContext, useContext, useState, ReactNode, useEffect } from 'react';
import { usePathname } from 'next/navigation';

interface AdminSearchContextType {
    searchTerm: string;
    setSearchTerm: (term: string) => void;
}

const AdminSearchContext = createContext<AdminSearchContextType>({
    searchTerm: '',
    setSearchTerm: () => { },
});

export function AdminSearchProvider({ children }: { children: ReactNode }) {
    const [searchTerm, setSearchTerm] = useState('');
    const pathname = usePathname();

    useEffect(() => {
        setSearchTerm('');
    }, [pathname]);

    return (
        <AdminSearchContext.Provider value={{ searchTerm, setSearchTerm }}>
            {children}
        </AdminSearchContext.Provider>
    );
}

export const useAdminSearch = () => useContext(AdminSearchContext);
