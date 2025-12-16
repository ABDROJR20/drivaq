import { FaStar, FaMapMarkerAlt } from "react-icons/fa";

const rides = [
    {
        id: 1,
        from: "Downtown to Airport",
        status: "Accepted",
        address: "123 Main St, Downtown -> International Airport",
        details: "12 miles • Passenger: John D.",
        price: "£24.50",
        rating: 4.9
    },
    {
        id: 2,
        from: "Downtown to Airport",
        status: "In progress",
        address: "123 Main St, Downtown -> International Airport",
        details: "12 miles • Passenger: John D.",
        price: "£24.50",
        rating: 4.9
    },
    {
        id: 3,
        from: "Downtown to Airport",
        status: "Accepted",
        address: "123 Main St, Downtown -> International Airport",
        details: "12 miles • Passenger: John D.",
        price: "£24.50",
        rating: 4.9
    },
    {
        id: 4,
        from: "Downtown to Airport",
        status: "In progress",
        address: "123 Main St, Downtown -> International Airport",
        details: "12 miles • Passenger: John D.",
        price: "£24.50",
        rating: 4.9
    },
    {
        id: 5,
        from: "Downtown to Airport",
        status: "Accepted",
        address: "123 Main St, Downtown -> International Airport",
        details: "12 miles • Passenger: John D.",
        price: "£24.50",
        rating: 4.9
    }
];

const getStatusColor = (status: string) => {
    switch (status) {
        case "Accepted":
            return "bg-[#110028]";
        case "In progress":
            return "bg-[#5D7DF3]";
        default:
            return "bg-gray-500";
    }
};

export default function RecentRides() {
    return (
        <div className="bg-white p-6 rounded-[32px] shadow-sm border border-[#003A86] h-full flex flex-col">
            <h2 className="text-3xl font-bold text-black mb-6">Recent Jobs</h2>

            <div className="flex-1 overflow-y-auto space-y-4 pr-1 custom-scrollbar">
                {rides.map((ride) => (
                    <div key={ride.id} className="bg-white border border-[#003A86] rounded-2xl p-5 hover:bg-blue-50/50 transition-colors">
                        {/* Top Row: Title + Status and Price */}
                        <div className="flex justify-between items-start mb-1">
                            <div className="flex items-center gap-3">
                                <h3 className="font-bold text-lg text-[#110028]">{ride.from}</h3>
                                <span className={`${getStatusColor(ride.status)} text-white text-[10px] font-medium px-2 py-0.5 rounded-full whitespace-nowrap`}>
                                    {ride.status}
                                </span>
                            </div>
                            <span className="font-bold text-[#110028] text-lg">{ride.price}</span>
                        </div>

                        {/* Middle Row: Address and Rating */}
                        <div className="flex justify-between items-start mb-1">
                            <div className="flex items-center gap-1.5 text-gray-400 text-xs">
                                <FaMapMarkerAlt className="text-gray-400 text-[10px]" />
                                <span>{ride.address}</span>
                            </div>
                            <div className="flex items-center gap-1 text-yellow-500 text-xs">
                                <FaStar />
                                <span className="text-yellow-500 font-bold">{ride.rating}</span>
                            </div>
                        </div>

                        {/* Bottom Row: Details */}
                        <p className="text-xs text-gray-400 pl-4">
                            {ride.details}
                        </p>
                    </div>
                ))}
            </div>
        </div>
    );
}
