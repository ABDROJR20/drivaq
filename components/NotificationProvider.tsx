"use client";

import React, { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import { useUser } from './UserContext';
import toast from 'react-hot-toast';
import { io, Socket } from 'socket.io-client';

interface Notification {
    _id: string;
    title: string;
    message: string;
    type: string;
    createdAt: string;
    read: boolean;
    metadata?: any;
}

interface NotificationContextType {
    notifications: Notification[];
    unreadCount: number;
    chatUnreadCount: number;
    markAsRead: (id: string) => void;
    markAllRead: () => void;
    refreshChatUnreadCount: () => Promise<void>;
    socket: Socket | null;
}

const NotificationContext = createContext<NotificationContextType | undefined>(undefined);

export function NotificationProvider({ children }: { children: ReactNode }) {
    const { user } = useUser();
    const [notifications, setNotifications] = useState<Notification[]>([]);
    const [chatUnreadCount, setChatUnreadCount] = useState(0);
    const [socket, setSocket] = useState<Socket | null>(null);
    const processedIdsRef = React.useRef<Set<string>>(new Set());

    const fetchChatUnreadCount = async () => {
        if (!user?.email) return;
        try {
            const res = await fetch(`/api/notifications/chat?email=${user.email}&role=${user.role}`);
            if (res.ok) {
                const data = await res.json();
                setChatUnreadCount(data.count || 0);
            }
        } catch (error) {
            console.error('[NotificationProvider] Failed to fetch chat count:', error);
        }
    };

    // 1. Fetch historical notifications on load/login
    useEffect(() => {
        const fetchInitialNotifications = async () => {
            if (!user?.id) return;
            try {
                const url = `/api/notifications?userId=${user.id}&role=${user.role}`;
                console.log('[NotificationProvider] Fetching history:', user.id);
                const res = await fetch(url);
                const data = await res.json();
                if (res.ok) {
                    const history = data.notifications || [];
                    setNotifications(history);
                    history.forEach((n: Notification) => processedIdsRef.current.add(n._id));
                }
            } catch (error) {
                console.error('[NotificationProvider] Failed to fetch history:', error);
            }
        };

        if (user?.id) {
            fetchInitialNotifications();
            fetchChatUnreadCount();
        } else {
            setNotifications([]);
            setChatUnreadCount(0);
            processedIdsRef.current.clear();
        }
    }, [user?.id, user?.email]);

    // 2. Setup Socket.io connection for real-time notifications
    useEffect(() => {
        if (!user?.id && !user?.email) {
            console.log('[NotificationProvider] Waiting for user identification...');
            return;
        }

        let socketInstance: Socket | null = null;

        const socketInitializer = async () => {
            try {
                await fetch('/api/socket/io');
            } catch (e) {
                console.error("Failed to init socket route", e);
            }

            socketInstance = io(window.location.origin, {
                path: '/api/socket/io',
                addTrailingSlash: false,
                transports: ['polling', 'websocket'],
                reconnectionAttempts: 5,
            });

            socketInstance.on('connect', () => {
                console.log('%c[SocketIO] Connected! ID: ' + socketInstance!.id, 'color: #10b981; font-weight: bold');
                if (user.id) socketInstance!.emit('identify', { userId: user.id, role: user.role });
                if (user.email) socketInstance!.emit('identify', { userId: user.email.toLowerCase(), role: user.role });
            });

            socketInstance.on('identified', (data) => {
                console.log('%c[SocketIO] Identified on server', 'color: #3b82f6; font-weight: bold', data);
            });

            socketInstance.on('notification', (newNotification: Notification) => {
                console.log('%c[SocketIO] RECEIVED:', 'color: #f59e0b; font-weight: bold', newNotification.type, newNotification.title);

                // Handle Chat Messages Separately
                if (newNotification.type === 'chat_message') {
                    setChatUnreadCount(prev => prev + 1);
                    return;
                }

                // Deduplication using Ref (immediate check)
                if (processedIdsRef.current.has(newNotification._id)) return;
                processedIdsRef.current.add(newNotification._id);

                // Show floating toast
                toast.custom((t) => (
                    <div className={`${t.visible ? 'animate-enter' : 'animate-leave'} max-w-sm w-full bg-white shadow-2xl rounded-2xl pointer-events-auto flex ring-1 ring-black ring-opacity-5 border-l-4 border-[#5D7DF3] overflow-hidden`}>
                        <div className="flex-1 w-0 p-4">
                            <div className="flex items-start">
                                <div className="ml-3 flex-1">
                                    <p className="text-sm font-bold text-[#110028]">{newNotification.title}</p>
                                    <p className="mt-1 text-sm text-gray-500">{newNotification.message}</p>
                                    {newNotification.metadata?.eta && (
                                        <p className="mt-2 text-xs font-bold text-[#5D7DF3]">ETA: {newNotification.metadata.eta}</p>
                                    )}
                                </div>
                            </div>
                        </div>
                        <div className="flex border-l border-gray-200">
                            <button
                                onClick={() => toast.dismiss(t.id)}
                                className="w-full border border-transparent rounded-none rounded-r-lg p-4 flex items-center justify-center text-xs font-bold text-gray-400 hover:text-gray-600 focus:outline-none uppercase tracking-wider transition-colors"
                            >
                                Close
                            </button>
                        </div>
                    </div>
                ), { duration: 6000 });

                setNotifications((prev) => [newNotification, ...prev]);
            });

            socketInstance.on('connect_error', (err) => {
                console.warn('[SocketIO] Connection error details:', err.message);
                // Don't spam console error to avoid "Runtime Error" overlay in dev
            });

            setSocket(socketInstance);
        };

        socketInitializer();

        return () => {
            console.log('[NotificationProvider] Cleaning up socket...');
            if (socketInstance) socketInstance.disconnect();
        };
    }, [user?.id, user?.email]);

    const unreadCount = notifications.filter(n => !n.read).length;

    const markAsRead = async (id: string) => {
        setNotifications(prev => prev.map(n => n._id === id ? { ...n, read: true } : n));
        try {
            await fetch('/api/notifications', {
                method: 'PATCH',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ notificationId: id })
            });
        } catch (error) {
            console.error('[NotificationProvider] Failed to mark as read:', error);
        }
    };

    const markAllRead = async () => {
        if (!user?.id) return;
        setNotifications(prev => prev.map(n => ({ ...n, read: true })));
        try {
            await fetch('/api/notifications', {
                method: 'PATCH',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ userId: user.id, role: user.role, markAllRead: true })
            });
        } catch (error) {
            console.error('[NotificationProvider] Failed to mark all as read:', error);
        }
    };

    return (
        <NotificationContext.Provider value={{ notifications, unreadCount, chatUnreadCount, markAsRead, markAllRead, refreshChatUnreadCount: fetchChatUnreadCount, socket }}>
            {children}
        </NotificationContext.Provider>
    );
}

export function useNotifications() {
    const context = useContext(NotificationContext);
    if (context === undefined) {
        throw new Error('useNotifications must be used within a NotificationProvider');
    }
    return context;
}
