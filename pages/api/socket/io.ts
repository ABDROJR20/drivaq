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
    if (!res.socket.server.io) {
        console.log("[SocketIO] INITIALIZING SERVER...");
        const path = "/api/socket/io";
        const httpServer: NetServer = res.socket.server as any;
        const io = new ServerIO(httpServer, {
            path: path,
            addTrailingSlash: false,
            cors: { origin: "*", methods: ["GET", "POST"] },
            pingInterval: 25000,
            pingTimeout: 10000,
        });

        io.on("connection", (socket: any) => {
            console.log(`[SocketIO] New connection: ${socket.id}`);

            socket.on("identify", (userId: string) => {
                if (!userId || userId === 'undefined') return;
                socket.join(`user_${userId}`);
                console.log(`[SocketIO] Client ${socket.id} joined room: user_${userId}`);
                socket.emit("identified", { userId });
            });

            socket.on("disconnect", () => {
                console.log(`[SocketIO] Client disconnected: ${socket.id}`);
            });
        });

        res.socket.server.io = io;
        (global as any).ioInstance = io;

        // Bridge setup (Only once per server initialization)
        // if (notificationEmitter) {
        //     notificationEmitter.removeAllListeners(NOTIFICATION_EVENT);
        //     notificationEmitter.on(NOTIFICATION_EVENT, (rawNotification: any) => {
        //         const notification = rawNotification.toObject ? rawNotification.toObject() : rawNotification;
        //         const recipientId = notification.recipientId?.toString();
        //         const recipientEmail = notification.metadata?.recipientEmail?.toLowerCase();

        //         const targetRooms = new Set<string>();
        //         if (recipientId) targetRooms.add(`user_${recipientId}`);
        //         if (recipientEmail) targetRooms.add(`user_${recipientEmail}`);

        //         const ioInstance = (global as any).ioInstance;
        //         if (ioInstance && targetRooms.size > 0) {
        //             const activeRooms = Array.from(targetRooms).filter(room => {
        //                 const clients = ioInstance.sockets.adapter.rooms.get(room);
        //                 return clients && clients.size > 0;
        //             });

        //             if (activeRooms.length > 0) {
        //                 console.log(`[SocketIO Bridge] Sending "${notification.title}" to ${activeRooms.join(', ')}`);
        //                 ioInstance.to(activeRooms).emit("notification", notification);
        //             }
        //         }
        //     });
        //     console.log("[SocketIO Bridge] Listener registered.");
        // }
    }

    res.end();
};

export default ioHandler;
