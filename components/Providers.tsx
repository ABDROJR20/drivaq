"use client";

import { StatusProvider } from "./StatusContext";

export default function Providers({ children }: { children: React.ReactNode }) {
    return <StatusProvider>{children}</StatusProvider>;
}
