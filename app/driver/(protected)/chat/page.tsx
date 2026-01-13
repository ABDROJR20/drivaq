"use client";

import { useState, useEffect, useRef } from "react";
import { useUser } from "@/components/UserContext";
import { FaPaperPlane, FaArrowLeft } from "react-icons/fa";
import { BsChatDots } from "react-icons/bs";
import { useNotifications } from "@/components/NotificationProvider";

export default function DriverChatPage() {
    const { user } = useUser();
    const { socket, refreshChatUnreadCount } = useNotifications();

    // State
    const [conversations, setConversations] = useState<any[]>([]);
    const [selectedJob, setSelectedJob] = useState<any>(null);
    const [messages, setMessages] = useState<any[]>([]);
    const [text, setText] = useState("");
    const [loading, setLoading] = useState(true);
    // const [socket, setSocket] = useState<any>(null); // Shared socket

    const messagesEndRef = useRef<HTMLDivElement>(null);

    // Listen for incoming messages via Notification channel (Chat)
    useEffect(() => {
        if (!socket) return;

        const handleRealTimeMessage = (notif: any) => {
            if (notif.type === 'chat_message' && notif.metadata?.message) {
                const newMessage = notif.metadata.message;
                setMessages((prev) => {
                    // Check duplicate
                    if (prev.some(m => m._id === newMessage._id)) return prev;

                    // If focused on the job, add it.
                    // Note: For multi-conversation view, we might also want to update the conversation list to show latest msg preview
                    // For now, updating the message list if focused is key.
                    if (selectedJob && (newMessage.jobId === selectedJob._id)) {
                        return [...prev, newMessage];
                    }
                    return prev;
                });

                // If we receive a message for the CURRENTLY selected job, we should mark it as read immediately?
                // Or let the user interaction (click/fetch) handle it?
                // If the user is staring at the chat, it should probably clear the badge.
                if (selectedJob && (newMessage.jobId === selectedJob._id)) {
                    // We could optimistically decrement unread count or just call refresh
                    // But calling refresh API on every msg might be heavy. 
                    // Let's assume fetching handles "marking read", and here we just view.
                }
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
            // Also fetch history
            fetchMessages();
        }
    }, [selectedJob?._id, socket]);


    // Fetch All Conversations (Sorted by Latest Message)
    const fetchConversations = async () => {
        if (!user || !user.email) return;
        try {
            const res = await fetch(`/api/chat/conversations?email=${user.email}&role=driver`);
            if (res.ok) {
                const data = await res.json();
                const sortedJobs = data.jobs || [];
                setConversations(sortedJobs);

                // Auto-select first job if none selected
                if (!selectedJob && sortedJobs.length > 0) {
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
                refreshChatUnreadCount(); // Refresh the count when messages are loaded (read)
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
            senderRole: 'driver',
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
                const savedMessage = data.data; // The real message from DB

                // Emit to others via Socket
                if (socket) {
                    socket.emit("send_message", savedMessage, selectedJob._id);
                }

                // Replace temp message with real one
                setMessages(prev => prev.map(m => m._id === tempMsg._id ? savedMessage : m));
            }

        } catch (error) {
            console.error("Failed to send message", error);
        }
    };

    const isJobActive = (status: string) => ['ACCEPTED', 'IN_PROGRESS', 'ARRIVED'].includes(status);

    if (loading) return (
        <div className="flex flex-col items-center justify-center p-8 min-h-[400px]">
            <div className="w-12 h-12 border-4 border-[#5D7DF3] border-t-transparent rounded-full animate-spin mb-4"></div>
            <p className="text-[#110028] dark:text-white font-medium">Loading conversations...</p>
        </div>
    );

    if (conversations.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center p-8 bg-white dark:bg-[#1a1a1a] rounded-3xl border border-gray-100 dark:border-gray-800 shadow-sm text-center min-h-[400px]">
                <div className="w-16 h-16 bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center text-3xl mb-4 text-gray-400">
                    <BsChatDots />
                </div>
                <h2 className="text-2xl font-bold text-[#110028] dark:text-white mb-2">No Conversations</h2>
                <p className="text-gray-500 dark:text-gray-400">You don't have any chat history yet.</p>
            </div>
        );
    }

    return (
        <div className="flex h-[calc(100vh-120px)] bg-white dark:bg-[#111111] rounded-3xl border border-[#110028] dark:border-gray-800 shadow-sm overflow-hidden">

            {/* Sidebar List (Visible on Large Screens or if no job selected on mobile) */}
            <div className={`${selectedJob ? 'hidden lg:flex' : 'flex'} flex-col w-full lg:w-80 border-r border-gray-100 dark:border-gray-800 bg-gray-50/50 dark:bg-[#1a1a1a]/50`}>
                <div className="p-4 border-b border-gray-100 dark:border-gray-800 bg-white dark:bg-[#1a1a1a]">
                    <h2 className="font-bold text-[#110028] dark:text-white text-lg">Messages</h2>
                </div>
                <div className="flex-1 overflow-y-auto">
                    {conversations.map((job) => {
                        const active = isJobActive(job.status);
                        return (
                            <div
                                key={job._id}
                                onClick={() => setSelectedJob(job)}
                                className={`p-4 border-b border-gray-100 dark:border-gray-800 cursor-pointer hover:bg-white dark:hover:bg-gray-800 transition-colors ${selectedJob?._id === job._id ? 'bg-white dark:bg-gray-800 border-l-4 border-l-[#5D7DF3]' : 'border-l-4 border-l-transparent'}`}
                            >
                                <div className="flex justify-between items-start mb-1">
                                    <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${active ? 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400' : 'bg-gray-200 dark:bg-gray-700 text-gray-600 dark:text-gray-400'}`}>
                                        {active ? 'Active' : job.status}
                                    </span>
                                    <span className="text-[10px] text-gray-400">
                                        {new Date(job.createdAt).toLocaleDateString()}
                                    </span>
                                </div>
                                <h3 className="font-bold text-[#110028] dark:text-white text-sm mb-0.5 max-w-[140px] truncate">{job.displayName || job.customerName || "Customer"}</h3>
                                <p className="text-xs text-gray-500 dark:text-gray-400 truncate">{job.pickup} • {job.vehicleType}</p>
                            </div>
                        );
                    })}
                </div>
            </div>

            {/* Chat Area */}
            <div className={`${!selectedJob ? 'hidden lg:flex' : 'flex'} flex-1 flex-col bg-white dark:bg-[#111111] relative`}>
                {selectedJob ? (
                    <>
                        {/* Chat Header */}
                        <div className="p-4 border-b border-gray-100 dark:border-gray-800 bg-[#EBEFFF] dark:bg-indigo-900/20 flex items-center justify-between">
                            <div className="flex items-center gap-3">
                                <button
                                    onClick={() => setSelectedJob(null)}
                                    className="lg:hidden bg-white dark:bg-gray-800 p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-600 dark:text-gray-300 shadow-sm"
                                >
                                    <FaArrowLeft className="text-sm" />
                                </button>
                                <div>
                                    <h2 className="font-bold text-[#110028] dark:text-white text-lg">{selectedJob.displayName || selectedJob.customerName || "Customer"}</h2>
                                    <p className="text-xs text-gray-500 dark:text-gray-400">
                                        {isJobActive(selectedJob.status) ? 'Active Job' : 'Job Completed'}
                                    </p>
                                </div>
                            </div>
                            <div className="bg-white/50 dark:bg-gray-800/50 px-3 py-1 rounded-lg">
                                <span className={`text-xs font-bold ${isJobActive(selectedJob.status) ? 'text-green-600' : 'text-gray-500'}`}>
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
                                const isMe = msg.senderRole === 'driver';
                                return (
                                    <div key={idx} className={`flex ${isMe ? 'justify-end' : 'justify-start'}`}>
                                        <div className={`max-w-[75%] p-3 rounded-2xl text-sm shadow-sm ${isMe
                                            ? 'bg-[#5D7DF3] text-white rounded-tr-none'
                                            : 'bg-white dark:bg-[#1a1a1a] border border-gray-200 dark:border-gray-800 text-gray-800 dark:text-gray-100 rounded-tl-none'
                                            }`}>
                                            <p>{msg.text}</p>
                                            <span className={`text-[10px] block mt-1 text-right ${isMe ? 'text-blue-100' : 'text-gray-400'}`}>
                                                {new Date(msg.createdAt).toLocaleTimeString([], { hour: 'numeric', minute: '2-digit', hour12: true })}
                                            </span>
                                        </div>
                                    </div>
                                );
                            })}
                            <div ref={messagesEndRef} />
                        </div>

                        {/* Input Area */}
                        {isJobActive(selectedJob.status) ? (
                            <div className="p-4 bg-white dark:bg-[#111111] border-t border-gray-100 dark:border-gray-800 flex gap-2">
                                <input
                                    type="text"
                                    value={text}
                                    onChange={(e) => setText(e.target.value)}
                                    onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                                    placeholder="Type a message..."
                                    className="flex-1 bg-[#F3F4F6] dark:bg-gray-800/50 text-black dark:text-white rounded-full px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500/20 text-sm"
                                />
                                <button
                                    onClick={handleSend}
                                    disabled={!text.trim()}
                                    className="w-12 h-12 bg-[#110028] dark:bg-white text-white dark:text-[#110028] rounded-full flex items-center justify-center hover:bg-black dark:hover:bg-gray-200 transition-colors disabled:opacity-50"
                                >
                                    <FaPaperPlane className="text-sm" />
                                </button>
                            </div>
                        ) : (
                            <div className="p-4 bg-gray-50 dark:bg-gray-900 border-t border-gray-100 dark:border-gray-800 text-center text-gray-500 dark:text-gray-400 text-sm font-medium">
                                Job completed. Chat closed.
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
        </div>
    );
}
