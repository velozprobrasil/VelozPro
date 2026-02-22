import { useEffect, useRef } from 'react';
import { useGeolocation } from './useGeolocation';

const MOCK_DRIVER_ID = 1;

export function useRealtimeLocation() {
    const { latitude, longitude, error } = useGeolocation();
    const ws = useRef<WebSocket | null>(null);

    useEffect(() => {
        if (latitude && longitude) {
            if (!ws.current || ws.current.readyState === WebSocket.CLOSED) {
                // Connect to WebSocket server
                const socket = new WebSocket(`ws://${window.location.host}?driverId=${MOCK_DRIVER_ID}`);
                ws.current = socket;

                socket.onopen = () => {
                    console.log('WebSocket connected');
                };

                socket.onclose = () => {
                    console.log('WebSocket disconnected');
                };

                socket.onerror = (error) => {
                    console.error('WebSocket error:', error);
                };
            }

            if (ws.current.readyState === WebSocket.OPEN) {
                ws.current.send(JSON.stringify({
                    type: 'UPDATE_LOCATION',
                    payload: { latitude, longitude }
                }));
            }
        }

        return () => {
            if (ws.current && ws.current.readyState === WebSocket.OPEN) {
                ws.current.close();
            }
        };
    }, [latitude, longitude]);

    return { latitude, longitude, error };
}
