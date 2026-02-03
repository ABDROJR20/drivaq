"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { FaChevronDown } from "react-icons/fa";
import { useUser } from "@/components/UserContext";
import { toast } from "react-hot-toast";

export default function ContactInformationPage() {
    const { user } = useUser();
    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState({
        firstName: "",
        lastName: "",
        phoneNumber: "",
        email: "",
        message: ""
    });

    const [isDropdownOpen, setIsDropdownOpen] = useState(false);
    const [selectedCountry, setSelectedCountry] = useState({
        code: "+44",
        flag: "https://flagcdn.com/w40/gb.png",
        name: "UK"
    });

    const countries = [
        { name: "UK", code: "+44", flag: "https://flagcdn.com/w40/gb.png" },
        { name: "USA", code: "+1", flag: "https://flagcdn.com/w40/us.png" },
        { name: "Pakistan", code: "+92", flag: "https://flagcdn.com/w40/pk.png" },
        { name: "India", code: "+91", flag: "https://flagcdn.com/w40/in.png" },
        { name: "UAE", code: "+971", flag: "https://flagcdn.com/w40/ae.png" },
    ];

    useEffect(() => {
        const fetchContactDetails = async () => {
            if (!user?.email) return;
            try {
                const res = await fetch(`/api/driver/contact?email=${user?.email}`);
                const data = await res.json();
                if (res.ok && data.contactDetails) {
                    setFormData(prev => ({
                        ...prev,
                        firstName: data.contactDetails.firstName || "",
                        lastName: data.contactDetails.lastName || "",
                        phoneNumber: data.contactDetails.phoneNumber || "",
                        email: data.contactDetails.email || ""
                    }));
                    if (data.contactDetails.countryCode) {
                        const country = countries.find(c => c.code === data.contactDetails.countryCode);
                        if (country) setSelectedCountry(country);
                    }
                }
            } catch (error) {
                console.error("Error fetching contact details:", error);
            }
        };

        fetchContactDetails();
    }, [user?.email]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async () => {
        if (!user || !user.email) {
            toast.error("You must be logged in.");
            return;
        }

        setLoading(true);
        try {
            const res = await fetch('/api/driver/contact', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    email: user.email,
                    firstName: formData.firstName,
                    lastName: formData.lastName,
                    phoneNumber: formData.phoneNumber,
                    countryCode: selectedCountry.code,
                    contactEmail: formData.email,
                    message: formData.message
                })
            });

            if (res.ok) {
                toast.success("Support request sent successfully!");
            } else {
                toast.error("Failed to send request");
            }
        } catch (error) {
            console.error(error);
            toast.error("Something went wrong");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="w-full">
            <h1 className="text-3xl font-bold text-[#110028] dark:text-white mb-8">Contact Information</h1>

            <div className="w-full max-w-4xl space-y-6">

                {/* Name Row */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="flex flex-col gap-1">
                        <label className="text-black dark:text-gray-300 text-sm font-medium ml-1">First Name</label>
                        <input
                            type="text"
                            name="firstName"
                            value={formData.firstName}
                            onChange={handleChange}
                            placeholder="First Name"
                            className="w-full text-black dark:text-white bg-[#EBEFFF] dark:bg-gray-800/50 border border-[#5D7DF3] dark:border-gray-700 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400 placeholder-gray-400 dark:placeholder-gray-500"
                        />
                    </div>
                    <div className="flex flex-col gap-1">
                        <label className="text-black dark:text-gray-300 text-sm font-medium ml-1">Last Name</label>
                        <input
                            type="text"
                            name="lastName"
                            value={formData.lastName}
                            onChange={handleChange}
                            placeholder="Last Name"
                            className="w-full text-black dark:text-white bg-[#EBEFFF] dark:bg-gray-800/50 border border-[#5D7DF3] dark:border-gray-700 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400 placeholder-gray-400 dark:placeholder-gray-500"
                        />
                    </div>
                </div>

                {/* Phone Number */}
                <div className="flex flex-col gap-1">
                    <label className="text-black dark:text-gray-300 text-sm font-medium ml-1">Phone Number</label>
                    <div className="relative w-full">
                        {/* Country Code Trigger */}
                        <div
                            onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                            className="absolute left-0 top-0 bottom-0 flex items-center pl-4 gap-2 cursor-pointer z-20"
                        >
                            <img
                                src={selectedCountry.flag}
                                alt={selectedCountry.name}
                                className="w-6 h-6 rounded-full object-cover"
                            />
                            <FaChevronDown className={`text-gray-500 dark:text-gray-400 text-[10px] transition-transform ${isDropdownOpen ? 'rotate-180' : ''}`} />
                            <div className="h-4 w-px bg-gray-300 dark:bg-gray-700 mx-2"></div>
                            <span className="text-gray-500 dark:text-gray-400 text-sm">{selectedCountry.code}</span>
                        </div>

                        {/* Dropdown Menu */}
                        {isDropdownOpen && (
                            <div className="absolute top-full left-0 mt-2 w-64 bg-white dark:bg-[#1a1a1a] border border-gray-200 dark:border-gray-800 rounded-xl shadow-lg z-50 overflow-hidden">
                                {countries.map((country) => (
                                    <div
                                        key={country.code}
                                        onClick={() => {
                                            setSelectedCountry(country);
                                            setIsDropdownOpen(false);
                                        }}
                                        className="flex items-center gap-3 px-4 py-3 hover:bg-gray-50 dark:hover:bg-gray-800 cursor-pointer transition-colors"
                                    >
                                        <img
                                            src={country.flag}
                                            alt={country.name}
                                            className="w-6 h-6 rounded-full object-cover"
                                        />
                                        <span className="text-gray-700 dark:text-gray-300 text-sm font-medium">{country.name}</span>
                                        <span className="text-gray-400 dark:text-gray-500 text-sm ml-auto">{country.code}</span>
                                    </div>
                                ))}
                            </div>
                        )}

                        <input
                            type="text"
                            name="phoneNumber"
                            value={formData.phoneNumber}
                            onChange={handleChange}
                            placeholder="Phone number"
                            className="w-full text-black dark:text-white bg-[#EBEFFF] dark:bg-gray-800/50 border border-[#5D7DF3] dark:border-gray-700 rounded-lg pl-32 pr-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400 placeholder-gray-400 dark:placeholder-gray-500"
                        />
                    </div>
                </div>

                {/* Email */}
                <div className="flex flex-col gap-1">
                    <label className="text-black dark:text-gray-300 text-sm font-medium ml-1">Email</label>
                    <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="Enter your email"
                        className="w-full text-black dark:text-white bg-[#EBEFFF] dark:bg-gray-800/50 border border-[#5D7DF3] dark:border-gray-700 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400 placeholder-gray-400 dark:placeholder-gray-500"
                    />
                </div>

                {/* Query/Message */}
                <div className="flex flex-col gap-1">
                    <label className="text-black dark:text-gray-300 text-sm font-medium ml-1">Query</label>
                    <textarea
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        placeholder="Write your query here..."
                        rows={5}
                        className="w-full text-black dark:text-white bg-[#EBEFFF] dark:bg-gray-800/50 border border-[#5D7DF3] dark:border-gray-700 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400 placeholder-gray-400 dark:placeholder-gray-500 resize-none"
                    />
                </div>

                {/* Submit Button */}
                <div className="flex justify-center mt-10">
                    <button
                        onClick={handleSubmit}
                        disabled={loading}
                        className="bg-[#5D7DF3] text-white font-bold py-3 px-24 rounded-xl shadow-lg hover:bg-blue-600 transition-colors disabled:opacity-70"
                    >
                        {loading ? "Submitting..." : "Submit"}
                    </button>
                </div>

            </div>
        </div>
    );
}
