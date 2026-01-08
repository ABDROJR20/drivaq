
"use client";

import { useState, useEffect } from "react";
import { toast } from "react-hot-toast";
import { Switch } from "@headlessui/react";
import { FaClock, FaSave, FaTrash } from "react-icons/fa";

// Custom Switch Component using Headless UI for accessibility
function ToggleSwitch({ enabled, onChange }: { enabled: boolean; onChange: (val: boolean) => void }) {
    return (
        <Switch
            checked={enabled}
            onChange={onChange}
            className={`relative inline-flex h-6 w-11 items-center rounded-full cursor-pointer transition-colors focus:outline-none focus:ring-2 focus:ring-[#5D7DF3] focus:ring-offset-2 ${enabled ? 'bg-[#5D7DF3]' : 'bg-gray-200'}`}
        >
            <span
                className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${enabled ? 'translate-x-6' : 'translate-x-1'}`}
            />
        </Switch>
    );
}

export default function PricingSettingsPage() {
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);

    // Initial state matching the schema
    const [settings, setSettings] = useState({
        basePrice: 45,
        pricePerMile: 2.50,
        commissionPercentage: 15,
        returnLoadDiscountEnabled: true,
        returnLoadDiscountPercentage: 20,
        outOfHoursEnabled: true,
        outOfHoursPrice: 40,
        severeWeatherEnabled: false,
        severeWeatherPrice: 30,
        // Add-ons
        winch: 50,
        specLift: 50,
        noKeys: 30,
        nonRolling: 30,
        motorway: 40,
    });

    useEffect(() => {
        const fetchSettings = async () => {
            try {
                const res = await fetch("/api/admin/pricing");
                if (res.ok) {
                    const data = await res.json();

                    // Map legacy fields if necessary or just merge
                    // Older 'outOfHours' number field might conflict with new boolean/price structure if not handled.
                    // Ideally the API returns the new structure. 
                    // To be safe, we merge carefully.
                    setSettings(prev => ({
                        ...prev,
                        ...data,
                        // handle potential legacy 'outOfHours' if it comes as just number
                        outOfHoursPrice: (typeof data.outOfHours === 'number') ? data.outOfHours : (data.outOfHoursPrice || prev.outOfHoursPrice)
                    }));
                }
            } catch (error) {
                console.error(error);
                toast.error("Failed to load pricing settings");
            } finally {
                setLoading(false);
            }
        };
        fetchSettings();
    }, []);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setSettings(prev => ({
            ...prev,
            [name]: parseFloat(value) || 0
        }));
    };

    const handleToggle = (name: string, value: boolean) => {
        setSettings(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSave = async () => {
        setSaving(true);
        try {
            const res = await fetch("/api/admin/pricing", {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(settings)
            });

            if (res.ok) {
                toast.success("Pricing settings updated successfully");
            } else {
                toast.error("Failed to update settings");
            }
        } catch (error) {
            console.error(error);
            toast.error("An error occurred");
        } finally {
            setSaving(false);
        }
    };

    if (loading) {
        return <div className="p-8 text-center text-gray-500">Loading settings...</div>;
    }

    // Helper for add-on rows to keep code clean
    const renderAddonRow = (label: string, fieldName: keyof typeof settings) => (
        <div className="flex items-center justify-between p-4 border-b border-gray-50 last:border-0 hover:bg-gray-50 transition-colors">
            <span className="font-bold text-[#110028]">{label}</span>
            <div className="flex items-center gap-4">
                <div className="relative w-32">
                    <div className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">£</div>
                    <input
                        type="number"
                        name={fieldName}
                        value={settings[fieldName] as number}
                        onChange={handleChange}
                        className="w-full bg-white border border-gray-200 rounded-lg pl-6 pr-3 py-2 text-sm font-semibold text-right focus:outline-none focus:border-[#5D7DF3]"
                    />
                </div>
                {/* Delete button (Visual only for fixed core services, or disable) */}
                <button className="w-8 h-8 flex items-center justify-center rounded-lg bg-red-50 text-red-500 opacity-50 cursor-not-allowed" title="Core service cannot be deleted">
                    <FaTrash size={12} />
                </button>
            </div>
        </div>
    );

    return (
        <div className="max-w-[1200px] mx-auto space-y-8 pb-12 font-sans">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-[#110028]">Pricing Settings</h1>
                    <p className="text-gray-500 mt-1">Manage base rates, surcharges, and commissions.</p>
                </div>
                <button
                    onClick={handleSave}
                    disabled={saving}
                    className="flex items-center gap-2 bg-[#110028] text-white font-bold py-3 px-6 rounded-xl hover:bg-black transition-all shadow-lg active:scale-95 disabled:opacity-70 disabled:cursor-not-allowed"
                >
                    {saving ? (
                        <>
                            <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                            <span>Saving...</span>
                        </>
                    ) : (
                        <>
                            <FaSave />
                            <span>Save Changes</span>
                        </>
                    )}
                </button>
            </div>

            {/* Row 1: Base Rates & Commission */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

                {/* Base Rates Card */}
                <div className="bg-white rounded-[24px] p-8 shadow-sm">
                    <div className="flex items-center gap-3 mb-6">
                        <div className="w-8 h-8 rounded-lg bg-blue-50 flex items-center justify-center text-[#5D7DF3] font-bold">£</div>
                        <h2 className="text-xl font-bold text-[#110028]">Base Rates</h2>
                    </div>

                    <div className="space-y-6">
                        <div>
                            <label className="block text-sm font-bold text-[#110028] mb-2">Base Fee (Starting Price)</label>
                            <div className="relative">
                                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 font-bold">£</span>
                                <input
                                    type="number"
                                    name="basePrice"
                                    value={settings.basePrice}
                                    onChange={handleChange}
                                    className="w-full bg-[#f8f9fc] border border-gray-100 rounded-xl pl-8 pr-4 py-3 text-[#110028] font-bold focus:outline-none focus:ring-2 focus:ring-[#5D7DF3] transition-all"
                                />
                            </div>
                            <p className="text-xs text-gray-400 mt-2">Fixed fee applied to every job.</p>
                        </div>

                        <div>
                            <label className="block text-sm font-bold text-[#110028] mb-2">Per-Mile Rate</label>
                            <div className="relative">
                                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 font-bold">£</span>
                                <input
                                    type="number"
                                    name="pricePerMile"
                                    value={settings.pricePerMile}
                                    onChange={handleChange}
                                    step="0.10"
                                    className="w-full bg-[#f8f9fc] border border-gray-100 rounded-xl pl-8 pr-4 py-3 text-[#110028] font-bold focus:outline-none focus:ring-2 focus:ring-[#5D7DF3] transition-all"
                                />
                            </div>
                            <p className="text-xs text-gray-400 mt-2">Charged for every mile of distance.</p>
                        </div>
                    </div>
                </div>

                {/* Commission Card */}
                <div className="bg-white rounded-[24px] p-8 shadow-sm">
                    <div className="flex items-center gap-3 mb-6">
                        <div className="w-8 h-8 rounded-lg bg-green-50 flex items-center justify-center text-green-600 font-bold">%</div>
                        <h2 className="text-xl font-bold text-[#110028]">Commission</h2>
                    </div>

                    <div className="space-y-6">
                        <div>
                            <label className="block text-sm font-bold text-[#110028] mb-2">Platform Commission</label>
                            <div className="flex items-center bg-[#f8f9fc] border border-gray-100 rounded-xl px-4 py-3 focus-within:ring-2 focus-within:ring-[#5D7DF3] transition-all">
                                <input
                                    type="number"
                                    name="commissionPercentage"
                                    value={settings.commissionPercentage}
                                    onChange={handleChange}
                                    className="flex-1 bg-transparent text-[#110028] font-bold focus:outline-none"
                                />
                                <span className="text-gray-400 font-bold ml-2">%</span>
                            </div>
                            <p className="text-xs text-gray-400 mt-2">Percentage deducted from the total job value before driver payout.</p>
                        </div>

                        <div className="pt-4 border-t border-gray-100">
                            <div className="flex items-center justify-between mb-2">
                                <label className="block text-sm font-bold text-[#110028]">Return-Load Discount</label>
                                <ToggleSwitch
                                    enabled={settings.returnLoadDiscountEnabled}
                                    onChange={(val) => handleToggle('returnLoadDiscountEnabled', val)}
                                />
                            </div>
                            <div className={`flex items-center bg-[#f8f9fc] border border-gray-100 rounded-xl px-4 py-3 focus-within:ring-2 focus-within:ring-[#5D7DF3] transition-all ${settings.returnLoadDiscountEnabled ? 'opacity-100' : 'opacity-50 pointer-events-none'}`}>
                                <input
                                    type="number"
                                    name="returnLoadDiscountPercentage"
                                    value={settings.returnLoadDiscountPercentage}
                                    onChange={handleChange}
                                    className="flex-1 bg-transparent text-[#110028] font-bold focus:outline-none"
                                />
                                <span className="text-gray-400 font-bold ml-2">% OFF</span>
                            </div>
                            <p className="text-xs text-gray-400 mt-2">Discount offered to customers for flexible return trips.</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Row 2: Surcharges */}
            <div className="bg-white rounded-[24px] p-8 shadow-sm">
                <div className="flex items-center gap-3 mb-6">
                    <div className="w-8 h-8 rounded-lg bg-orange-50 flex items-center justify-center text-orange-500 font-bold text-sm">L</div>
                    <h2 className="text-xl font-bold text-[#110028]">Surcharges & Extras</h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {/* Out of Hours */}
                    <div className="bg-[#f8f9fc] rounded-xl p-6 border border-gray-100">
                        <div className="flex items-center justify-between mb-4">
                            <div className="flex items-center gap-3">
                                <div className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center text-gray-600">
                                    <FaClock size={14} />
                                </div>
                                <div>
                                    <h3 className="font-bold text-[#110028]">Out of Hours</h3>
                                    <p className="text-xs text-gray-500">8pm - 6am</p>
                                </div>
                            </div>
                            <ToggleSwitch
                                enabled={settings.outOfHoursEnabled}
                                onChange={(val) => handleToggle('outOfHoursEnabled', val)}
                            />
                        </div>
                        <div className={`relative ${settings.outOfHoursEnabled ? 'opacity-100' : 'opacity-40 pointer-events-none'}`}>
                            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm font-bold">+ £</span>
                            <input
                                type="number"
                                name="outOfHoursPrice"
                                value={settings.outOfHoursPrice}
                                onChange={handleChange}
                                className="w-full bg-white border border-gray-200 rounded-lg pl-10 pr-4 py-3 text-[#110028] font-bold focus:outline-none focus:border-[#5D7DF3]"
                            />
                        </div>
                    </div>

                    {/* Severe Weather */}
                    <div className="bg-[#f8f9fc] rounded-xl p-6 border border-gray-100">
                        <div className="flex items-center justify-between mb-4">
                            <div className="flex items-center gap-3">
                                <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-500">
                                    <span className="text-lg">❄</span>
                                </div>
                                <div>
                                    <h3 className="font-bold text-[#110028]">Severe Weather</h3>
                                    <p className="text-xs text-gray-500">Snow, Ice, Flood</p>
                                </div>
                            </div>
                            <ToggleSwitch
                                enabled={settings.severeWeatherEnabled}
                                onChange={(val) => handleToggle('severeWeatherEnabled', val)}
                            />
                        </div>
                        <div className={`relative ${settings.severeWeatherEnabled ? 'opacity-100' : 'opacity-40 pointer-events-none'}`}>
                            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm font-bold">+ £</span>
                            <input
                                type="number"
                                name="severeWeatherPrice"
                                value={settings.severeWeatherPrice}
                                onChange={handleChange}
                                className="w-full bg-white border border-gray-200 rounded-lg pl-10 pr-4 py-3 text-[#110028] font-bold focus:outline-none focus:border-[#5D7DF3]"
                            />
                        </div>
                    </div>
                </div>
            </div>

            {/* Row 3: Add-on Services via List */}
            <div className="bg-white rounded-[24px] p-8 shadow-sm">
                <div className="flex items-center gap-3 mb-6">
                    <div className="w-8 h-8 rounded-lg bg-purple-50 flex items-center justify-center text-purple-600 font-bold">+</div>
                    <h2 className="text-xl font-bold text-[#110028]">Add-on Services</h2>
                </div>

                <div className="bg-[#f8f9fc] rounded-xl overflow-hidden border border-gray-100">
                    <div className="grid grid-cols-[1fr,150px,50px] gap-4 p-4 border-b border-gray-200 bg-gray-100/50 text-xs font-bold text-gray-500 uppercase tracking-wider">
                        <div>Service Name</div>
                        <div className="text-right pr-3">Extra Price</div>
                        <div className="text-center">Actions</div>
                    </div>

                    {/* Dynamic mapping of our known services */}
                    <div className="divide-y divide-gray-100">
                        {renderAddonRow("Winching", "winch")}
                        {renderAddonRow("Spec Lift / Underlift", "specLift")}
                        {renderAddonRow("No Keys (Keys Unavailable)", "noKeys")}
                        {renderAddonRow("Non-Rolling (Can't Roll)", "nonRolling")}
                        {renderAddonRow("Motorway Recovery", "motorway")}
                    </div>
                </div>

                {/* Fake add new for visual parity with design, disabled for now */}
                <div className="mt-4 flex gap-4">
                    <input type="text" disabled placeholder="e.g. Storage Fee" className="flex-1 bg-white border border-gray-200 rounded-xl px-4 py-3 text-sm" />
                    <input type="text" disabled placeholder="£ 0.00" className="w-32 bg-white border border-gray-200 rounded-xl px-4 py-3 text-sm" />
                    <button disabled className="bg-gray-400 text-white font-bold px-6 py-3 rounded-xl cursor-not-allowed">Add Service</button>
                </div>
                <p className="text-xs text-gray-400 mt-2 italic">* Adding new custom services is currently disabled to ensure compatibility with calculation logic.</p>
            </div>

        </div>
    );
}

