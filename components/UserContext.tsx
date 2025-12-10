"use client";

import { createContext, useContext, useState, ReactNode } from "react";

interface UserType {
    name: string;
    email: string;
    phone: string;
    avatar: string;
}

interface UserContextType {
    user: UserType;
    updateUser: (updates: Partial<UserType>) => void;
}

const defaultUser: UserType = {
    name: "James",
    email: "james@example.com",
    phone: "+44 7700 900000",
    avatar: "https://i.pravatar.cc/150?img=11"
};

const UserContext = createContext<UserContextType | undefined>(undefined);

export function UserProvider({ children }: { children: ReactNode }) {
    const [user, setUser] = useState<UserType>(defaultUser);

    const updateUser = (updates: Partial<UserType>) => {
        setUser((prev) => ({ ...prev, ...updates }));
    };

    return (
        <UserContext.Provider value={{ user, updateUser }}>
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
