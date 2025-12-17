import Image from 'next/image';
import Link from 'next/link';

export default function LoginPage() {
    return (
        <div className="min-h-screen w-full relative overflow-hidden flex items-center justify-center bg-[#110028]">

            <div className="absolute inset-0 z-0">
                <Image
                    src="/Assets/Background.png"
                    alt="Background"
                    fill
                    className="object-cover"
                    priority
                />
                <div className="absolute inset-0 bg-[#110028] opacity-20 mix-blend-multiply" />
            </div>


            <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col-reverse md:flex-row items-center justify-between h-full min-h-screen gap-10 py-10">


                <div className="w-full md:w-5/12 flex flex-col justify-center p-4 md:p-8">
                    <div className="mb-12">
                        <h1 className="text-5xl font-bold text-white mb-2 tracking-tight">Login</h1>
                    </div>

                    <form className="space-y-8 w-full max-w-md">
                        <div className="space-y-2 relative group">
                            <label htmlFor="email" className="block text-sm font-medium text-gray-300">Email Address</label>
                            <input
                                type="email"
                                id="email"
                                className="w-full px-0 py-3 bg-transparent border-b-2 border-blue-600/50 focus:border-blue-500 text-white placeholder-transparent outline-none transition-all"
                                placeholder="Enter your email"
                            />
                        </div>

                        <div className="space-y-2 relative group">
                            <label htmlFor="password" className="block text-sm font-medium text-gray-300">Password</label>
                            <input
                                type="password"
                                id="password"
                                className="w-full px-0 py-3 bg-transparent border-b-2 border-blue-600/50 focus:border-blue-500 text-white placeholder-transparent outline-none transition-all"
                                placeholder="Enter your password"
                            />
                            <div className="flex justify-end pt-2">
                                <Link href="/customer/auth/verify-email" className="text-xs font-medium text-blue-500 hover:text-blue-400 transition-colors">
                                    Forgot Password
                                </Link>
                            </div>
                        </div>

                        <Link href="/customer/dashboard">
                            <button
                                type="button"
                                className="w-full bg-[#5D7DF3] hover:bg-blue-600 text-white font-bold py-4 px-4 rounded-xl transition-all shadow-lg shadow-blue-600/20 mt-4"
                            >
                                Login
                            </button>
                        </Link>

                        <div className="text-center mt-6">
                            <p className="text-sm text-gray-400">
                                Don't have an account?{" "}
                                <Link href="/customer/auth/sign-up" className="text-blue-500 hover:text-blue-400 font-medium transition-colors">
                                    Sign Up
                                </Link>
                            </p>
                        </div>
                    </form>
                </div>


                <div className="w-full md:w-7/12 relative h-[40vh] md:h-[80vh] flex items-center justify-center">

                    <div className="absolute inset-0 flex items-center justify-center z-0">
                        <div className="relative w-full h-full max-w-2xl max-h-[700px]">
                            <Image
                                src="/Assets/gradient.png"
                                alt="Gradient"
                                fill
                                className="object-contain"
                            />
                        </div>
                    </div>



                    <div className="absolute top-[0%] left-1/2 transform -translate-x-1/2 z-20 w-48 h-14">
                        <Image
                            src="/Assets/Drivaq_Logo-White 1.png"
                            alt="Drivaq Logo"
                            fill
                            className="object-contain"
                        />
                    </div>


                    <div className="relative z-20 w-full h-full flex items-end justify-center pb-10">
                        <div className="relative w-[65%] h-[70%] -mr-20 mt-10 translate-y-10 md:mt-32 md:translate-y-24">
                            <Image
                                src="/Assets/nissan_juke.png"
                                alt="Nissan Juke"
                                fill
                                className="object-contain drop-shadow-2xl"
                                priority
                            />
                        </div>
                    </div>
                </div>

            </div>
        </div>
    );
}
