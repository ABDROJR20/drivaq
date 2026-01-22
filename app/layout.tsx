import type { Metadata } from "next";
import "./globals.css";

import Providers from "@/components/Providers";
import { Toaster } from "react-hot-toast";
import CookieBanner from "@/components/CookieBanner";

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
        <html lang="en" suppressHydrationWarning>
            <body className="antialiased" suppressHydrationWarning={true}>
                <Providers>
                    <Toaster
                        position="top-right"
                        toastOptions={{
                            duration: 3000,
                            style: {
                                background: '#1e293b',
                                color: '#fff',
                                border: '1px solid rgba(255, 255, 255, 0.1)',
                                borderRadius: '12px',
                                padding: '16px',
                                boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.5)',
                            },
                            success: {
                                iconTheme: {
                                    primary: '#5D7DF3',
                                    secondary: '#fff',
                                },
                            },
                            error: {
                                iconTheme: {
                                    primary: '#ef4444',
                                    secondary: '#fff',
                                },
                            },
                        }}
                    />
                    {children}
                    <CookieBanner />
                </Providers>
            </body>
        </html>
    );
}
