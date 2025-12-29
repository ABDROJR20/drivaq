"use client";

import { createContext, useContext, useState, useEffect, ReactNode } from "react";

interface UserType {
    name: string;
    email: string;
    phone: string;
    avatar: string;
    location?: string;
    documents?: any;
    vehicleDetails?: any;
    isVerified?: boolean;
    role?: string;
}

interface UserContextType {
    user: UserType | null;
    updateUser: (updates: Partial<UserType>) => void;
    loading: boolean;
}

const defaultUser: UserType = {
    name: "James",
    email: "james@example.com",
    phone: "+44 7700 900000",
    avatar: "https://i.pravatar.cc/150?img=11",
    role: "driver" // Default fallback, but better be checked
};

const UserContext = createContext<UserContextType | undefined>(undefined);

export function UserProvider({ children }: { children: ReactNode }) {
    const [user, setUser] = useState<UserType | null>(null); // Start null to force check
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const storedUser = localStorage.getItem("user");
        if (storedUser) {
            try {
                setUser({ ...defaultUser, ...JSON.parse(storedUser) });
            } catch (e) {
                console.error("Failed to parse user from local storage");
            }
        }
        setLoading(false);
    }, []);

    const updateUser = (updates: Partial<UserType>) => {
        setUser((prev) => {
            const updated = prev ? { ...prev, ...updates } : { ...defaultUser, ...updates };
            localStorage.setItem("user", JSON.stringify(updated));
            return updated;
        });
    };

    return (
        <UserContext.Provider value={{ user: user || defaultUser, updateUser, loading }}>
            {children}
        </UserContext.Provider>
    );
}

export function useUser() {
    const context = useContext(UserContext);
    if (!context) {
        throw new Error("useUser must be used within a UserProvider");
    }
    return context;
}
