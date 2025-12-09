import React, { useState } from 'react';
import Image from 'next/image';
import { FaStar } from 'react-icons/fa';

interface RideReviewProps {
    driver: any;
    onSubmit: (rating: number, feedback: string) => void;
    onBookNext: () => void;
}

export default function RideReview({ driver, onSubmit, onBookNext }: RideReviewProps) {
    const [rating, setRating] = useState(0);
    const [feedback, setFeedback] = useState("");

    return (
        <div className="flex flex-col h-full justify-center items-center">
            <div className="bg-[#E0E7FF] border border-[#5D7DF3] rounded-3xl p-8 md:p-12 w-full max-w-2xl text-center shadow-sm relative">
                <h1 className="text-4xl font-bold text-[#110028] mb-3">How was your ride?</h1>
                <p className="text-gray-600 mb-8 font-medium">Help us improve by sharing your feedback</p>

                <div className="flex flex-col items-center mb-8">
                    <div className="w-20 h-20 rounded-full overflow-hidden relative mb-3">
                        <Image
                            src={driver.image}
                            alt={driver.name}
                            fill
                            className="object-cover"
                        />
                    </div>
                    <h2 className="text-2xl font-bold text-[#110028]">{driver.name}</h2>
                </div>

                <div className="bg-[#E0E7FF] border border-[#5D7DF3] rounded-2xl p-6 mb-6">
                    <p className="text-left text-[#110028] font-bold mb-4">Rate Your Ride</p>
                    <div className="flex justify-center gap-4">
                        {[1, 2, 3, 4, 5].map((star) => (
                            <button
                                key={star}
                                onClick={() => setRating(star)}
                                className="text-4xl focus:outline-none transition-transform hover:scale-110"
                            >
                                <FaStar className={star <= rating ? "text-yellow-400" : "text-gray-400"} />
                            </button>
                        ))}
                    </div>
                </div>

                <div className="mb-8 text-left">
                    <label className="block text-[#110028] font-bold mb-2">Additional Feedback (Optional)</label>
                    <textarea
                        value={feedback}
                        onChange={(e) => setFeedback(e.target.value)}
                        placeholder="Share detail about your ride details......"
                        className="w-full h-32 p-4 rounded-xl border border-[#5D7DF3] bg-[#E0E7FF] focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-700 placeholder-gray-400 resize-none"
                    />
                </div>

                <div className="space-y-4 max-w-md mx-auto">
                    <button
                        onClick={() => onSubmit(rating, feedback)}
                        className="w-full py-4 rounded-xl bg-[#5D7DF3] text-white font-bold text-lg hover:bg-blue-600 transition-colors shadow-lg shadow-blue-500/20"
                    >
                        Submit Review
                    </button>
                    <button
                        onClick={onBookNext}
                        className="w-full py-4 rounded-xl bg-[#E0E7FF] border border-[#5D7DF3] text-[#110028] font-bold text-lg hover:bg-blue-50 transition-colors"
                    >
                        Book your next ride
                    </button>
                </div>
            </div>
        </div>
    );
}
