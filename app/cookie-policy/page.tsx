import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { FiArrowLeft } from 'react-icons/fi';

export default function CookiePolicy() {
    return (
        <main className="min-h-screen w-full relative overflow-x-hidden bg-[#110028] dark:bg-[#0a0a0a]">
            {/* Back to Home - Top Left */}
            <Link href="/" className="absolute top-6 left-6 z-50 p-3 md:px-4 md:py-2 rounded-full bg-black/20 hover:bg-black/40 backdrop-blur-md text-white transition-all border border-white/10 flex items-center gap-2">
                <FiArrowLeft size={20} />
                <span className="hidden md:inline text-sm font-medium">Back to Home</span>
            </Link>

            <div className="absolute inset-0 z-0">
                <Image
                    src="/Assets/Background.png"
                    alt="Background"
                    fill
                    className="object-cover"
                    priority
                />
                <div className="absolute inset-0 bg-[#110028] opacity-20 dark:bg-black/40 mix-blend-multiply" />
            </div>

            <div className="relative z-10 py-20 px-4 sm:px-12 lg:px-24 max-w-5xl mx-auto">
                <div className="bg-[#e6e9ff] dark:bg-[#110028]/95 backdrop-blur-sm dark:text-white p-8 sm:p-12 rounded-2xl shadow-xl my-12 border border-blue-900/20">
                    <h1 className="text-3xl sm:text-4xl font-bold mb-8 text-[#5868FF]">Cookie Policy</h1>

                    <div className="space-y-8 text-gray-700 dark:text-gray-300 leading-relaxed">
                        <section>
                            <p className="mb-4">
                                This Cookie Policy explains how Drivaq uses cookies and similar technologies on our website.
                            </p>
                        </section>

                        <section>
                            <h2 className="text-2xl font-semibold mb-4 text-gray-900 dark:text-white">What Are Cookies?</h2>
                            <p className="mb-4">
                                Cookies are small text files stored on your device when you visit a website. They help improve functionality and user experience.
                            </p>
                        </section>

                        <section>
                            <h2 className="text-2xl font-semibold mb-4 text-gray-900 dark:text-white">Cookies We Use</h2>

                            <h3 className="text-xl font-medium mb-2 text-gray-800 dark:text-gray-200">Essential Cookies</h3>
                            <p className="mb-2">These are required for:</p>
                            <ul className="list-disc pl-5 space-y-2 mb-4">
                                <li>Website functionality</li>
                                <li>User login</li>
                                <li>Security</li>
                            </ul>
                            <p className="mb-4">These cookies cannot be disabled.</p>

                            <h3 className="text-xl font-medium mb-2 text-gray-800 dark:text-gray-200">Analytics Cookies</h3>
                            <p className="mb-2">Used to understand how visitors use the website (e.g. Google Analytics).</p>
                            <p className="mb-4">They help us improve performance and usability.</p>

                            <h3 className="text-xl font-medium mb-2 text-gray-800 dark:text-gray-200">Functional Cookies</h3>
                            <p className="mb-2">Used for:</p>
                            <ul className="list-disc pl-5 space-y-2 mb-4">
                                <li>Location services (Google Maps)</li>
                                <li>Remembering preferences</li>
                            </ul>
                        </section>

                        <section>
                            <h2 className="text-2xl font-semibold mb-4 text-gray-900 dark:text-white">Managing Cookies</h2>
                            <p className="mb-2">You can control cookies through:</p>
                            <ul className="list-disc pl-5 space-y-2 mb-4">
                                <li>Our cookie consent banner</li>
                                <li>Your browser settings</li>
                            </ul>
                            <p>Disabling cookies may affect site functionality.</p>
                        </section>

                        <section>
                            <h2 className="text-2xl font-semibold mb-4 text-gray-900 dark:text-white">Third-Party Cookies</h2>
                            <p className="mb-2">Some cookies are set by third-party services such as:</p>
                            <ul className="list-disc pl-5 space-y-2 mb-4">
                                <li>Google Maps</li>
                                <li>Analytics providers</li>
                            </ul>
                            <p>These providers have their own privacy and cookie policies.</p>
                        </section>

                        <section>
                            <h2 className="text-2xl font-semibold mb-4 text-gray-900 dark:text-white">Changes to This Policy</h2>
                            <p>We may update this Cookie Policy at any time. Updates will be posted on this page.</p>
                        </section>

                        <section>
                            <h2 className="text-2xl font-semibold mb-4 text-gray-900 dark:text-white">Contact</h2>
                            <p className="mb-2">If you have questions about cookies, contact:</p>
                            <p>Email: <a href="mailto:info@drivaq.com" className="text-[#5868FF] hover:underline">info@drivaq.com</a></p>
                        </section>
                    </div>
                </div>
            </div>
        </main>
    );
}
