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
                                background: '#110028',
                                color: '#fff',
                                border: '1px solid #5D7DF3',
                                borderRadius: '12px',
                                padding: '16px',
                                boxShadow: '0 4px 15px rgba(0, 0, 0, 0.3)',
                                fontSize: '14px',
                            },
                            success: {
                                iconTheme: {
                                    primary: '#5D7DF3',
                                    secondary: '#fff',
                                },
                            },
                            error: {
                                iconTheme: {
                                    primary: '#EF4444',
                                    secondary: '#fff',
                                },
                                style: {
                                    border: '1px solid #EF4444',
                                }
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
