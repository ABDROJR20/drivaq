"use client";

import { StatusProvider } from "./StatusContext";
import { UserProvider } from "./UserContext";

export default function Providers({ children }: { children: React.ReactNode }) {
    return (
        <UserProvider>
            <StatusProvider>{children}</StatusProvider>
        </UserProvider>
    );
}
