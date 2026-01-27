"use client";

import { useState, useEffect, useRef } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useUser } from "@/components/UserContext";
import { FaPaperPlane, FaArrowLeft, FaStar } from "react-icons/fa";
import { BsChatDots } from "react-icons/bs";
import { useNotifications } from "@/components/NotificationProvider";
import { formatTimeTo12Hour } from "@/lib/dateUtils";

export default function CustomerChatPage() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const { user } = useUser();
    const { socket } = useNotifications();

    // State
    const [conversations, setConversations] = useState<any[]>([]);
    const [selectedJob, setSelectedJob] = useState<any>(null);
    const [messages, setMessages] = useState<any[]>([]);
    const [text, setText] = useState("");
    const [loading, setLoading] = useState(true);
    const [loadingMessages, setLoadingMessages] = useState(false);
    // const [socket, setSocket] = useState<any>(null); // Shared socket used now

    const [ratingModalOpen, setRatingModalOpen] = useState(false);
    const [rating, setRating] = useState(0);
    const [hoverRating, setHoverRating] = useState(0);
    const [feedback, setFeedback] = useState("");
    const [isSubmittingRating, setIsSubmittingRating] = useState(false);

    const messagesEndRef = useRef<HTMLDivElement>(null);

    // Listen for incoming messages via Notification channel (Chat)
    useEffect(() => {
        if (!socket) return;

        const handleRealTimeMessage = (notif: any) => {
            if (notif.type === 'chat_message' && notif.metadata?.message) {
                const newMessage = notif.metadata.message;
                // Only add if it belongs to current job or we are viewing list
                setMessages((prev) => {
                    // Check duplicate
                    if (prev.some(m => m._id === newMessage._id)) return prev;
                    // If focused on the job, add it
                    if (selectedJob && (newMessage.jobId === selectedJob._id)) {
                        return [...prev, newMessage];
                    }
                    return prev;
                });

                // Also update conversation query if needed? For now just messages.
            }
        };

        socket.on('notification', handleRealTimeMessage);

        return () => {
            socket.off('notification', handleRealTimeMessage);
        };
    }, [socket, selectedJob]);

    // Join Room when Job Selected
    useEffect(() => {
        if (socket && selectedJob?._id) {
            socket.emit("join_room", selectedJob._id);
            fetchMessages();
        }
    }, [selectedJob?._id, socket]);

    // Fetch All Conversations (Sorted by Latest Message)
    const fetchConversations = async () => {
        if (!user || !user.email) return;
        try {
            const res = await fetch(`/api/chat/conversations?email=${user.email}&role=customer`);
            if (res.ok) {
                const data = await res.json();
                const sortedJobs = data.jobs || [];
                setConversations(sortedJobs);

                // Check for URL param for deep linking
                const targetJobId = searchParams?.get('jobId');
                let foundTarget = false;

                if (targetJobId) {
                    const targetJob = sortedJobs.find((j: any) => j._id === targetJobId);
                    if (targetJob) {
                        setSelectedJob(targetJob);
                        foundTarget = true;
                    }
                }

                // Auto-select first job if none selected (This will be the one with latest message/activity)
                if (!foundTarget && !selectedJob && sortedJobs.length > 0) {
                    setSelectedJob(sortedJobs[0]);
                }
            }
        } catch (error) {
            console.error("Error fetching conversations:", error);
        } finally {
            setLoading(false);
        }
    };

    // Fetch Messages for Selected Job
    const fetchMessages = async () => {
        if (!selectedJob || !selectedJob._id) return;

        try {
            const res = await fetch(`/api/chat?jobId=${selectedJob._id}&userEmail=${user?.email}`);
            if (res.ok) {
                const data = await res.json();
                setMessages(data.messages || []);
            }
        } catch (error) {
            console.error("Error fetching messages:", error);
        }
    };

    // Initial Load
    useEffect(() => {
        fetchConversations();
    }, [user?.email]);


    // Auto-scroll
    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [messages]);

    const handleSend = async () => {
        if (!text.trim() || !selectedJob) return;

        // Double check status client side
        if (selectedJob.status === 'COMPLETED' || selectedJob.status === 'CANCELLED') return;

        const payload = {
            jobId: selectedJob._id,
            senderEmail: user?.email,
            senderRole: 'customer',
            text: text.trim()
        };

        try {
            // Optimistic update
            const tempMsg = { ...payload, createdAt: new Date().toISOString(), _id: "temp-" + Date.now() };
            setMessages(prev => [...prev, tempMsg]);
            setText("");

            const res = await fetch('/api/chat', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            });

            if (res.ok) {
                const data = await res.json();
                const savedMessage = data.data;

                // Emit to updates
                if (socket) {
                    socket.emit("send_message", savedMessage, selectedJob._id);
                }

                // Replace temp message
                setMessages(prev => prev.map(m => m._id === tempMsg._id ? savedMessage : m));
            }
        } catch (error) {
            console.error("Failed to send message", error);
        }
    };

    const isJobActive = (status: string) => ['ACCEPTED', 'IN_PROGRESS', 'ARRIVED'].includes(status);

    const submitRating = async () => {
        if (!selectedJob || rating === 0) return;

        setIsSubmittingRating(true);
        try {
            const res = await fetch('/api/customer/rate-driver', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    jobId: selectedJob._id,
                    rating,
                    feedback
                })
            });

            if (res.ok) {
                // Update local state
                setSelectedJob((prev: any) => ({ ...prev, customerRating: rating }));

                // Update list
                setConversations(prev => prev.map(j => j._id === selectedJob._id ? { ...j, customerRating: rating } : j));

                setRatingModalOpen(false);
                setRating(0);
                setFeedback("");
                import('react-hot-toast').then(({ toast }) => toast.success("Driver rated successfully"));
            } else {
                import('react-hot-toast').then(({ toast }) => toast.error("Failed to submit rating"));
            }
        } catch (error) {
            console.error("Error submitting rating:", error);
            import('react-hot-toast').then(({ toast }) => toast.error("Something went wrong"));
        } finally {
            setIsSubmittingRating(false);
        }
    };

    if (loading) {
        return (
            <div className="flex flex-col items-center justify-center h-full min-h-[50vh]">
                <div className="w-12 h-12 border-4 border-[#5D7DF3] border-t-transparent rounded-full animate-spin mb-4"></div>
                <p className="text-[#110028] dark:text-gray-300 font-medium transition-colors">Loading conversations...</p>
            </div>
        );
    }

    if (conversations.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center p-8 bg-white dark:bg-[#1e1e1e] rounded-3xl border border-gray-100 dark:border-gray-700 shadow-sm text-center min-h-[400px] transition-colors">
                <div className="w-16 h-16 bg-gray-100 dark:bg-[#2a2a2a] rounded-full flex items-center justify-center text-3xl mb-4 text-gray-400">
                    <BsChatDots />
                </div>
                <h2 className="text-2xl font-bold text-[#110028] dark:text-white mb-2">No Conversations</h2>
                <p className="text-gray-500 dark:text-gray-400">You don't have any chat history yet. Book a ride to start chatting!</p>
            </div>
        );
    }


    return (
        <div className="flex h-[calc(100vh-120px)] bg-white dark:bg-[#1e1e1e] rounded-3xl border border-[#110028] dark:border-gray-700 shadow-sm overflow-hidden relative transition-colors">

            {/* Sidebar List (Visible on Large Screens or if no job selected on mobile) */}
            <div className={`${selectedJob ? 'hidden lg:flex' : 'flex'} flex-col w-full lg:w-80 border-r border-gray-100 dark:border-gray-700 bg-gray-50/50 dark:bg-[#1a1a1a]`}>
                <div className="p-4 border-b border-gray-100 dark:border-gray-700 bg-white dark:bg-[#1e1e1e]">
                    <h2 className="font-bold text-[#110028] dark:text-white text-lg">Messages</h2>
                </div>
                <div className="flex-1 overflow-y-auto">
                    {conversations.map((job) => {
                        const active = isJobActive(job.status);
                        return (
                            <div
                                key={job._id}
                                onClick={() => setSelectedJob(job)}
                                className={`p-4 border-b border-gray-100 dark:border-gray-700 cursor-pointer hover:bg-white dark:hover:bg-[#2a2a2a] transition-colors ${selectedJob?._id === job._id ? 'bg-white dark:bg-[#2a2a2a] border-l-4 border-l-[#5D7DF3]' : 'border-l-4 border-l-transparent'}`}
                            >
                                <div className="flex justify-between items-start mb-1">
                                    <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${active ? 'bg-green-100 text-green-700' : 'bg-gray-200 dark:bg-gray-700 text-gray-600 dark:text-gray-300'}`}>
                                        {active ? 'Active' : job.status}
                                    </span>
                                    <span className="text-[10px] text-gray-400">
                                        {new Date(job.createdAt).toLocaleDateString()}
                                    </span>
                                </div>
                                <h3 className="font-bold text-[#110028] dark:text-white text-sm mb-0.5 max-w-[140px] truncate">{job.displayName || job.driverName || "Driver"}</h3>
                                <p className="text-xs text-gray-500 dark:text-gray-400 truncate">{job.pickup} • {job.vehicleType}</p>
                            </div>
                        );
                    })}
                </div>
            </div>

            {/* Chat Area */}
            <div className={`${!selectedJob ? 'hidden lg:flex' : 'flex'} flex-1 flex-col bg-white dark:bg-[#1e1e1e] relative transition-colors`}>
                {selectedJob ? (
                    <>
                        {/* Chat Header */}
                        <div className="p-4 border-b border-gray-100 dark:border-gray-700 bg-[#EBEFFF] dark:bg-[#252525] flex items-center justify-between transition-colors">
                            <div className="flex items-center gap-3">
                                <button
                                    onClick={() => setSelectedJob(null)}
                                    className="lg:hidden bg-white dark:bg-[#2a2a2a] p-2 rounded-full hover:bg-gray-100 dark:hover:bg-white/10 text-gray-600 dark:text-white shadow-sm"
                                >
                                    <FaArrowLeft className="text-sm" />
                                </button>
                                <div>
                                    <h2 className="font-bold text-[#110028] dark:text-white text-lg">{selectedJob.displayName || selectedJob.driverName || "Driver"}</h2>
                                    <p className="text-xs text-gray-500 dark:text-gray-400">
                                        {isJobActive(selectedJob.status) ? 'Active Journey' : 'Journey Completed'}
                                    </p>
                                </div>
                            </div>
                            <div className="bg-white/50 dark:bg-black/20 px-3 py-1 rounded-lg">
                                <span className={`text-xs font-bold ${isJobActive(selectedJob.status) ? 'text-green-600' : 'text-gray-500 dark:text-gray-400'}`}>
                                    {selectedJob.status}
                                </span>
                            </div>
                        </div>

                        {/* Messages */}
                        <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50 dark:bg-[#0a0a0a]">
                            {messages.length === 0 && (
                                <div className="flex flex-col items-center justify-center h-full text-gray-400">
                                    <BsChatDots className="text-4xl mb-2 opacity-50" />
                                    <p className="text-sm">No messages yet.</p>
                                </div>
                            )}

                            {messages.map((msg, idx) => {
                                const isMe = msg.senderRole === 'customer';
                                return (
                                    <div key={idx} className={`flex ${isMe ? 'justify-end' : 'justify-start'}`}>
                                        <div className={`max-w-[75%] p-3 rounded-2xl text-sm shadow-sm ${isMe
                                            ? 'bg-[#5D7DF3] text-white rounded-tr-none'
                                            : 'bg-white dark:bg-[#2a2a2a] border border-gray-200 dark:border-gray-700 text-gray-800 dark:text-gray-100 rounded-tl-none'
                                            }`}>
                                            <p>{msg.text}</p>
                                            <span className={`text-[10px] block mt-1 text-right ${isMe ? 'text-blue-100' : 'text-gray-400'}`}>
                                                {formatTimeTo12Hour(msg.createdAt)}
                                            </span>
                                        </div>
                                    </div>
                                );
                            })}
                            <div ref={messagesEndRef} />
                        </div>

                        {/* Input Area */}
                        {isJobActive(selectedJob.status) ? (
                            <div className="p-4 bg-white dark:bg-[#1e1e1e] border-t border-gray-100 dark:border-gray-700 flex gap-2 transition-colors">
                                <input
                                    type="text"
                                    value={text}
                                    onChange={(e) => setText(e.target.value)}
                                    onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                                    placeholder="Type a message..."
                                    className="flex-1 bg-[#F3F4F6] dark:bg-[#2a2a2a] text-black dark:text-white rounded-full px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500/20 text-sm transition-colors"
                                />
                                <button
                                    onClick={handleSend}
                                    disabled={!text.trim()}
                                    className="w-12 h-12 bg-[#110028] text-white rounded-full flex items-center justify-center hover:bg-black transition-colors disabled:opacity-50"
                                >
                                    <FaPaperPlane className="text-sm" />
                                </button>
                            </div>
                        ) : (
                            <div className="p-6 bg-gray-50 dark:bg-[#2a2a2a] border-t border-gray-100 dark:border-gray-700 flex flex-col items-center justify-center text-center gap-3 transition-all animate-in fade-in slide-in-from-bottom-2">
                                <p className="text-gray-600 dark:text-gray-300 font-medium">Your ride has been completed.</p>
                                {selectedJob.status === 'COMPLETED' && !selectedJob.customerRating && (
                                    <button
                                        onClick={() => setRatingModalOpen(true)}
                                        className="flex items-center gap-2 bg-[#110028] dark:bg-white text-white dark:text-[#110028] px-6 py-2.5 rounded-full text-sm font-bold shadow-lg hover:shadow-xl hover:bg-black dark:hover:bg-gray-200 transition-all transform hover:-translate-y-0.5 active:translate-y-0"
                                    >
                                        <FaStar className="text-yellow-400" />
                                        Rate Driver
                                    </button>
                                )}
                                {selectedJob.status === 'COMPLETED' && selectedJob.customerRating && (
                                    <div className="flex flex-col items-center gap-1 bg-white dark:bg-[#1e1e1e] px-4 py-2 rounded-xl border border-gray-100 dark:border-gray-700 shadow-sm">
                                        <span className="text-xs font-bold text-gray-400 uppercase tracking-wide">You rated</span>
                                        <div className="flex text-yellow-500 gap-1 text-lg">
                                            {[...Array(5)].map((_, i) => (
                                                <FaStar key={i} className={i < selectedJob.customerRating ? "text-yellow-400" : "text-gray-200 dark:text-gray-600"} />
                                            ))}
                                        </div>
                                    </div>
                                )}
                            </div>
                        )}
                    </>
                ) : (
                    <div className="hidden lg:flex flex-col items-center justify-center h-full text-gray-400">
                        <BsChatDots className="text-6xl mb-4 opacity-20" />
                        <p className="font-medium">Select a conversation to start chatting</p>
                    </div>
                )}
            </div>

            {/* Rating Modal */}
            {
                ratingModalOpen && (
                    <div className="absolute inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4 animate-in fade-in duration-200">
                        <div className="bg-white dark:bg-[#1e1e1e] rounded-[24px] p-6 w-full max-w-sm shadow-2xl transform scale-100 animate-in zoom-in-95 duration-200">
                            <h2 className="text-2xl font-bold text-[#110028] dark:text-white mb-1 text-center">Rate Driver</h2>
                            <p className="text-gray-500 dark:text-gray-400 text-sm mb-6 text-center">How was your experience with {selectedJob?.displayName || "the driver"}?</p>

                            <div className="flex justify-center gap-3 mb-6">
                                {[1, 2, 3, 4, 5].map((star) => (
                                    <button
                                        key={star}
                                        onMouseEnter={() => setHoverRating(star)}
                                        onMouseLeave={() => setHoverRating(0)}
                                        onClick={() => setRating(star)}
                                        className="focus:outline-none transition-transform hover:scale-110 active:scale-90"
                                    >
                                        <FaStar
                                            className={`text-4xl transition-colors duration-200 ${(hoverRating || rating) >= star ? "text-yellow-400 drop-shadow-sm" : "text-gray-200"}`}
                                        />
                                    </button>
                                ))}
                            </div>

                            <textarea
                                className="w-full p-4 border border-gray-200 dark:border-gray-700 rounded-2xl mb-6 text-sm text-black dark:text-white focus:ring-2 focus:ring-[#5D7DF3] focus:border-transparent outline-none resize-none bg-gray-50 dark:bg-[#2a2a2a] placeholder-gray-400"
                                placeholder="Write a short review (optional)..."
                                rows={3}
                                value={feedback}
                                onChange={(e) => setFeedback(e.target.value)}
                            />

                            <div className="flex gap-3">
                                <button
                                    onClick={() => { setRatingModalOpen(false); setRating(0); setFeedback(""); }}
                                    className="flex-1 py-3 rounded-xl border-2 border-gray-100 dark:border-gray-700 text-gray-600 dark:text-gray-300 font-bold hover:bg-gray-50 dark:hover:bg-white/5 transition-colors"
                                >
                                    Cancel
                                </button>
                                <button
                                    onClick={submitRating}
                                    disabled={rating === 0 || isSubmittingRating}
                                    className="flex-1 py-3 rounded-xl bg-[#110028] text-white font-bold hover:bg-black transition-all shadow-lg shadow-gray-200 disabled:opacity-50 disabled:cursor-not-allowed disabled:shadow-none"
                                >
                                    {isSubmittingRating ? "Submitting..." : "Submit"}
                                </button>
                            </div>
                        </div>
                    </div>
                )
            }
        </div >
    );
}
