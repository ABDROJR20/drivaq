"use client";

import { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { useUser } from "@/components/UserContext";
import { FaPaperPlane, FaUserCircle, FaArrowLeft } from "react-icons/fa";

export default function CustomerChatPage() {
    const router = useRouter();
    const { user } = useUser();
    const [job, setJob] = useState<any>(null);
    const [messages, setMessages] = useState<any[]>([]);
    const [text, setText] = useState("");
    const [loading, setLoading] = useState(true);
    const messagesEndRef = useRef<HTMLDivElement>(null);

    // 1. Fetch Active Job
    const fetchActiveJob = async () => {
        if (!user || !user.email) return;
        try {
            // Re-using the booking API logic to find active job
            const res = await fetch(`/api/customer/booking?email=${user.email}`);
            if (res.ok) {
                const data = await res.json();
                const activeJobs = data.jobs || (data.job ? [data.job] : []);

                // Find the first relevant job (ACCEPTED or IN_PROGRESS)
                // If it's PENDING/AVAILABLE, driver might not be assigned yet, so check if driverEmail exists
                const currentJob = activeJobs.find((j: any) =>
                    ['ACCEPTED', 'IN_PROGRESS'].includes(j.status) && j.driverEmail
                );

                setJob(currentJob || null);
            }
        } catch (error) {
            console.error("Error fetching job:", error);
        } finally {
            setLoading(false);
        }
    };

    // 2. Fetch Messages
    const fetchMessages = async () => {
        if (!job || !job._id) return;
        try {
            const res = await fetch(`/api/chat?jobId=${job._id}`);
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
        fetchActiveJob();
    }, [user?.email]);

    // Poll for messages
    useEffect(() => {
        if (job) {
            fetchMessages();
            const interval = setInterval(fetchMessages, 3000); // Poll every 3s
            return () => clearInterval(interval);
        }
    }, [job?._id]);

    // Auto-scroll to bottom
    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [messages]);

    const handleSend = async () => {
        if (!text.trim() || !job) return;

        const payload = {
            jobId: job._id,
            senderEmail: user?.email,
            senderRole: 'customer',
            text: text.trim()
        };

        try {
            // Optimistic update
            const tempMsg = { ...payload, createdAt: new Date().toISOString() };
            setMessages(prev => [...prev, tempMsg]);
            setText("");

            await fetch('/api/chat', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            });

            fetchMessages(); // Sync with server
        } catch (error) {
            console.error("Failed to send message", error);
        }
    };

    if (loading) return <div className="p-8 text-center">Loading...</div>;

    if (!job) {
        return (
            <div className="flex flex-col items-center justify-center p-8 bg-white rounded-3xl border border-gray-100 shadow-sm text-center min-h-[400px]">
                <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center text-3xl mb-4 text-gray-400">
                    <FaUserCircle />
                </div>
                <h2 className="text-2xl font-bold text-[#110028] mb-2">No Active Chat</h2>
                <p className="text-gray-500">You can only chat with your driver when you have an active, accepted booking.</p>
            </div>
        );
    }

    return (
        <div className="flex flex-col h-[calc(100vh-140px)] bg-white rounded-3xl border border-[#110028] shadow-sm overflow-hidden relative">
            {/* Header */}
            <div className="p-4 border-b border-gray-100 bg-[#EBEFFF] flex items-center justify-between">
                <div className="flex items-center gap-3">
                    <button
                        onClick={() => router.push('/customer/booking')}
                        className="bg-white p-2 rounded-full hover:bg-gray-100 text-gray-600 transition-colors shadow-sm"
                    >
                        <FaArrowLeft className="text-sm" />
                    </button>
                    <div>
                        <h2 className="font-bold text-[#110028] text-lg">Chat with Driver</h2>
                        <p className="text-xs text-gray-500">Booking #{job._id.slice(-6).toUpperCase()}</p>
                    </div>
                </div>
                <div className="text-right">
                    <p className="text-sm font-bold text-[#5D7DF3]">{job.driverName || job.driverEmail}</p>
                    <p className="text-[10px] text-gray-400">Driver</p>
                </div>
            </div>

            {/* Messages Area */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50/50">
                {messages.length === 0 && (
                    <p className="text-center text-gray-400 text-sm mt-10">Start the conversation...</p>
                )}

                {messages.map((msg, idx) => {
                    const isMe = msg.senderRole === 'customer';
                    return (
                        <div key={idx} className={`flex ${isMe ? 'justify-end' : 'justify-start'}`}>
                            <div className={`max-w-[75%] p-3 rounded-2xl text-sm ${isMe
                                ? 'bg-[#5D7DF3] text-white rounded-tr-none'
                                : 'bg-white border border-gray-200 text-gray-800 rounded-tl-none shadow-sm'
                                }`}>
                                <p>{msg.text}</p>
                                <span className={`text-[10px] block mt-1 text-right ${isMe ? 'text-blue-100' : 'text-gray-400'}`}>
                                    {new Date(msg.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                </span>
                            </div>
                        </div>
                    );
                })}
                <div ref={messagesEndRef} />
            </div>

            {/* Input Area */}
            <div className="p-4 bg-white border-t border-gray-100 flex gap-2">
                <input
                    type="text"
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                    placeholder="Type a message..."
                    className="flex-1 bg-[#F3F4F6] text-gray-800 rounded-full px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500/20 text-sm"
                />
                <button
                    onClick={handleSend}
                    disabled={!text.trim()}
                    className="w-12 h-12 bg-[#110028] text-white rounded-full flex items-center justify-center hover:bg-black transition-colors disabled:opacity-50"
                >
                    <FaPaperPlane className="text-sm" />
                </button>
            </div>
        </div>
    );
}
