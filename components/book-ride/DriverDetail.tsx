import Image from "next/image";
import { FaStar, FaPhoneAlt, FaTimes, FaEllipsisH, FaMapMarkerAlt } from "react-icons/fa";

interface DriverDetailProps {
    driver: any;
    onClose: () => void;
    onBook: () => void;
}

export default function DriverDetail({ driver, onClose, onBook }: DriverDetailProps) {
    if (!driver) return null;

    return (
        <div className="bg-[#E0E7FF] border border-[#5D7DF3] rounded-3xl p-6 md:p-8 h-full flex flex-col relative">

            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full overflow-hidden relative">
                        <Image
                            src={driver.image}
                            alt={driver.name}
                            fill
                            className="object-cover"
                        />
                    </div>
                    <h2 className="text-2xl font-bold text-[#110028]">{driver.name}</h2>
                </div>
                <div className="flex items-center justify-between w-full md:w-auto gap-4">
                    <button
                        onClick={onBook}
                        className="flex-1 md:flex-none bg-[#5D7DF3] text-white px-6 py-2 rounded-xl font-bold text-sm shadow-lg shadow-blue-500/20 hover:bg-blue-600 transition-colors"
                    >
                        Book This Driver
                    </button>
                    <button onClick={onClose} className="text-[#110028] hover:text-gray-600">
                        <div className="bg-black text-white rounded-full p-1">
                            <FaTimes size={12} />
                        </div>
                    </button>
                </div>
            </div>


            <div className="bg-white rounded-2xl p-6 mb-8 shadow-sm">
                <div className="flex justify-between items-start mb-4">
                    <div className="flex gap-4">
                        <div className="w-16 h-16 rounded-full overflow-hidden relative">
                            <Image
                                src={driver.image}
                                alt={driver.name}
                                fill
                                className="object-cover"
                            />
                        </div>
                        <div>
                            <h3 className="text-xl font-bold text-[#110028]">{driver.name}</h3>
                            <p className="text-gray-500 text-sm">experience 2 Years</p>
                        </div>
                    </div>
                    <div className="flex flex-col items-end gap-2">
                        <span className="bg-[#5D7DF3] text-white text-xs font-bold px-3 py-1 rounded-full whitespace-nowrap">
                            ● on the road
                        </span>
                        <div className="flex items-center gap-1 text-yellow-400 font-bold">
                            <FaStar />
                            <span className="text-[#110028]">4.8</span>
                        </div>
                    </div>
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                    <div className="flex flex-col md:flex-row items-start md:items-center gap-4 md:gap-12 w-full">
                        <div className="flex items-center justify-between md:justify-start gap-8 w-full md:w-auto">
                            <p className="text-sm font-bold text-[#110028]">Phone</p>
                            <p className="text-sm text-gray-600 font-medium">(+44) 767-8384</p>
                        </div>
                        <div className="flex items-center justify-between md:justify-end gap-8 w-full md:w-auto">
                            <p className="text-sm text-gray-500">Rent Per hour</p>
                            <p className="text-sm font-bold text-[#110028]">£20hr</p>
                        </div>
                    </div>
                </div>
            </div>


            <div className="flex-1 overflow-y-auto">
                <h3 className="text-2xl font-bold text-[#110028] mb-4">Reviews</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {[1, 2, 3, 4].map((review) => (
                        <div key={review} className="bg-white p-4 rounded-xl shadow-sm">
                            <div className="flex justify-between items-start mb-2">
                                <div className="flex items-center gap-2">
                                    <div className="w-8 h-8 rounded-full overflow-hidden relative">
                                        <Image
                                            src={driver.image}
                                            alt="Reviewer"
                                            fill
                                            className="object-cover"
                                        />
                                    </div>
                                    <span className="font-bold text-[#110028] text-sm">Michael Nguyen</span>
                                </div>
                                <button className="text-gray-400">
                                    <FaEllipsisH />
                                </button>
                            </div>

                            <div className="flex items-center gap-2 text-xs font-bold text-[#110028] mb-2">
                                <FaMapMarkerAlt />
                                <span>Uk</span>
                                <span>→</span>
                                <FaMapMarkerAlt />
                                <span>Uk</span>
                            </div>

                            <p className="text-xs text-gray-500 mb-2">It was a very good trip and I was satisfied with her driving</p>

                            <div className="flex text-yellow-400 text-xs">
                                {[1, 2, 3, 4, 5].map((star) => (
                                    <FaStar key={star} />
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
