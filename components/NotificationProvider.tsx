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
    markAsRead: (id: string) => void;
    markAllRead: () => void;
}

const NotificationContext = createContext<NotificationContextType | undefined>(undefined);

export function NotificationProvider({ children }: { children: ReactNode }) {
    const { user } = useUser();
    const [notifications, setNotifications] = useState<Notification[]>([]);
    const [socket, setSocket] = useState<Socket | null>(null);

    useEffect(() => {
        console.log('[NotificationProvider] User ID:', user?.id);
        const fetchInitialNotifications = async () => {
            if (!user?.id) return;
            try {
                const res = await fetch(`/api/notifications?userId=${user.id}`);
                const data = await res.json();
                if (res.ok) {
                    setNotifications(data.notifications || []);
                }
            } catch (error) {
                console.error('[NotificationProvider] Failed to fetch notifications:', error);
            }
        };

        if (user?.id) {
            fetchInitialNotifications();
        }
    }, [user?.id]);

    useEffect(() => {
        if (!user?.id && !user?.email) {
            console.warn('[NotificationProvider] No user ID or Email found. Notifications will not be received.');
            return;
        }

        console.log('[NotificationProvider] Initializing Socket.io for user:', user.id || user.email);

        // Initialize Socket.io
        const socketInstance = io(window.location.origin, {
            path: '/api/socket/io',
            addTrailingSlash: false,
            transports: ['polling', 'websocket'], // Ensure compatibility
        });

        socketInstance.on('connect', () => {
            const msg = '[SocketIO] Connected! ID: ' + socketInstance.id;
            console.log('%c' + msg, 'color: #10b981; font-weight: bold');
            
            // Helpful for debugging in production/dev
            if (typeof window !== 'undefined') {
                (window as any).socketDebug = socketInstance;
                (window as any).sendTestPing = () => socketInstance.emit('ping_test', { time: Date.now() });
            }

            if (user.id) {
                console.log('[SocketIO] Identifying with ID:', user.id);
                socketInstance.emit('identify', user.id);
            }
            
            if (user.email) {
                console.log('[SocketIO] Identifying with Email fallback:', user.email.toLowerCase());
                socketInstance.emit('identify', user.email.toLowerCase());
            }

            socketInstance.emit('ping_test', { from: 'client', timestamp: Date.now() });
        });

        socketInstance.on('identified', (data) => {
            console.log('%c[SocketIO] Identified successfully on server!', 'color: #3b82f6; font-weight: bold', data);
            // toast.success('Real-time updates enabled', { id: 'socket-status', duration: 2000 });
        });

        socketInstance.on('connect_error', (error) => {
            console.error('[SocketIO] Connection error:', error);
            // toast.error('Connection to update server failed', { id: 'socket-error' });
        });


        socketInstance.on('notification', (newNotification: Notification) => {
            console.log('%c[SocketIO] RECEIVED NOTIFICATION:', 'color: #f59e0b; font-weight: bold', newNotification);
            
            setNotifications((prev) => [newNotification, ...prev]);

            // Show beautiful toast sliding from the right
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
        });

        setSocket(socketInstance);

        return () => {
            console.log('[NotificationProvider] Cleaning up socket connection...');
            socketInstance.disconnect();
        };
    }, [user?.id, user?.email]);

    const unreadCount = notifications.filter(n => !n.read).length;

    const markAsRead = async (id: string) => {
        // Optimistic update
        setNotifications(prev =>
            prev.map(n => n._id === id ? { ...n, read: true } : n)
        );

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

        // Optimistic update
        setNotifications(prev =>
            prev.map(n => ({ ...n, read: true }))
        );

        try {
            await fetch('/api/notifications', {
                method: 'PATCH',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ userId: user.id, markAllRead: true })
            });
        } catch (error) {
            console.error('[NotificationProvider] Failed to mark all as read:', error);
        }
    };

    return (
        <NotificationContext.Provider value={{ notifications, unreadCount, markAsRead, markAllRead }}>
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
