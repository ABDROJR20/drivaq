"use client";

import { StatusProvider } from "./StatusContext";
import { UserProvider } from "./UserContext";
import { ThemeProvider } from "next-themes";

export default function Providers({ children }: { children: React.ReactNode }) {
    return (
        <UserProvider>
            <StatusProvider>
                <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
                    {children}
                </ThemeProvider>
            </StatusProvider>
        </UserProvider>
    );
}
