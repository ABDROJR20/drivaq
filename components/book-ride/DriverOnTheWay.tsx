import Image from "next/image";
import { FaStar, FaClock } from "react-icons/fa";

interface DriverOnTheWayProps {
    driver: any;
    pickup: string;
    dropoff: string;
    fare: string;
}

export default function DriverOnTheWay({ driver, pickup, dropoff, fare }: DriverOnTheWayProps) {
    if (!driver) return null;

    return (
        <div className="flex flex-col h-full">
            <div className="mb-8">
                <h1 className="text-4xl font-bold text-[#110028] mb-2">Your Driver is on the way</h1>
                <p className="text-[#110028] font-medium text-sm">Arriving in 8:00 minutes</p>
            </div>

            <div className="flex-1 flex justify-center items-start">
                <div className="bg-[#E0E7FF] border border-[#5D7DF3] rounded-3xl p-8 w-full max-w-2xl relative overflow-hidden">
                    <div className="flex flex-col items-center mb-8">
                        <div className="w-20 h-20 rounded-full overflow-hidden relative mb-3">
                            <Image
                                src={driver.image}
                                alt={driver.name}
                                fill
                                className="object-cover"
                            />
                        </div>
                        <h2 className="text-2xl font-bold text-[#110028] mb-1">{driver.name}</h2>
                        <div className="flex items-center gap-1 text-yellow-400 font-bold text-sm">
                            <FaStar />
                            <span className="text-[#110028]">{driver.rating}</span>
                        </div>
                    </div>

                    <div className="space-y-4 mb-8 max-w-md mx-auto w-full">
                        <button className="w-full py-4 rounded-xl bg-[#5D7DF3] text-white font-bold text-lg hover:bg-blue-600 transition-colors shadow-lg shadow-blue-500/20">
                            Call Driver
                        </button>
                        <div className="w-full py-4 rounded-xl bg-[#E0E7FF] border border-[#5D7DF3] text-[#110028] font-bold text-lg text-center">
                            {driver.phone}
                        </div>
                    </div>

                    <div className="space-y-6 mb-8 max-w-md mx-auto w-full">
                        <div>
                            <p className="text-lg font-bold text-[#110028] mb-1">Pickup</p>
                            <p className="text-gray-600 font-medium">{pickup}</p>
                        </div>
                        <div>
                            <p className="text-lg font-bold text-[#110028] mb-1">Dropoff</p>
                            <p className="text-gray-600 font-medium">{dropoff}</p>
                        </div>
                    </div>

                    <div className="max-w-md mx-auto w-full mb-6">
                        <div className="flex items-center gap-2 text-red-500 font-bold text-sm mb-4">
                            <FaClock />
                            <span>Est. arrival 8 min</span>
                        </div>
                    </div>

                    <div className="bg-black text-white rounded-2xl p-6 flex justify-between items-center max-w-md mx-auto w-full">
                        <span className="text-sm font-medium text-gray-300">Estimated Fare</span>
                        <span className="text-3xl font-bold">£{fare}</span>
                    </div>
                </div>
            </div>
        </div>
    );
}
