"use client";

import { useState } from "react";
import { FaPoundSign, FaPercent, FaClock, FaSnowflake, FaSave, FaCheck, FaTimes, FaPlus, FaTrash } from "react-icons/fa";
import { toast } from "react-hot-toast";

interface AddOn {
    id: number;
    name: string;
    price: number;
}

export default function PricingSettingsPage() {
    // State for standard rates
    const [baseFee, setBaseFee] = useState(45.00);
    const [perMileRate, setPerMileRate] = useState(2.50);
    const [commissionRate, setCommissionRate] = useState(15);

    // State for Surcharges
    const [outOfHoursEnabled, setOutOfHoursEnabled] = useState(true);
    const [outOfHoursFee, setOutOfHoursFee] = useState(40.00);

    const [severeWeatherEnabled, setSevereWeatherEnabled] = useState(false);
    const [severeWeatherFee, setSevereWeatherFee] = useState(30.00);

    // State for Discounts
    const [returnLoadDiscountEnabled, setReturnLoadDiscountEnabled] = useState(true);
    const [returnLoadDiscountPercent, setReturnLoadDiscountPercent] = useState(20);

    // State for Add-ons
    const [addOns, setAddOns] = useState<AddOn[]>([
        { id: 1, name: "Jump Start", price: 30.00 },
        { id: 2, name: "Winch Out", price: 50.00 },
    ]);
    const [newAddOnName, setNewAddOnName] = useState("");
    const [newAddOnPrice, setNewAddOnPrice] = useState("");

    const handleAddAddOn = () => {
        if (!newAddOnName || !newAddOnPrice) return;
        const newId = Math.max(...addOns.map(a => a.id), 0) + 1;
        setAddOns([...addOns, { id: newId, name: newAddOnName, price: parseFloat(newAddOnPrice) }]);
        setNewAddOnName("");
        setNewAddOnPrice("");
        toast.success("Add-on added!");
    };

    const handleRemoveAddOn = (id: number) => {
        setAddOns(addOns.filter(a => a.id !== id));
    };

    const handleSave = () => {
        // Backend integration point
        toast.promise(
            new Promise((resolve) => setTimeout(resolve, 1000)),
            {
                loading: 'Saving pricing configuration...',
                success: 'Settings saved successfully!',
                error: 'Could not save settings.',
            }
        );
    };

    return (
        <div className="min-h-screen bg-gray-50/50 p-4 lg:p-8 font-sans pb-24">
            <div className="max-w-4xl mx-auto space-y-8">

                {/* Header */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div>
                        <h1 className="text-2xl font-bold text-[#110028]">Pricing Settings</h1>
                        <p className="text-gray-500 text-sm">Manage base rates, surcharges, and commissions.</p>
                    </div>
                    <button
                        onClick={handleSave}
                        className="flex items-center justify-center gap-2 bg-[#110028] text-white px-6 py-3 rounded-xl font-bold hover:bg-gray-900 transition-colors shadow-lg"
                    >
                        <FaSave /> Save Changes
                    </button>
                </div>

                {/* Main Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                    {/* Standard Rates */}
                    <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100">
                        <h2 className="text-lg font-bold text-[#110028] mb-6 flex items-center gap-2">
                            <div className="w-8 h-8 rounded-full bg-blue-50 flex items-center justify-center text-[#5D7DF3]">
                                <FaPoundSign className="text-sm" />
                            </div>
                            Base Rates
                        </h2>

                        <div className="space-y-6">
                            <div>
                                <label className="block text-sm font-bold text-gray-700 mb-2">Base Fee (Starting Price)</label>
                                <div className="flex items-center w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 focus-within:border-[#5D7DF3] focus-within:ring-1 focus-within:ring-[#5D7DF3] transition-all">
                                    <span className="text-gray-400 font-bold mr-1">£</span>
                                    <input
                                        type="number"
                                        value={baseFee}
                                        onChange={(e) => setBaseFee(parseFloat(e.target.value))}
                                        className="w-full bg-transparent border-none text-[#110028] font-bold focus:outline-none p-0 placeholder-gray-400"
                                    />
                                </div>
                                <p className="text-xs text-gray-400 mt-2">Fixed fee applied to every job.</p>
                            </div>

                            <div>
                                <label className="block text-sm font-bold text-gray-700 mb-2">Per-Mile Rate</label>
                                <div className="flex items-center w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 focus-within:border-[#5D7DF3] focus-within:ring-1 focus-within:ring-[#5D7DF3] transition-all">
                                    <span className="text-gray-400 font-bold mr-1">£</span>
                                    <input
                                        type="number"
                                        value={perMileRate}
                                        onChange={(e) => setPerMileRate(parseFloat(e.target.value))}
                                        className="w-full bg-transparent border-none text-[#110028] font-bold focus:outline-none p-0 placeholder-gray-400"
                                    />
                                </div>
                                <p className="text-xs text-gray-400 mt-2">Charged for every mile of distance.</p>
                            </div>
                        </div>
                    </div>

                    {/* Commission */}
                    <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100">
                        <h2 className="text-lg font-bold text-[#110028] mb-6 flex items-center gap-2">
                            <div className="w-8 h-8 rounded-full bg-green-50 flex items-center justify-center text-green-600">
                                <FaPercent className="text-xs" />
                            </div>
                            Commission
                        </h2>

                        <div>
                            <label className="block text-sm font-bold text-gray-700 mb-2">Platform Commission</label>
                            <div className="relative">
                                <input
                                    type="number"
                                    value={commissionRate}
                                    onChange={(e) => setCommissionRate(parseFloat(e.target.value))}
                                    className="w-full bg-gray-50 border border-gray-200 rounded-xl py-3 pl-4 pr-10 font-bold text-[#110028] focus:outline-none focus:border-[#5D7DF3]"
                                />
                                <span className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 font-bold">%</span>
                            </div>
                            <p className="text-xs text-gray-400 mt-2">
                                Percentage deducted from the total job value before driver payout.
                            </p>
                        </div>

                        {/* Return Load Discount */}
                        <div className="mt-8 pt-8 border-t border-gray-100">
                            <div className="flex items-center justify-between mb-4">
                                <label className="text-sm font-bold text-gray-700">Return-Load Discount</label>
                                <button
                                    onClick={() => setReturnLoadDiscountEnabled(!returnLoadDiscountEnabled)}
                                    className={`w-12 h-6 rounded-full p-1 transition-colors ${returnLoadDiscountEnabled ? 'bg-[#5D7DF3]' : 'bg-gray-200'}`}
                                >
                                    <div className={`w-4 h-4 bg-white rounded-full transition-transform ${returnLoadDiscountEnabled ? 'translate-x-6' : 'translate-x-0'}`} />
                                </button>
                            </div>

                            <div className={`transition-opacity ${returnLoadDiscountEnabled ? 'opacity-100' : 'opacity-40 pointer-events-none'}`}>
                                <div className="relative">
                                    <input
                                        type="number"
                                        value={returnLoadDiscountPercent}
                                        onChange={(e) => setReturnLoadDiscountPercent(parseFloat(e.target.value))}
                                        className="w-full bg-gray-50 border border-gray-200 rounded-xl py-3 pl-4 pr-10 font-bold text-[#110028] focus:outline-none focus:border-[#5D7DF3]"
                                    />
                                    <span className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 font-bold">% OFF</span>
                                </div>
                                <p className="text-xs text-gray-400 mt-2">Discount offered to customers for flexible return trips.</p>
                            </div>
                        </div>
                    </div>

                    {/* Surcharges */}
                    <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 md:col-span-2">
                        <h2 className="text-lg font-bold text-[#110028] mb-6 flex items-center gap-2">
                            <div className="w-8 h-8 rounded-full bg-orange-50 flex items-center justify-center text-orange-600">
                                <FaClock className="text-sm" />
                            </div>
                            Surcharges & Extras
                        </h2>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            {/* Out of Hours */}
                            <div className="p-5 bg-gray-50 rounded-2xl border border-gray-100 flex flex-col justify-between h-full">
                                <div>
                                    <div className="flex items-start justify-between mb-4">
                                        <div className="flex gap-4">
                                            <div className="w-10 h-10 bg-white rounded-xl shadow-sm flex items-center justify-center text-gray-700 shrink-0">
                                                <FaClock />
                                            </div>
                                            <div>
                                                <p className="font-bold text-[#110028] text-lg leading-tight">Out of Hours</p>
                                                <p className="text-xs text-gray-500 mt-1">8pm - 6am</p>
                                            </div>
                                        </div>
                                        <button
                                            onClick={() => setOutOfHoursEnabled(!outOfHoursEnabled)}
                                            className={`shrink-0 w-12 h-6 rounded-full p-1 transition-colors ${outOfHoursEnabled ? 'bg-[#5D7DF3]' : 'bg-gray-200'}`}
                                        >
                                            <div className={`w-4 h-4 bg-white rounded-full transition-transform shadow-sm ${outOfHoursEnabled ? 'translate-x-6' : 'translate-x-0'}`} />
                                        </button>
                                    </div>
                                </div>
                                <div className={`relative mt-2 ${outOfHoursEnabled ? '' : 'opacity-40 pointer-events-none'}`}>
                                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 font-bold">+ £</span>
                                    <input
                                        type="number"
                                        value={outOfHoursFee}
                                        onChange={(e) => setOutOfHoursFee(parseFloat(e.target.value))}
                                        className="w-full bg-white border border-gray-200 rounded-xl py-3 pl-10 pr-4 font-bold text-[#110028] focus:outline-none focus:border-[#5D7DF3]"
                                    />
                                </div>
                            </div>

                            {/* Severe Weather */}
                            <div className="p-5 bg-gray-50 rounded-2xl border border-gray-100 flex flex-col justify-between h-full">
                                <div>
                                    <div className="flex items-start justify-between mb-4">
                                        <div className="flex gap-4">
                                            <div className="w-10 h-10 bg-white rounded-xl shadow-sm flex items-center justify-center text-blue-400 shrink-0">
                                                <FaSnowflake />
                                            </div>
                                            <div>
                                                <p className="font-bold text-[#110028] text-lg leading-tight">Severe Weather</p>
                                                <p className="text-xs text-gray-500 mt-1">Snow, Ice, Flood</p>
                                            </div>
                                        </div>
                                        <button
                                            onClick={() => setSevereWeatherEnabled(!severeWeatherEnabled)}
                                            className={`shrink-0 w-12 h-6 rounded-full p-1 transition-colors ${severeWeatherEnabled ? 'bg-[#5D7DF3]' : 'bg-gray-200'}`}
                                        >
                                            <div className={`w-4 h-4 bg-white rounded-full transition-transform shadow-sm ${severeWeatherEnabled ? 'translate-x-6' : 'translate-x-0'}`} />
                                        </button>
                                    </div>
                                </div>
                                <div className={`relative mt-2 ${severeWeatherEnabled ? '' : 'opacity-40 pointer-events-none'}`}>
                                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 font-bold">+ £</span>
                                    <input
                                        type="number"
                                        value={severeWeatherFee}
                                        onChange={(e) => setSevereWeatherFee(parseFloat(e.target.value))}
                                        className="w-full bg-white border border-gray-200 rounded-xl py-3 pl-10 pr-4 font-bold text-[#110028] focus:outline-none focus:border-[#5D7DF3]"
                                    />
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Add-ons Management */}
                    <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 md:col-span-2">
                        <h2 className="text-lg font-bold text-[#110028] mb-6 flex items-center gap-2">
                            <div className="w-8 h-8 rounded-full bg-purple-50 flex items-center justify-center text-purple-600">
                                <FaPlus className="text-xs" />
                            </div>
                            Add-on Services
                        </h2>

                        <div className="overflow-x-auto">
                            <table className="w-full text-left text-sm">
                                <thead className="bg-gray-50 text-gray-500 font-bold border-y border-gray-100">
                                    <tr>
                                        <th className="py-3 px-4 rounded-l-lg">Service Name</th>
                                        <th className="py-3 px-4">Extra Price</th>
                                        <th className="py-3 px-4 rounded-r-lg text-right">Actions</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-50">
                                    {addOns.map((addon) => (
                                        <tr key={addon.id} className="hover:bg-gray-50/50">
                                            <td className="py-3 px-4 font-bold text-[#110028]">{addon.name}</td>
                                            <td className="py-3 px-4 text-gray-600">£{addon.price.toFixed(2)}</td>
                                            <td className="py-3 px-4 text-right">
                                                <button
                                                    onClick={() => handleRemoveAddOn(addon.id)}
                                                    className="w-8 h-8 bg-red-50 text-red-500 rounded-lg inline-flex items-center justify-center hover:bg-red-100 transition-colors"
                                                >
                                                    <FaTrash className="text-xs" />
                                                </button>
                                            </td>
                                        </tr>
                                    ))}
                                    {/* Add New Row */}
                                    <tr className="bg-gray-50/30">
                                        <td className="py-3 px-4">
                                            <input
                                                type="text"
                                                placeholder="e.g. Storage Fee"
                                                value={newAddOnName}
                                                onChange={(e) => setNewAddOnName(e.target.value)}
                                                className="w-full bg-white border border-gray-200 rounded-lg px-3 py-2 text-xs focus:border-[#5D7DF3] focus:outline-none"
                                            />
                                        </td>
                                        <td className="py-3 px-4">
                                            <div className="relative">
                                                <span className="absolute left-2 top-1/2 -translate-y-1/2 text-gray-400 text-xs">£</span>
                                                <input
                                                    type="number"
                                                    placeholder="0.00"
                                                    value={newAddOnPrice}
                                                    onChange={(e) => setNewAddOnPrice(e.target.value)}
                                                    className="w-full bg-white border border-gray-200 rounded-lg px-3 py-2 pl-5 text-xs focus:border-[#5D7DF3] focus:outline-none"
                                                />
                                            </div>
                                        </td>
                                        <td className="py-3 px-4 text-right">
                                            <button
                                                onClick={handleAddAddOn}
                                                disabled={!newAddOnName || !newAddOnPrice}
                                                className="px-4 py-2 bg-[#110028] text-white rounded-lg text-xs font-bold hover:bg-gray-900 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                                            >
                                                Add Service
                                            </button>
                                        </td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
}

/* 
    --- BACKEND IMPLEMENTATION PLAN ---

    1. Schema Update (Settings Model):
       Create a new 'Settings' or 'PricingConfig' collection in MongoDB.
       It should be a SINGLE document (singleton pattern) that stores global configuration.
       
       Schema structure example:
       {
         baseFee: Number,
         perMileRate: Number,
         commissionRate: Number,
         surcharges: {
           outOfHours: { enabled: Boolean, fee: Number },
           severeWeather: { enabled: Boolean, fee: Number }
         },
         discounts: {
           returnLoad: { enabled: Boolean, percent: Number }
         },
         addOns: [
           { id: String, name: String, price: Number }
         ]
       }

    2. API Endpoints:
       GET /api/admin/pricing - Fetches the current configuration.
       PUT /api/admin/pricing - Updates the configuration (protected route, Admin only).

    3. Integration Points:
       - Customer Booking Estimate: When calculating price, fetch these settings first instead of using hardcoded constants.
       - Job Creation: Apply active surcharges (based on time or manual admin toggle) to the final job price.
       - Driver Payout: Use the 'commissionRate' from these settings to calculate platform fee dynamically.
*/
