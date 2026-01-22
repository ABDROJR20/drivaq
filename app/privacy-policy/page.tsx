import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { FiArrowLeft } from 'react-icons/fi';

export default function PrivacyPolicy() {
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
                    <h1 className="text-3xl sm:text-4xl font-bold mb-8 text-[#5868FF]">Privacy Policy</h1>

                    <div className="space-y-8 text-gray-700 dark:text-gray-300 leading-relaxed">
                        <section>
                            <p className="mb-4">
                                Drivaq (“we”, “us”, “our”) respects your privacy and is committed to protecting your personal data in accordance with the UK General Data Protection Regulation (UK GDPR).
                            </p>
                            <p className="mb-4">
                                This Privacy Policy explains how we collect, use, store, and protect your personal information when you use the Drivaq website.
                            </p>
                        </section>

                        <section>
                            <h2 className="text-2xl font-semibold mb-4 text-gray-900 dark:text-white">Who We Are</h2>
                            <p className="mb-2">Drivaq operates an online platform that connects customers with independent vehicle recovery drivers.</p>
                            <p className="mb-2">Website: <a href="https://www.drivaq.com" className="text-[#5868FF] hover:underline">www.drivaq.com</a></p>
                            <p>Contact email: <a href="mailto:info@drivaq.com" className="text-[#5868FF] hover:underline">info@drivaq.com</a></p>
                        </section>

                        <section>
                            <h2 className="text-2xl font-semibold mb-4 text-gray-900 dark:text-white">Information We Collect</h2>
                            <p className="mb-4">We may collect the following personal data:</p>

                            <h3 className="text-xl font-medium mb-2 text-gray-800 dark:text-gray-200">Customers:</h3>
                            <ul className="list-disc pl-5 space-y-2 mb-4">
                                <li>Name</li>
                                <li>Email address</li>
                                <li>Phone number</li>
                                <li>Vehicle details</li>
                                <li>Location (pickup and drop-off)</li>
                                <li>Job request information</li>
                            </ul>

                            <h3 className="text-xl font-medium mb-2 text-gray-800 dark:text-gray-200">Drivers:</h3>
                            <ul className="list-disc pl-5 space-y-2 mb-4">
                                <li>Name</li>
                                <li>Email address</li>
                                <li>Phone number</li>
                                <li>Area / postcode</li>
                                <li>Vehicle type and recovery capability</li>
                                <li>Self-declared insurance and licensing information</li>
                            </ul>

                            <h3 className="text-xl font-medium mb-2 text-gray-800 dark:text-gray-200">Technical Data:</h3>
                            <ul className="list-disc pl-5 space-y-2 mb-4">
                                <li>IP address</li>
                                <li>Browser type</li>
                                <li>Device information</li>
                                <li>Usage data (pages visited, actions taken)</li>
                            </ul>
                        </section>

                        <section>
                            <h2 className="text-2xl font-semibold mb-4 text-gray-900 dark:text-white">How We Use Your Information</h2>
                            <p className="mb-2">We use your data to:</p>
                            <ul className="list-disc pl-5 space-y-2 mb-4">
                                <li>Provide access to the Drivaq platform</li>
                                <li>Match customers with suitable recovery drivers</li>
                                <li>Communicate job updates and notifications</li>
                                <li>Improve platform performance and user experience</li>
                                <li>Comply with legal and regulatory requirements</li>
                            </ul>
                            <p>We do not sell your personal data.</p>
                        </section>

                        <section>
                            <h2 className="text-2xl font-semibold mb-4 text-gray-900 dark:text-white">Legal Basis for Processing</h2>
                            <p className="mb-2">We process your data under the following lawful bases:</p>
                            <ul className="list-disc pl-5 space-y-2 mb-4">
                                <li>Contractual necessity (to operate the platform)</li>
                                <li>Legitimate interests (platform improvement and security)</li>
                                <li>Legal obligations (where applicable)</li>
                                <li>Consent (for marketing communications)</li>
                            </ul>
                        </section>

                        <section>
                            <h2 className="text-2xl font-semibold mb-4 text-gray-900 dark:text-white">Data Sharing</h2>
                            <p className="mb-2">We may share limited data with:</p>
                            <ul className="list-disc pl-5 space-y-2 mb-4">
                                <li>Drivers or customers (to complete a job)</li>
                                <li>Service providers (hosting, email, analytics, payments)</li>
                                <li>Legal authorities if required by law</li>
                            </ul>
                            <p>We never share more data than necessary.</p>
                        </section>

                        <section>
                            <h2 className="text-2xl font-semibold mb-4 text-gray-900 dark:text-white">Data Storage & Security</h2>
                            <ul className="list-disc pl-5 space-y-2 mb-4">
                                <li>Data is stored securely using industry-standard safeguards</li>
                                <li>Access is restricted to authorised personnel only</li>
                                <li>We retain data only as long as necessary for platform use or legal obligations</li>
                            </ul>
                        </section>

                        <section>
                            <h2 className="text-2xl font-semibold mb-4 text-gray-900 dark:text-white">Your Rights</h2>
                            <p className="mb-2">Under UK GDPR, you have the right to:</p>
                            <ul className="list-disc pl-5 space-y-2 mb-4">
                                <li>Access your data</li>
                                <li>Correct inaccurate data</li>
                                <li>Request deletion of your data</li>
                                <li>Restrict or object to processing</li>
                                <li>Withdraw consent at any time</li>
                            </ul>
                            <p>To exercise your rights, contact us at: <a href="mailto:info@drivaq.com" className="text-[#5868FF] hover:underline">info@drivaq.com</a></p>
                        </section>

                        <section>
                            <h2 className="text-2xl font-semibold mb-4 text-gray-900 dark:text-white">Third-Party Services</h2>
                            <p className="mb-2">Drivaq uses third-party services such as:</p>
                            <ul className="list-disc pl-5 space-y-2 mb-4">
                                <li>Google Maps (location services)</li>
                                <li>Analytics tools</li>
                                <li>Payment providers</li>
                            </ul>
                            <p>These services process data under their own privacy policies.</p>
                        </section>

                        <section>
                            <h2 className="text-2xl font-semibold mb-4 text-gray-900 dark:text-white">Updates to This Policy</h2>
                            <p>We may update this Privacy Policy from time to time. Any changes will be posted on this page.</p>
                        </section>

                        <section>
                            <h2 className="text-2xl font-semibold mb-4 text-gray-900 dark:text-white">Contact</h2>
                            <p className="mb-2">If you have questions about this policy, contact us at:</p>
                            <p>Email: <a href="mailto:info@drivaq.com" className="text-[#5868FF] hover:underline">info@drivaq.com</a></p>
                        </section>
                    </div>
                </div>
            </div>
        </main>
    );
}
