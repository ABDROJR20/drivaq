import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { FiArrowLeft } from 'react-icons/fi';

export default function TermsAndConditions() {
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
                    <h1 className="text-3xl sm:text-4xl font-bold mb-8 text-[#5868FF]">Terms & Conditions</h1>

                    <div className="space-y-8 text-gray-700 dark:text-gray-300 leading-relaxed">
                        <section>
                            <h2 className="text-2xl font-semibold mb-4 text-gray-900 dark:text-white">About Drivaq</h2>
                            <p className="mb-4">
                                Drivaq (“we”, “us”, “our”) operates an online platform that connects vehicle owners (“Customers”) with independent vehicle recovery operators (“Drivers”).
                            </p>
                            <p className="mb-4">
                                Drivaq does not provide vehicle recovery services and is not a recovery company. We act solely as a technology platform to facilitate introductions between Customers and Drivers.
                            </p>
                        </section>

                        <section>
                            <h2 className="text-2xl font-semibold mb-4 text-gray-900 dark:text-white">Platform Role & Limitation</h2>
                            <ul className="list-disc pl-5 space-y-2 mb-4">
                                <li>Drivaq does not employ Drivers</li>
                                <li>Drivers are independent contractors operating their own businesses</li>
                                <li>Drivaq does not own or operate recovery vehicles</li>
                                <li>Drivaq does not supervise, control, or manage recovery work</li>
                            </ul>
                            <p>Any recovery service is a direct agreement between the Customer and the Driver.</p>
                        </section>

                        <section>
                            <h2 className="text-2xl font-semibold mb-4 text-gray-900 dark:text-white">Driver Responsibilities</h2>
                            <p className="mb-2">Drivers using Drivaq confirm that they:</p>
                            <ul className="list-disc pl-5 space-y-2 mb-4">
                                <li>Are self-employed or operating as a business</li>
                                <li>Hold all required UK licences, permits, and certifications</li>
                                <li>Have valid motor, recovery, public liability, and goods-in-transit insurance where applicable</li>
                                <li>Are responsible for their vehicle condition, equipment, and compliance</li>
                                <li>Are responsible for pricing, job acceptance, and service delivery</li>
                            </ul>
                            <p>Drivaq does not verify the quality of work beyond basic onboarding checks.</p>
                        </section>

                        <section>
                            <h2 className="text-2xl font-semibold mb-4 text-gray-900 dark:text-white">Customer Responsibilities</h2>
                            <p className="mb-2">Customers agree that:</p>
                            <ul className="list-disc pl-5 space-y-2 mb-4">
                                <li>Drivaq only connects them with available Drivers</li>
                                <li>Pricing, timing, and service terms are agreed directly with the Driver</li>
                                <li>Any disputes regarding service quality, delays, or damage must be resolved with the Driver</li>
                            </ul>
                        </section>

                        <section>
                            <h2 className="text-2xl font-semibold mb-4 text-gray-900 dark:text-white">Payments</h2>
                            <ul className="list-disc pl-5 space-y-2 mb-4">
                                <li>Payments may be facilitated through the platform or agreed externally</li>
                                <li>Drivaq may charge a platform or service fee, disclosed at the time of booking</li>
                                <li>Drivaq is not responsible for refunds, service failures, or payment disputes unless required by law</li>
                            </ul>
                        </section>

                        <section>
                            <h2 className="text-2xl font-semibold mb-4 text-gray-900 dark:text-white">Liability Disclaimer</h2>
                            <p className="mb-2">To the maximum extent permitted by UK law:</p>
                            <ul className="list-disc pl-5 space-y-2 mb-4">
                                <li>Drivaq is not liable for loss, damage, injury, delays, or service failures</li>
                                <li>Drivaq is not liable for actions or omissions of Drivers or Customers</li>
                                <li>Drivaq is not liable for vehicle damage, mechanical issues, or consequential losses</li>
                            </ul>
                            <p>Nothing in these terms excludes liability that cannot be excluded under UK law.</p>
                        </section>

                        <section>
                            <h2 className="text-2xl font-semibold mb-4 text-gray-900 dark:text-white">Insurance & Claims</h2>
                            <p className="mb-2">All insurance claims relating to recovery services must be made directly with the Driver’s insurer.</p>
                            <p>Drivaq does not provide insurance coverage for recovery services.</p>
                        </section>

                        <section>
                            <h2 className="text-2xl font-semibold mb-4 text-gray-900 dark:text-white">Account Use & Suspension</h2>
                            <p className="mb-2">We reserve the right to:</p>
                            <ul className="list-disc pl-5 space-y-2 mb-4">
                                <li>Suspend or terminate accounts for misuse, fraud, or policy breaches</li>
                                <li>Remove Drivers or Customers who damage platform trust or safety</li>
                            </ul>
                        </section>

                        <section>
                            <h2 className="text-2xl font-semibold mb-4 text-gray-900 dark:text-white">Data & Privacy</h2>
                            <p>Use of the platform is subject to our Privacy Policy and Cookie Policy, compliant with UK GDPR.</p>
                        </section>

                        <section>
                            <h2 className="text-2xl font-semibold mb-4 text-gray-900 dark:text-white">Availability</h2>
                            <p className="mb-2">We do not guarantee:</p>
                            <ul className="list-disc pl-5 space-y-2 mb-4">
                                <li>Driver availability</li>
                                <li>Response times</li>
                                <li>Job acceptance</li>
                            </ul>
                            <p>The platform is provided on an “as-is” and “as-available” basis.</p>
                        </section>

                        <section>
                            <h2 className="text-2xl font-semibold mb-4 text-gray-900 dark:text-white">Governing Law</h2>
                            <p className="mb-2">These Terms are governed by the laws of England and Wales.</p>
                            <p>Any disputes will be subject to the exclusive jurisdiction of the UK courts.</p>
                        </section>

                        <section>
                            <h2 className="text-2xl font-semibold mb-4 text-gray-900 dark:text-white">Contact</h2>
                            <p className="mb-2">For questions regarding these Terms:</p>
                            <p>Email: <a href="mailto:Info@Drivaq.com" className="text-[#5868FF] hover:underline">Info@Drivaq.com</a></p>
                            <p>Website: <a href="https://www.drivaq.com" className="text-[#5868FF] hover:underline">www.drivaq.com</a></p>
                        </section>
                    </div>
                </div>
            </div>
        </main>
    );
}
