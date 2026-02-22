import { WebSocketServer, WebSocket } from 'ws';
import { Server } from 'http';
import db from './database';

// Store connected drivers
const drivers = new Map<number, WebSocket>();

export function setupWebSockets(server: Server) {
    const wss = new WebSocketServer({ server });

    wss.on('connection', (ws, req) => {
        // For now, let's use a URL parameter for the driver ID
        const url = new URL(req.url || '', `http://${req.headers.host}`);
        const driverId = parseInt(url.searchParams.get('driverId') || '0', 10);

        if (!driverId) {
            console.log('Connection rejected: No driver ID');
            ws.close();
            return;
        }

        console.log(`Driver ${driverId} connected`);
        drivers.set(driverId, ws);

        ws.on('message', (message) => {
            try {
                const data = JSON.parse(message.toString());
                if (data.type === 'UPDATE_LOCATION') {
                    const { latitude, longitude } = data.payload;
                    console.log(`Location update for driver ${driverId}: ${latitude}, ${longitude}`);
                    
                    // Here you would update the database
                    const stmt = db.prepare('UPDATE drivers SET last_seen = CURRENT_TIMESTAMP WHERE id = ?');
                    stmt.run(driverId);

                    // Broadcast to all clients
                    wss.clients.forEach(client => {
                        if (client.readyState === WebSocket.OPEN) {
                            client.send(JSON.stringify({
                                type: 'DRIVER_LOCATION_UPDATE',
                                driverId,
                                payload: { lat: latitude, lng: longitude }
                            }));
                        }
                    });
                }
            } catch (error) {
                console.error('Failed to process message:', error);
            }
        });

        ws.on('close', () => {
            console.log(`Driver ${driverId} disconnected`);
            drivers.delete(driverId);
        });

        ws.on('error', (error) => {
            console.error(`WebSocket error for driver ${driverId}:`, error);
        });
    });

    console.log('WebSocket server is set up.');
}
