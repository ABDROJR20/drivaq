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
    // Check if this is a manual trigger or just a connection request
    const { test_broadcast, recipient_email } = req.query;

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

            socket.on("identify", (userId: string) => {
                if (!userId || userId === 'undefined') return;
                const room = `user_${userId}`;
                socket.join(room);
                console.log(`[SocketIO] CLIENT ${socket.id} IDENTIFIED AS: ${userId} (Joined room: ${room})`);
                socket.emit("identified", { userId, room, socketId: socket.id });

                // Debug log currently active rooms
                const allRooms = Array.from(io.sockets.adapter.rooms.keys());
                const userRooms = allRooms.filter(r => r.startsWith('user_'));
                console.log("[SocketIO] Active user rooms on server:", userRooms);
            });

            socket.on("ping_test", (data: any) => {
                socket.emit("pong_test", { serverTime: Date.now(), received: data });
            });

            socket.on("disconnect", (reason: string) => {
                console.log(`[SocketIO] DISCONNECTED: ${socket.id} (${reason})`);
            });
        });

        res.socket.server.io = io;
        (global as any).ioInstance = io;
    }

    const io = res.socket.server.io;



    if (!(global as any).bridgeInitialized) {
        console.log("[SocketIO Bridge] ATTACHING GLOBAL BRIDGE...");

        notificationEmitter.on(NOTIFICATION_EVENT, (notification: any) => {
            const recipientId = notification.recipientId?.toString();
            const recipientEmail = notification.metadata?.recipientEmail;

            const targetRooms = [];
            if (recipientId) targetRooms.push(`user_${recipientId}`);
            if (recipientEmail) targetRooms.push(`user_${recipientEmail}`);

            const currentIo = (global as any).ioInstance || io;

            if (currentIo && targetRooms.length > 0) {
                console.log(`[SocketIO Bridge] EVENT: "${notification.title}" -> Targeting rooms: ${targetRooms.join(', ')}`);

                targetRooms.forEach(room => {
                    const socketsInRoom = currentIo.sockets.adapter.rooms.get(room);
                    const count = socketsInRoom ? socketsInRoom.size : 0;

                    if (count > 0) {
                        currentIo.to(room).emit("notification", notification);
                        console.log(`[SocketIO Bridge] SUCCESS: Sent to ${room} (${count} clients).`);
                    } else {
                        console.log(`[SocketIO Bridge] SKIP: Room ${room} is empty.`);
                    }
                });
            }
        });

        (global as any).bridgeInitialized = true;
    }

    // Manual test trigger via URL
    if (test_broadcast && recipient_email) {
        console.log(`[SocketIO] MANUAL TEST for ${recipient_email}`);
        const testNotification = {
            title: "Test Connection",
            message: "If you see this, your socket bridge is working perfectly!",
            metadata: { recipientEmail: recipient_email }
        };
        notificationEmitter.emit(NOTIFICATION_EVENT, testNotification);
        return res.json({ status: "test_emitted", room: `user_${recipient_email}` });
    }

    res.end();
};

export default ioHandler;
