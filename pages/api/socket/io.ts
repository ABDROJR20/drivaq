import { Server as NetServer } from "http";
import { NextApiRequest } from "next";
import { Server as ServerIO } from "socket.io";
import { NextApiResponse } from "next";
import { notificationEmitter, NOTIFICATION_EVENT } from "@/lib/events";

export type NextApiResponseServerIO = NextApiResponse & {
    socket: any & {
        server: NetServer & {
            io: ServerIO;
        };
    };
};

export const config = {
    api: {
        bodyParser: false,
    },
};

const ioHandler = (req: NextApiRequest, res: NextApiResponseServerIO) => {
    try {
        if (!res.socket) {
            console.error("[SocketIO] Error: res.socket is undefined.");
            res.status(500).end();
            return;
        }

        // 1. Initialize Socket.IO Server if it doesn't exist
        if (!res.socket.server.io) {
            console.log("[SocketIO] INITIALIZING SERVER...");
            const path = "/api/socket/io";
            const httpServer: NetServer = res.socket.server as any;
            const io = new ServerIO(httpServer, {
                path: path,
                addTrailingSlash: false,
                cors: { origin: "*", methods: ["GET", "POST"] },
                pingInterval: 10000,
                pingTimeout: 5000,
            });

            io.on("connection", (socket: any) => {
                console.log(`[SocketIO] NEW CONNECTION: ${socket.id}`);

                socket.on("identify", (data: string | { userId: string; role?: string }) => {
                    const userId = typeof data === 'string' ? data : data.userId;
                    const role = typeof data === 'object' ? data.role : null;

                    if (!userId || userId === 'undefined') return;

                    // Join individual rooms
                    const rooms = [`user_${userId}`];
                    if (userId.toLowerCase() !== userId) rooms.push(`user_${userId.toLowerCase()}`);

                    // Join role room if provided
                    if (role) {
                        rooms.push(`role_${role}`);
                    }

                    rooms.forEach(room => socket.join(room));

                    console.log(`[SocketIO] CLIENT ${socket.id} IDENTIFIED AS: ${userId} | ROLE: ${role || 'N/A'} (Rooms: ${rooms.join(', ')})`);
                    socket.emit("identified", { userId, role, socketId: socket.id });
                });

                // --- Real-time Job Tracking ---
                socket.on("join_job", (jobId: string) => {
                    socket.join(`job_${jobId}`);
                    console.log(`[SocketIO] Client ${socket.id} joined tracking room for job: ${jobId}`);
                });

                socket.on("update_location", (data: { jobId: string, lat: number, lng: number, heading?: number }) => {
                    const { jobId, lat, lng, heading } = data;
                    // Broadcast to everyone in the job room EXCEPT the sender
                    socket.to(`job_${jobId}`).emit("location_update", { lat, lng, heading, timestamp: new Date() });
                    console.log(`[SocketIO] Location update for job ${jobId}: ${lat}, ${lng}`);
                });

                socket.on("disconnect", (reason: string) => {
                    console.log(`[SocketIO] DISCONNECTED: ${socket.id} (${reason})`);
                });
            });

            res.socket.server.io = io;
        }

        // 2. Refresh the global instance reference (Critical for dev hot-reloading)
        const currentIo = res.socket.server.io;
        (global as any).ioInstance = currentIo;

        // 3. Setup the Notification Bridge (Singleton Listener)
        const BRIDGE_ATTACHED_KEY = Symbol.for('drivaq.bridgeAttached');
        if (!(global as any)[BRIDGE_ATTACHED_KEY]) {
            console.log("[SocketIO Bridge] ATTACHING GLOBAL BRIDGE...");

            notificationEmitter.on(NOTIFICATION_EVENT, (notification: any) => {
                const ioInstance = (global as any).ioInstance;
                if (!ioInstance) {
                    console.warn("[SocketIO Bridge] SKIP: No IO instance available.");
                    return;
                }

                const recipientId = notification.recipientId?.toString();
                const recipientEmail = notification.metadata?.recipientEmail;
                const recipientRole = notification.recipientRole;

                const targetRooms = new Set<string>();
                if (recipientId) {
                    targetRooms.add(`user_${recipientId}`);
                    targetRooms.add(`user_${recipientId.toLowerCase()}`);
                }
                if (recipientEmail) {
                    targetRooms.add(`user_${recipientEmail.toLowerCase()}`);
                }
                if (recipientRole && !recipientId && !recipientEmail) {
                    targetRooms.add(`role_${recipientRole}`);
                }

                const roomsArray = Array.from(targetRooms);
                console.log(`[SocketIO Bridge] BROADCAST: "${notification.title}" -> Targeting ${roomsArray.join(', ')}`);

                const activeRooms = roomsArray.filter(room => {
                    const clients = ioInstance.sockets.adapter.rooms.get(room);
                    return clients && clients.size > 0;
                });

                if (activeRooms.length > 0) {
                    // Socket.io automatically de-duplicates when emitting to an array of rooms
                    ioInstance.to(activeRooms).emit("notification", notification);
                    console.log(`[SocketIO Bridge] SENT to rooms: ${activeRooms.join(', ')}`);
                } else {
                    console.log(`[SocketIO Bridge] NO ACTIVE CLIENTS found in target rooms: ${roomsArray.join(', ')}`);
                }
            });

            (global as any)[BRIDGE_ATTACHED_KEY] = true;
        }

        res.end();
    } catch (error) {
        console.error("[SocketIO] Handler Error:", error);
        res.status(500).end();
    }
};

export default ioHandler;