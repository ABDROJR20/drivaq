import React from 'react';

interface RideCompletedProps {
    driverName: string;
    distance?: string;
    duration?: string;
    onLeaveReview: () => void;
    onDone: () => void;
}

export default function RideCompleted({
    driverName,
    distance = "12.5 miles",
    duration = "8min",
    onLeaveReview,
    onDone
}: RideCompletedProps) {
    return (
        <div className="flex flex-col h-full justify-center items-center">
            <div className="bg-[#E0E7FF] border border-[#5D7DF3] rounded-3xl p-8 md:p-12 w-full max-w-2xl text-center shadow-sm">
                <h1 className="text-4xl font-bold text-[#110028] mb-3">Ride Completed!</h1>
                <p className="text-gray-600 mb-12 font-medium">Your ride with {driverName} has ended safely</p>

                <div className="space-y-8 mb-12 max-w-md mx-auto">
                    <div className="flex justify-between items-center">
                        <span className="text-xl font-bold text-[#110028]">Distance</span>
                        <span className="text-xl font-medium text-gray-600">{distance}</span>
                    </div>
                    <div className="flex justify-between items-center">
                        <span className="text-xl font-bold text-[#110028]">Duration</span>
                        <span className="text-xl font-medium text-gray-600">{duration}</span>
                    </div>
                </div>

                <div className="space-y-4 max-w-md mx-auto">
                    <button
                        onClick={onLeaveReview}
                        className="w-full py-4 rounded-xl bg-[#5D7DF3] text-white font-bold text-lg hover:bg-blue-600 transition-colors shadow-lg shadow-blue-500/20"
                    >
                        Leave Review
                    </button>
                    <button
                        onClick={onDone}
                        className="w-full py-4 rounded-xl bg-transparent border border-[#5D7DF3] text-[#110028] font-bold text-lg hover:bg-blue-50 transition-colors"
                    >
                        Done
                    </button>
                </div>
            </div>
        </div>
    );
}
