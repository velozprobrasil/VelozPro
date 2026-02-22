import { useEffect, useRef } from 'react';

const MOCK_DRIVER_ID = 1;



export function useDriverLocation(isOnline: boolean) {
    const ws = useRef<WebSocket | null>(null);

  useEffect(() => {
    if (!isOnline && ws.current) {
      ws.current.close();
      ws.current = null;
    }
  }, [isOnline]);
    const intervalRef = useRef<NodeJS.Timeout | null>(null);

    useEffect(() => {
        if (isOnline) {
            // Connect WebSocket
            const protocol = window.location.protocol === 'https:' ? 'wss' : 'ws';
            const wsUrl = `${protocol}://${window.location.host}?driverId=${MOCK_DRIVER_ID}`;
            ws.current = new WebSocket(wsUrl);

            ws.current.onopen = () => {
                console.log('WebSocket connected for location updates.');
                // Send location immediately and then every 10 seconds
                sendLocation();
                intervalRef.current = setInterval(sendLocation, 10000);
            };

            ws.current.onclose = () => {
                console.log('WebSocket disconnected.');
                if (intervalRef.current) {
                    clearInterval(intervalRef.current);
                }
            };

            ws.current.onerror = (error) => {
                console.error('WebSocket error:', error);
            };

        } else {
            // Disconnect WebSocket
            if (ws.current) {
                ws.current.close();
            }
            if (intervalRef.current) {
                clearInterval(intervalRef.current);
            }
        }

        return () => {
            // Cleanup on unmount
            if (ws.current) {
                ws.current.close();
            }
            if (intervalRef.current) {
                clearInterval(intervalRef.current);
            }
        };
    }, [isOnline]);

    const sendLocation = () => {
        navigator.geolocation.getCurrentPosition(
            (position) => {
                if (ws.current && ws.current.readyState === WebSocket.OPEN) {
                    const { latitude, longitude } = position.coords;
                    ws.current.send(JSON.stringify({
                        type: 'UPDATE_LOCATION',
                        payload: { latitude, longitude }
                    }));
                }
            },
            (error) => {
                console.error('Error getting location:', error);
            }
        );
    };
}
