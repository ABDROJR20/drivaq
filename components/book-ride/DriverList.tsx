import Image from "next/image";
import { FaStar, FaPhoneAlt, FaMapMarkerAlt, FaCar, FaSearch, FaArrowRight, FaEllipsisH } from "react-icons/fa";

const drivers = [
    {
        id: 1,
        name: "Michael Nguyen",
        rating: 4.5,
        reviews: "2,256",
        car: "Pontiac - White - 586 SGX",
        phone: "+44 03001276",
        location: "UK",
        status: "On the way to destination",
        image: "https://i.pravatar.cc/150?img=11" // Placeholder
    },
    {
        id: 2,
        name: "Loki Bright",
        rating: 4.5,
        reviews: "2,256",
        car: "Pontiac - White - 586 SGX",
        phone: "+44 903001276",
        location: "UK",
        status: "On the way to destination",
        image: "https://i.pravatar.cc/150?img=12" // Placeholder
    },
    {
        id: 3,
        name: "Michael Nguyen",
        rating: 4.5,
        reviews: "2,256",
        car: "Pontiac - White - 586 SGX",
        phone: "+44 903001276",
        location: "UK",
        status: "On the way to destination",
        image: "https://i.pravatar.cc/150?img=13" // Placeholder
    },
    {
        id: 4,
        name: "Michael Nguyen",
        rating: 4.5,
        reviews: "2,256",
        car: "Pontiac - White - 586 SGX",
        phone: "0903001276",
        location: "Saigon",
        status: "On the way to destination",
        image: "https://i.pravatar.cc/150?img=14" // Placeholder
    }
];

interface DriverListProps {
    onSelectDriver?: (driver: any) => void;
    onAcceptDriver?: (driver: any) => void;
    selectedDriverId?: number | null;
}

export default function DriverList({ onSelectDriver, onAcceptDriver, selectedDriverId }: DriverListProps) {
    return (
        <div className={`flex flex-col h-full bg-[#E0E7FF] border border-[#5D7DF3] rounded-3xl p-6 md:p-8 ${selectedDriverId ? 'w-full' : 'w-full'}`}>
            <h1 className="text-3xl font-bold text-[#110028] mb-6">Drivers</h1>

            {/* Search Bar */}
            <div className="relative w-full mb-8">
                <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
                    <FaSearch />
                </div>
                <input
                    type="text"
                    placeholder="Search Driver"
                    className="w-full pl-10 pr-4 py-3 rounded-xl bg-white border-none focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm shadow-sm"
                />
            </div>

            {/* Drivers List */}
            <div className="space-y-4 overflow-y-auto pr-2 flex-1">
                {drivers.map((driver) => (
                    <div
                        key={driver.id}
                        className={`bg-white p-4 rounded-2xl shadow-sm flex flex-col transition-all ${selectedDriverId ? 'gap-3' : 'md:flex-row items-start md:items-center justify-between gap-6 p-6'}`}
                    >
                        <div className="flex items-start gap-4" onClick={() => onSelectDriver && onSelectDriver(driver)}>
                            {/* Driver Image & Rating */}
                            <div className="flex flex-col items-center gap-2 cursor-pointer">
                                <div className="w-16 h-16 rounded-full overflow-hidden relative">
                                    <Image
                                        src={driver.image}
                                        alt={driver.name}
                                        fill
                                        className="object-cover"
                                    />
                                </div>
                                <div className="flex items-center gap-1 text-xs font-bold text-[#110028]">
                                    <div className="flex text-yellow-400 text-[10px]">
                                        {[1, 2, 3, 4, 5].map((star) => (
                                            <FaStar key={star} />
                                        ))}
                                    </div>
                                </div>
                                <div className="text-[10px] font-medium text-gray-500">
                                    <span className="text-[#110028] font-bold">{driver.rating}</span> / {driver.reviews}
                                </div>
                            </div>

                            {/* Driver Details */}
                            <div className="space-y-1.5 pt-1 flex-1 cursor-pointer">
                                <div className="flex justify-between items-start">
                                    <h3 className="text-lg font-bold text-[#110028]">{driver.name}</h3>
                                    {selectedDriverId && (
                                        <div className="flex gap-2">
                                            <button className="text-gray-300 hover:text-gray-500">
                                                <FaEllipsisH />
                                            </button>
                                            <button
                                                onClick={(e) => {
                                                    e.stopPropagation();
                                                    onSelectDriver && onSelectDriver(driver);
                                                }}
                                                className="text-[#5D7DF3] hover:text-blue-700"
                                            >
                                                <FaArrowRight />
                                            </button>
                                        </div>
                                    )}
                                </div>

                                <div className="flex items-center gap-2 text-xs font-bold text-[#110028]">
                                    <FaCar />
                                    <span>{driver.car}</span>
                                </div>

                                <div className="flex items-center gap-2 text-xs font-bold text-[#110028]">
                                    <FaPhoneAlt />
                                    <span>{driver.phone}</span>
                                </div>

                                <div className="flex items-center gap-2 text-xs font-bold text-[#110028]">
                                    <FaMapMarkerAlt />
                                    <span>{driver.location}</span>
                                </div>

                                <div className="pt-2">
                                    <span className="bg-[#5D7DF3] text-white text-[10px] font-bold px-3 py-1.5 rounded-full">
                                        {driver.status}
                                    </span>
                                </div>
                            </div>
                        </div>

                        {/* Action Button (Only shown when NOT selected or in full view) */}
                        {!selectedDriverId && (
                            <button
                                onClick={(e) => {
                                    e.stopPropagation();
                                    onAcceptDriver && onAcceptDriver(driver);
                                }}
                                className="w-full md:w-32 py-2.5 rounded-xl bg-[#5D7DF3] text-white font-bold hover:bg-blue-600 transition-colors shadow-lg shadow-blue-500/20"
                            >
                                Accept
                            </button>
                        )}
                    </div>
                ))}
            </div>
        </div>
    );
}
