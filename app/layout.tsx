import type { Metadata } from "next";
import "./globals.css";

import Providers from "@/components/Providers";

import { APP_URL } from "@/lib/config";

export const metadata: Metadata = {
    metadataBase: new URL(APP_URL),
    title: "Drivaq",
    description: "Drivaq Web Application",
    icons: {
        icon: "/drivaq_browser_logo.png",
    },
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en">
            <body className="antialiased">
                <Providers>
                    {children}
                </Providers>
            </body>
        </html>
    );
}
