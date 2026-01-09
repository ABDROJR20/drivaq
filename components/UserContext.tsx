"use client";

import { createContext, useContext, useState, useEffect, ReactNode } from "react";

interface UserType {
    id: string;
    name: string;
    email: string;
    phone: string;
    avatar: string;
    location?: string;
    documents?: any;
    vehicleDetails?: any;
    isVerified?: boolean;
    role?: string;
    status?: string;
    declineReason?: string;
    subscriptionStatus?: string;
}

interface UserContextType {
    user: UserType | null;
    updateUser: (updates: Partial<UserType>) => void;
    loading: boolean;
    logout: () => void;
}

const defaultUser: UserType = {
    id: "",
    name: "",
    email: "",
    phone: "",
    avatar: "",
    role: undefined
};

const UserContext = createContext<UserContextType | undefined>(undefined);

export function UserProvider({ children }: { children: ReactNode }) {
    const [user, setUser] = useState<UserType | null>(null); // Start null to force check
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const storedUser = localStorage.getItem("user");
        if (storedUser) {
            try {
                setUser(JSON.parse(storedUser));
            } catch (e) {
                console.error("Failed to parse user from local storage");
            }
        }
        setLoading(false);
    }, []);

    const updateUser = (updates: Partial<UserType>) => {
        setUser((prev) => {
            // If no previous user, we allow creating one from updates (assuming login provided core fields)
            // We do NOT partially merge with "defaultUser" anymore.
            // If prev is null, updates MUST be sufficient to form a UserType, or we cast it.
            const updated = prev ? { ...prev, ...updates } : (updates as UserType);
            localStorage.setItem("user", JSON.stringify(updated));
            return updated;
        });
    };

    const logout = () => {
        setUser(null);
        localStorage.removeItem("user");
        localStorage.removeItem("token");
        // Clear temporary driver signup data
        localStorage.removeItem("driverVehicle");
        localStorage.removeItem("driverDocuments");
    };

    return (
        <UserContext.Provider value={{ user, updateUser, loading, logout }}>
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
