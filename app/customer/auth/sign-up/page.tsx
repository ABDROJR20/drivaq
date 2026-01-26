"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";
import { toast } from "react-hot-toast";
import { FiEye, FiEyeOff, FiArrowLeft } from "react-icons/fi";


const countries = [
    { code: "+44", iso: "gb", name: "United Kingdom" },
    { code: "+1", iso: "us", name: "United States" },
    { code: "+92", iso: "pk", name: "Pakistan" },
    { code: "+91", iso: "in", name: "India" },
    { code: "+971", iso: "ae", name: "UAE" },
    { code: "+61", iso: "au", name: "Australia" },
    { code: "+81", iso: "jp", name: "Japan" },
    { code: "+49", iso: "de", name: "Germany" },
    { code: "+33", iso: "fr", name: "France" },
    { code: "+86", iso: "cn", name: "China" },
];

export default function SignUp() {
    const router = useRouter();
    // const [registrationType, setRegistrationType] = useState("");
    const [country, setCountry] = useState(countries[0]);
    const [isDropdownOpen, setIsDropdownOpen] = useState(false);
    const dropdownRef = useRef<HTMLDivElement>(null);
    const [phoneNumber, setPhoneNumber] = useState("");

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
                setIsDropdownOpen(false);
            }
        };

        document.addEventListener("mousedown", handleClickOutside);
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, []);
    const [formData, setFormData] = useState({
        name: "",
        lastName: "",
        email: "",
        password: "",
        confirmPassword: "",
    });
    const [loading, setLoading] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [termsAccepted, setTermsAccepted] = useState(false);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSignUp = async () => {
        const { name, lastName, email, password, confirmPassword } = formData;
        const fullPhoneNumber = `${country.code}${phoneNumber}`;

        if (!name || !lastName || !email || !phoneNumber || !password || !confirmPassword) {
            toast.error("Please fill in all fields");
            return;
        }

        if (!termsAccepted) {
            toast.error("You must agree to the Terms & Conditions to sign up");
            return;
        }

        const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
        if (!emailRegex.test(email)) {
            toast.error("Please enter a valid email address");
            return;
        }

        if (password !== confirmPassword) {
            toast.error("Passwords do not match");
            return;
        }

        setLoading(true);
        try {
            const res = await fetch("/api/auth/signup", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    name,
                    lastName,
                    email,
                    phone: fullPhoneNumber,
                    password,
                    role: "customer",
                }),
            });

            const data = await res.json();

            if (res.ok) {
                toast.success("Account created successfully!");
                router.push("/customer/auth/login");
            } else {
                toast.error(data.message || "Signup failed");
            }
        } catch (error) {
            toast.error("An error occurred. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen w-full relative flex items-center justify-center bg-[#110028] dark:bg-[#0a0a0a] overflow-x-hidden">
            {/* Back to Home - Positioned safely */}
            <Link href="/" className="group absolute top-6 left-6 z-50 p-3 rounded-full bg-black/20 hover:bg-black/40 backdrop-blur-md text-white transition-all border border-white/10 flex items-center gap-0 hover:gap-2">
                <FiArrowLeft size={20} />
                <span className="max-w-0 overflow-hidden group-hover:max-w-xs transition-all duration-300 ease-in-out whitespace-nowrap text-sm font-medium opacity-0 group-hover:opacity-100">Back to Home</span>
            </Link>

            {/* Theme Toggle - Top Right */}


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


            <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col-reverse md:flex-row items-center justify-between h-auto md:h-screen gap-6 md:gap-4 py-8 md:py-0">


                <div className="w-full md:w-5/12 flex flex-col justify-center p-4 h-auto md:h-full z-20 md:pt-20 lg:pt-0"> {/* Added pt for smaller desktop overlap safety */}
                    <div className="mb-4">
                        <h1 className="text-3xl md:text-4xl font-bold text-white mb-1 tracking-tight">Sign Up</h1>
                        <p className="text-gray-400 text-xs md:text-sm">Please fill up the form to register</p>
                    </div>

                    <form className="space-y-3 w-full max-w-md">

                        <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-1">
                                <label className="block text-xs font-medium text-gray-300">Full Name</label>
                                <input
                                    type="text"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    className="w-full px-0 py-1.5 bg-transparent border-b-2 border-blue-600/50 focus:border-blue-500 text-white outline-none transition-all text-sm dark-autofill"
                                />
                            </div>
                            <div className="space-y-1">
                                <label className="block text-xs font-medium text-gray-300">Last Name</label>
                                <input
                                    type="text"
                                    name="lastName"
                                    value={formData.lastName}
                                    onChange={handleChange}
                                    className="w-full px-0 py-1.5 bg-transparent border-b-2 border-blue-600/50 focus:border-blue-500 text-white outline-none transition-all text-sm dark-autofill"
                                />
                            </div>
                        </div>


                        <div className="space-y-1">
                            <label className="block text-xs font-medium text-gray-300">Email Address</label>
                            <input
                                type="email"
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                className="w-full px-0 py-1.5 bg-transparent border-b-2 border-blue-600/50 focus:border-blue-500 text-white outline-none transition-all text-sm dark-autofill"
                            />
                        </div>


                        <div className="space-y-1 relative">
                            <label className="block text-xs font-medium text-gray-300">Phone number</label>
                            <div className="flex items-center border-b-2 border-blue-600/50 focus-within:border-blue-500 transition-all pb-0.5">


                                <div className="relative" ref={dropdownRef}>
                                    <button
                                        type="button"
                                        onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                                        className="flex items-center gap-2 text-white pr-2 border-r border-gray-600 mr-2 hover:text-gray-200 transition-colors"
                                    >
                                        <div className="relative w-5 h-5 rounded-full overflow-hidden">
                                            <Image
                                                src={`https://flagcdn.com/w40/${country.iso}.png`}
                                                alt={country.name}
                                                fill
                                                className="object-cover"
                                            />
                                        </div>
                                        <span className="text-[10px] text-gray-400">▼</span>
                                        <span className="text-sm font-medium">{country.code}</span>
                                    </button>


                                    {isDropdownOpen && (
                                        <div className="absolute top-full left-0 mt-2 w-64 bg-[#0a0a20] dark:bg-[#1a1a1a] border border-blue-600/30 rounded-lg shadow-xl z-50 max-h-60 overflow-y-auto backdrop-blur-xl">
                                            {countries.map((c) => (
                                                <button
                                                    key={c.code}
                                                    type="button"
                                                    onClick={() => {
                                                        setCountry(c);
                                                        setIsDropdownOpen(false);
                                                    }}
                                                    className="w-full flex items-center gap-3 px-4 py-3 hover:bg-blue-600/20 text-left transition-colors border-b border-white/5 last:border-0"
                                                >
                                                    <div className="relative w-6 h-6 rounded-full overflow-hidden shrink-0">
                                                        <Image
                                                            src={`https://flagcdn.com/w40/${c.iso}.png`}
                                                            alt={c.name}
                                                            fill
                                                            className="object-cover"
                                                        />
                                                    </div>
                                                    <span className="text-gray-200 text-sm font-medium">{c.name}</span>
                                                    <span className="text-gray-400 text-xs ml-auto">{c.code}</span>
                                                </button>
                                            ))}
                                        </div>
                                    )}
                                </div>

                                <input
                                    type="tel"
                                    value={phoneNumber}
                                    onChange={(e) => {
                                        const re = /^[0-9\b]+$/;
                                        const val = e.target.value;
                                        if (val === '' || (re.test(val) && val.length <= 11)) {
                                            setPhoneNumber(val);
                                        }
                                    }}
                                    className="w-full px-0 py-1.5 bg-transparent outline-none text-white placeholder-gray-500 text-sm dark-autofill"
                                    placeholder="Enter phone number"
                                />
                            </div>
                        </div>


                        {/* <div className="space-y-1">
                            <label className="block text-xs font-medium text-gray-300">Select your registration type</label>
                            <select
                                className="w-full px-0 py-1.5 bg-transparent border-b-2 border-blue-600/50 focus:border-blue-500 text-white outline-none transition-all text-sm [&>option]:bg-[#110028]"
                                value={registrationType}
                                onChange={(e) => setRegistrationType(e.target.value)}
                            >
                                <option value="">Select Type</option>
                                <option value="driver">Driver</option>
                                <option value="rider">Rider</option>
                            </select>
                        </div> */}


                        <div className="space-y-1">
                            <label className="block text-xs font-medium text-gray-300">Password</label>
                            <div className="relative">
                                <input
                                    type={showPassword ? "text" : "password"}
                                    name="password"
                                    value={formData.password}
                                    onChange={handleChange}
                                    className="w-full px-0 py-1.5 bg-transparent border-b-2 border-blue-600/50 focus:border-blue-500 text-white outline-none transition-all text-sm pr-10 dark-autofill"
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute right-2 top-1.5 text-gray-400 hover:text-white transition-colors"
                                >
                                    {showPassword ? <FiEyeOff size={18} /> : <FiEye size={18} />}
                                </button>
                            </div>
                        </div>


                        <div className="space-y-1">
                            <label className="block text-xs font-medium text-gray-300">Confirm Password</label>
                            <div className="relative">
                                <input
                                    type={showConfirmPassword ? "text" : "password"}
                                    name="confirmPassword"
                                    value={formData.confirmPassword}
                                    onChange={handleChange}
                                    className="w-full px-0 py-1.5 bg-transparent border-b-2 border-blue-600/50 focus:border-blue-500 text-white outline-none transition-all text-sm pr-10 dark-autofill"
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                                    className="absolute right-2 top-1.5 text-gray-400 hover:text-white transition-colors"
                                >
                                    {showConfirmPassword ? <FiEyeOff size={18} /> : <FiEye size={18} />}
                                </button>
                            </div>
                        </div>


                        <div className="flex items-start gap-2 mt-1">
                            <input
                                type="checkbox"
                                className="mt-0.5 accent-blue-600"
                                checked={termsAccepted}
                                onChange={(e) => setTermsAccepted(e.target.checked)}
                            />
                            <p className="text-gray-400 text-[10px]">
                                I agree to the <Link href="/terms" className="text-blue-400 cursor-pointer hover:underline">Terms & Conditions</Link> and <Link href="/privacy-policy" className="text-blue-400 cursor-pointer hover:underline">Privacy Policy</Link>
                            </p>
                        </div>

                        <button
                            type="button"
                            onClick={handleSignUp}
                            disabled={loading}
                            className="w-full bg-[#5D7DF3] hover:bg-blue-600 text-white font-bold py-2.5 px-4 rounded-xl transition-all shadow-lg shadow-blue-600/20 mt-2 text-sm disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            {loading ? "Signing Up..." : "Sign Up"}
                        </button>

                        <div className="text-center mt-2">
                            <p className="text-gray-400 text-xs">
                                Already member? <Link href="/customer/auth/login" className="text-blue-400 hover:text-blue-300 font-medium">Login now</Link>
                            </p>
                        </div>
                    </form>
                </div>


                <div className="flex w-full md:w-6/12 h-[30vh] md:h-screen items-center justify-center relative shrink-0">
                    <div className="relative w-[90%] md:w-[85%] h-full md:h-[75vh]">
                        <Image
                            src="/Assets/customer new image.svg"
                            alt="Customer Experience"
                            fill
                            className="object-contain" // Contain ensures it fits well in 30vh
                            priority
                        />
                        {/* Logo positioned centered at the top, overlapping slightly */}
                        <div className="absolute top-2 md:top-44 lg:-top-6 left-1/2 transform -translate-x-1/2 z-30 w-32 md:w-48 h-12 md:h-16">
                            <Image
                                src="/Assets/Drivaq_Logo-White 1.png"
                                alt="Drivaq Logo"
                                fill
                                className="object-contain"
                            />
                        </div>
                    </div>
                </div>

            </div>
        </div>
    );
}
