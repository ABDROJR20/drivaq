import { FaStar } from "react-icons/fa";

const rides = [
    {
        id: 1,
        from: "Downtown to Airport",
        status: "In progress",
        address: "123 Main St, Downtown -> International Airport",
        details: "12 miles • Passenger John D.",
        price: "£24.50",
        rating: 4.9
    },
    {
        id: 2,
        from: "Downtown to Airport",
        status: "Accepted",
        address: "123 Main St, Downtown -> International Airport",
        details: "12 miles • Passenger John D.",
        price: "£24.50",
        rating: 4.9
    },
    {
        id: 3,
        from: "Downtown to Airport",
        status: "In progress",
        address: "123 Main St, Downtown -> International Airport",
        details: "12 miles • Passenger John D.",
        price: "£24.50",
        rating: 4.9
    },
    {
        id: 4,
        from: "Downtown to Airport",
        status: "Accepted",
        address: "123 Main St, Downtown -> International Airport",
        details: "12 miles • Passenger John D.",
        price: "£24.50",
        rating: 4.9
    },
    {
        id: 5,
        from: "Downtown to Airport",
        status: "In progress",
        address: "123 Main St, Downtown -> International Airport",
        details: "12 miles • Passenger John D.",
        price: "£24.50",
        rating: 4.9
    }
];

const getStatusColor = (status: string) => {
    switch (status) {
        case "In progress":
            return "bg-[#00C853]"; // Bright green
        case "Accepted":
            return "bg-[#110028]"; // Dark blue/black
        default:
            return "bg-gray-500";
    }
};

export default function RecentRides() {
    return (
        <div className="bg-white p-8 rounded-3xl shadow-sm border border-blue-100 h-full flex flex-col">
            <h2 className="text-2xl font-bold text-[#110028] mb-6">Recent Rides</h2>

            <div className="flex-1 overflow-y-auto space-y-4 pr-2">
                {rides.map((ride) => (
                    <div key={ride.id} className="border border-gray-200 rounded-xl p-4 flex justify-between items-center hover:border-blue-300 transition-colors">
                        <div>
                            <div className="flex items-center gap-2 mb-1">
                                <h3 className="font-bold text-[#110028]">{ride.from}</h3>
                                <span className={`${getStatusColor(ride.status)} text-white text-[10px] px-2 py-0.5 rounded-full`}>
                                    {ride.status}
                                </span>
                            </div>
                            <p className="text-xs text-gray-400 mb-1">{ride.address}</p>
                            <p className="text-xs text-gray-400">{ride.details}</p>
                        </div>
                        <div className="text-right">
                            <p className="font-bold text-green-600 text-lg">{ride.price}</p>
                            <div className="flex items-center justify-end gap-1 text-yellow-400 text-xs mt-1">
                                <FaStar />
                                <span className="text-gray-600 font-medium">{ride.rating}</span>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
