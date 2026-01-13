"use client";

import { useState, useEffect, useRef } from "react";
import { FaPaperPlane, FaUserCircle, FaArrowLeft } from "react-icons/fa";

import { useNotifications } from "@/components/NotificationProvider";

interface ChatInterfaceProps {
    onClose: () => void;
    job: any; // The specific job object to chat about
    currentUserEmail?: string | null;
}

export default function DriverChatInterface({ onClose, job, currentUserEmail }: ChatInterfaceProps) {
    const [messages, setMessages] = useState<any[]>([]);
    const [text, setText] = useState("");
    const messagesEndRef = useRef<HTMLDivElement>(null);
    const { socket, refreshChatUnreadCount } = useNotifications();

    // Fetch Messages
    const fetchMessages = async () => {
        if (!job?._id) return;
        try {
            const res = await fetch(`/api/chat?jobId=${job._id}&userEmail=${currentUserEmail}`);
            if (res.ok) {
                const data = await res.json();
                setMessages(data.messages || []);
                refreshChatUnreadCount(); // Refresh count as messages are read
            }
        } catch (error) {
            console.error("Error fetching messages:", error);
        }
    };

    // Poll for messages (Backup)
    useEffect(() => {
        if (job?._id) {
            fetchMessages();
            const interval = setInterval(fetchMessages, 3000);
            return () => clearInterval(interval);
        }
    }, [job?._id]);

    // Real-time Socket Listener
    useEffect(() => {
        if (!socket || !job?._id) return;

        const handleRealTimeMessage = (notif: any) => {
            if (notif.type === 'chat_message' && notif.metadata?.message && notif.metadata.message.jobId === job._id) {
                const newMessage = notif.metadata.message;
                setMessages(prev => {
                    // Avoid duplicates
                    if (prev.some(m => m._id === newMessage._id)) return prev;
                    return [...prev, newMessage];
                });
            }
        };

        socket.on('notification', handleRealTimeMessage);
        return () => {
            socket.off('notification', handleRealTimeMessage);
        };
    }, [socket, job?._id]);

    // Scroll to bottom
    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [messages]);

    const handleSend = async () => {
        if (!text.trim() || !job?._id || !currentUserEmail) return;

        const payload = {
            jobId: job._id,
            senderEmail: currentUserEmail,
            senderRole: 'driver',
            text: text.trim()
        };

        try {
            // Optimistic Ui
            const tempMsg = { ...payload, createdAt: new Date().toISOString() };
            setMessages(prev => [...prev, tempMsg]);
            setText("");

            await fetch('/api/chat', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            });
            fetchMessages();
        } catch (error) {
            console.error("Failed to send message", error);
        }
    };

    if (!job) return null;

    return (
        <div className="flex flex-col h-full bg-white dark:bg-[#1a1a1a] rounded-3xl shadow-sm border border-gray-100 dark:border-gray-800 overflow-hidden animate-in fade-in slide-in-from-right-4 duration-300">

            {/* Header - Fixed Height */}
            <div className="flex-shrink-0 p-4 bg-white dark:bg-[#1a1a1a] border-b border-gray-100 dark:border-gray-800 flex items-center justify-between shadow-sm z-20">
                <div className="flex items-center gap-4">
                    <button
                        onClick={onClose}
                        className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full transition-colors text-gray-600 dark:text-gray-400 flex items-center gap-2"
                    >
                        <FaArrowLeft />
                        <span className="hidden md:inline text-sm font-bold">Back</span>
                    </button>

                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-[#5D7DF3]/10 text-[#5D7DF3] rounded-full flex items-center justify-center">
                            <FaUserCircle size={20} />
                        </div>
                        <div>
                            <h3 className="font-bold text-[#110028] dark:text-white">{job.customerName || "Customer"}</h3>
                            <div className="flex items-center gap-2">
                                <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                                <p className="text-xs text-gray-500 dark:text-gray-400">Live Chat</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Messages Area - Flexible Height with Scroll */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-[#F8FAFC] dark:bg-[#111111] min-h-0">
                {messages.length === 0 && (
                    <div className="h-full flex flex-col items-center justify-center text-gray-400 opacity-50">
                        <FaPaperPlane className="text-4xl mb-2" />
                        <p>No messages yet.</p>
                        <p className="text-xs">Start a conversation!</p>
                    </div>
                )}
                {messages.map((msg, idx) => {
                    const isMe = msg.senderRole === 'driver';
                    return (
                        <div key={idx} className={`flex ${isMe ? 'justify-end' : 'justify-start'}`}>
                            <div className={`max-w-[85%] md:max-w-[70%] p-3 md:p-4 rounded-2xl text-sm shadow-sm ${isMe
                                ? 'bg-[#5D7DF3] text-white rounded-tr-none'
                                : 'bg-white dark:bg-[#1a1a1a] text-gray-800 dark:text-gray-100 border border-gray-100 dark:border-gray-800 rounded-tl-none'
                                }`}>
                                <p>{msg.text}</p>
                                <p className={`text-[10px] mt-1 text-right ${isMe ? 'text-blue-100' : 'text-gray-400'}`}>
                                    {new Date(msg.createdAt).toLocaleTimeString([], { hour: 'numeric', minute: '2-digit', hour12: true })}
                                </p>
                            </div>
                        </div>
                    );
                })}
                <div ref={messagesEndRef} />
            </div>

            {/* Input Area - Fixed Height */}
            <div className="flex-shrink-0 p-4 bg-white dark:bg-[#1a1a1a] border-t border-gray-100 dark:border-gray-800 z-20">
                <div className="flex gap-2">
                    <input
                        type="text"
                        value={text}
                        onChange={(e) => setText(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                        placeholder="Type a message..."
                        className="flex-1 bg-gray-50 dark:bg-gray-800/50 border border-gray-200 dark:border-gray-700 rounded-2xl px-4 py-3 focus:ring-2 focus:ring-[#5D7DF3]/20 focus:bg-white dark:focus:bg-[#1a1a1a] focus:border-[#5D7DF3] text-gray-900 dark:text-white transition-all outline-none"
                    />
                    <button
                        onClick={handleSend}
                        disabled={!text.trim()}
                        className="bg-[#110028] dark:bg-white dark:text-[#110028] text-white w-12 h-12 rounded-2xl flex items-center justify-center hover:bg-black dark:hover:bg-gray-200 transition-transform active:scale-95 disabled:opacity-50 disabled:scale-100 shadow-lg shadow-blue-900/10"
                    >
                        <FaPaperPlane />
                    </button>
                </div>
            </div>
        </div>
    );
}
