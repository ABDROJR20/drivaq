import { FaStar, FaMapMarkerAlt } from "react-icons/fa";

interface RecentRidesProps {
    jobs: any[];
}

const getStatusColor = (status: string) => {
    switch (status) {
        case "ACCEPTED":
        case "Accepted":
            return "bg-[#110028]";
        case "IN_PROGRESS":
        case "In progress":
            return "bg-[#5D7DF3]";
        case "COMPLETED":
        case "Completed":
            return "bg-green-600";
        case "AVAILABLE":
        case "Available":
            return "bg-gray-400";
        default:
            return "bg-gray-500";
    }
};

export default function RecentRides({ jobs = [] }: RecentRidesProps) {

    return (
        <div className="bg-white dark:bg-[#1e1e1e] p-6 rounded-[32px] shadow-sm border border-[#003A86] dark:border-gray-700 h-full flex flex-col transition-colors">
            <h2 className="text-3xl font-bold text-black dark:text-white mb-6">Recent Jobs</h2>

            <div className="flex-1 overflow-y-auto space-y-4 pr-1 custom-scrollbar">
                {jobs.length === 0 ? (
                    <p className="text-gray-500 dark:text-gray-400 text-center py-4">No recent rides found.</p>
                ) : (
                    jobs.map((job) => (
                        <div key={job._id} className="bg-white dark:bg-[#2a2a2a] border border-[#003A86] dark:border-gray-600 rounded-2xl p-4 sm:p-5 hover:bg-blue-50/50 dark:hover:bg-gray-700 transition-colors overflow-hidden">
                            {/* Top Row: Title + Status and Price */}
                            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start mb-2 gap-2">
                                <div className="flex flex-col gap-1 min-w-0">
                                    <h3 className="font-bold text-lg text-[#110028] dark:text-white truncate" title={job.title}>{job.title || "Recovery Job"}</h3>
                                    <span className={`${getStatusColor(job.status)} text-white text-[10px] font-medium px-2 py-0.5 rounded-full w-fit`}>
                                        {job.status}
                                    </span>
                                </div>
                                <span className="font-bold text-[#110028] dark:text-white text-lg sm:text-right">£{job.price}</span>
                            </div>

                            {/* Middle Row: Address and Rating */}
                            <div className="flex justify-between items-center mb-2 gap-2">
                                <div className="flex items-center gap-1.5 text-gray-400 text-xs min-w-0 flex-1">
                                    <FaMapMarkerAlt className="text-gray-400 text-[10px] shrink-0" />
                                    <span className="truncate" title={`${job.pickup} -> ${job.dropoff}`}>
                                        {job.pickup ? `${job.pickup.split(',')[0]}` : "Unknown"}
                                    </span>
                                </div>
                                <div className="flex items-center gap-1 text-yellow-500 text-xs shrink-0">
                                    <FaStar />
                                    <span className="text-yellow-500 font-bold">{job.rating || "5.0"}</span>
                                </div>
                            </div>

                            {/* Bottom Row: Details and Action */}
                            <div className="flex justify-between items-center pl-4 mt-2">
                                <p className="text-xs text-gray-400">
                                    {job.distance || "0 miles"} • {job.vehicleType || "Vehicle"}
                                </p>
                                {(job.status === 'ACCEPTED' || job.status === 'EN_ROUTE' || job.status === 'ARRIVED' || job.status === 'IN_PROGRESS') && (
                                    <a
                                        href={`/customer/track/${job._id}`}
                                        className="bg-[#5D7DF3] text-white text-[10px] font-bold px-3 py-1.5 rounded-lg hover:bg-blue-600 transition-colors flex items-center gap-1.5 shadow-md shadow-blue-500/10"
                                    >
                                        <div className="w-1.5 h-1.5 bg-white rounded-full animate-pulse"></div>
                                        Track Live
                                    </a>
                                )}
                            </div>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
}
