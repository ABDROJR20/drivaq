"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { FaChevronDown } from "react-icons/fa";
import toast, { Toaster } from "react-hot-toast";
import { useUser } from "@/components/UserContext";

export default function CustomerContactPage() {
    const { user } = useUser();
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

    // Fetch contact info on mount
    useEffect(() => {
        const fetchContactInfo = async () => {
            if (!user || !user.email) return;

            try {
                const res = await fetch(`/api/customer/contact?email=${user.email}`);
                if (res.ok) {
                    const data = await res.json();
                    if (data.contact) {
                        setFormData({
                            firstName: data.contact.firstName || "",
                            lastName: data.contact.lastName || "",
                            email: data.contact.email || user.email,
                            phoneNumber: data.contact.phoneNumber || "",
                            message: ""
                        });
                        if (data.contact.countryCode) {
                            const foundCountry = countries.find(c => c.code === data.contact.countryCode);
                            if (foundCountry) setSelectedCountry(foundCountry);
                        }
                    }
                }
            } catch (error) {
                console.error("Error fetching contact info:", error);
            }
        };

        fetchContactInfo();
    }, [user?.email]);

    const countries = [
        { name: "UK", code: "+44", flag: "https://flagcdn.com/w40/gb.png" },
        { name: "USA", code: "+1", flag: "https://flagcdn.com/w40/us.png" },
        { name: "Pakistan", code: "+92", flag: "https://flagcdn.com/w40/pk.png" },
        { name: "India", code: "+91", flag: "https://flagcdn.com/w40/in.png" },
        { name: "UAE", code: "+971", flag: "https://flagcdn.com/w40/ae.png" },
    ];

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async () => {
        try {
            // Validation
            if (!formData.firstName || !formData.lastName || !formData.email || !formData.phoneNumber) {
                toast.error("Please fill in all fields");
                return;
            }

            if (!user) {
                toast.error("User session not found. Please log in.");
                return;
            }

            const response = await fetch('/api/customer/contact', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    ...formData,
                    email: user.email, // Ensure we update the correct user
                    countryCode: selectedCountry.code,
                    message: formData.message
                }),
            });

            const data = await response.json();

            if (response.ok) {
                toast.success("Support request sent successfully!");
                // No need to clear form, keep the updated data
            } else {
                toast.error(data.message || "Something went wrong.");
            }
        } catch (error) {
            console.error("Error submitting contact:", error);
            toast.error("An error occurred. Please try again.");
        }
    };

    return (
        <div className="w-full">
            <Toaster position="top-right" />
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
                            className="w-full bg-[#EBEFFF] dark:bg-[#1e1e1e] border border-[#5D7DF3] dark:border-gray-600 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400 text-black dark:text-white placeholder-gray-400"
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
                            className="w-full bg-[#EBEFFF] dark:bg-[#1e1e1e] border border-[#5D7DF3] dark:border-gray-600 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400 text-black dark:text-white placeholder-gray-400"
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
                            <FaChevronDown className={`text-gray-500 text-[10px] transition-transform ${isDropdownOpen ? 'rotate-180' : ''}`} />
                            <div className="h-4 w-px bg-gray-300 mx-2"></div>
                            <span className="text-gray-500 dark:text-gray-400 text-sm">{selectedCountry.code}</span>
                        </div>

                        {/* Dropdown Menu */}
                        {isDropdownOpen && (
                            <div className="absolute top-full left-0 mt-2 w-64 bg-white dark:bg-[#1e1e1e] border border-gray-200 dark:border-gray-700 rounded-xl shadow-lg z-50 overflow-hidden">
                                {countries.map((country) => (
                                    <div
                                        key={country.code}
                                        onClick={() => {
                                            setSelectedCountry(country);
                                            setIsDropdownOpen(false);
                                        }}
                                        className="flex items-center gap-3 px-4 py-3 hover:bg-gray-50 dark:hover:bg-white/5 cursor-pointer transition-colors"
                                    >
                                        <img
                                            src={country.flag}
                                            alt={country.name}
                                            className="w-6 h-6 rounded-full object-cover"
                                        />
                                        <span className="text-gray-700 dark:text-gray-200 text-sm font-medium">{country.name}</span>
                                        <span className="text-gray-400 text-sm ml-auto">{country.code}</span>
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
                            className="w-full bg-[#EBEFFF] dark:bg-[#1e1e1e] border border-[#5D7DF3] dark:border-gray-600 rounded-lg pl-32 pr-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400 text-black dark:text-white placeholder-gray-400"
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
                        disabled
                        className="w-full bg-[#EBEFFF] dark:bg-[#1e1e1e] border border-[#5D7DF3] dark:border-gray-600 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400 text-black dark:text-white placeholder-gray-400 opacity-70 cursor-not-allowed"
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
                        className="w-full bg-[#EBEFFF] dark:bg-[#1e1e1e] border border-[#5D7DF3] dark:border-gray-600 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400 text-black dark:text-white placeholder-gray-400 resize-none"
                    />
                </div>

                {/* Submit Button */}
                <div className="flex justify-center mt-10">
                    <button
                        onClick={handleSubmit}
                        className="bg-[#5D7DF3] text-white font-bold py-3 px-24 rounded-xl shadow-lg hover:bg-blue-600 transition-colors"
                    >
                        Save Changes
                    </button>
                </div>

            </div>
        </div>
    );
}
