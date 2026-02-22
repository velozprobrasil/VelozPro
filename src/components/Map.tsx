import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import HeatmapLayer from 'react-leaflet-heatmap-layer-v3';
import { useRealtimeLocation } from '../hooks/useRealtimeLocation';
import { useEffect, useState } from 'react';
import SearchAnimation from './SearchAnimation';
import { CSSTransition } from 'react-transition-group';

interface Point {
    id: number;
    address: string;
    lat: number;
    lng: number;
}

interface MapProps {
  isSearching: boolean;
  points: Point[];
}

export default function Map({ isSearching, points }: MapProps) {
    const { latitude, longitude, error } = useRealtimeLocation();
    const [otherDrivers, setOtherDrivers] = useState<Record<number, { lat: number, lng: number }>>({});

    const position: [number, number] = [latitude || -23.5505, longitude || -46.6333];

    if (error) {
        return <div className="h-[500px] bg-slate-800 rounded-lg flex items-center justify-center border border-slate-700 text-red-400">Error: {error}</div>;
    }

    useEffect(() => {
        const socket = new WebSocket(`ws://${window.location.host}?driverId=0`); // 0 for customer

        socket.onmessage = (event) => {
            const data = JSON.parse(event.data);
            if (data.type === 'DRIVER_LOCATION_UPDATE') {
                setOtherDrivers(prev => ({ ...prev, [data.driverId]: data.payload }));
            }
        };

        return () => socket.close();
    }, []);

    if (!latitude || !longitude) {
        return <div className="h-[500px] bg-slate-800 rounded-lg flex items-center justify-center border border-slate-700 text-slate-400">Obtendo sua localização...</div>;
    }

    return (
        <div className="h-[500px] rounded-lg overflow-hidden border border-slate-700 z-0 relative">
            <MapContainer key={`${latitude}-${longitude}`} center={position} zoom={15} scrollWheelZoom={true} style={{ height: '100%', width: '100%' }}>
                <TileLayer
                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                />
                {points.map(point => (
                    <Marker key={point.id} position={[point.lat, point.lng]}>
                        <Popup>
                            {point.address}
                        </Popup>
                    </Marker>
                ))}
                <HeatmapLayer
          points={points}
          longitudeExtractor={(m: Point) => m.lng}
          latitudeExtractor={(m: Point) => m.lat}
          intensityExtractor={() => 1}
        />
        <Marker position={position}>
                    <Popup>
                        Sua localização atual.
                    </Popup>
                </Marker>
                {Object.entries(otherDrivers).map(([id, pos]) => (
                    <Marker key={id} position={[pos.lat, pos.lng]}>
                        <Popup>Driver {id}</Popup>
                    </Marker>
                ))}
            </MapContainer>
            <CSSTransition in={isSearching} timeout={300} classNames="fade" unmountOnExit>
        <SearchAnimation />
      </CSSTransition>
        </div>
    );
}
