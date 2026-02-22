import { useState, useEffect } from 'react';

interface GeolocationState {
  latitude: number | null;
  longitude: number | null;
  error: string | null;
}

export function useGeolocation() {
  const [location, setLocation] = useState<GeolocationState>({ latitude: null, longitude: null, error: null });

  useEffect(() => {
    if (!navigator.geolocation) {
      setLocation(loc => ({ ...loc, error: 'Geolocation is not supported by your browser.' }));
      return;
    }

    const successHandler = (position: GeolocationPosition) => {
      setLocation({ latitude: position.coords.latitude, longitude: position.coords.longitude, error: null });
    };

    const errorHandler = (error: GeolocationPositionError) => {
      setLocation(loc => ({ ...loc, error: error.message }));
    };

    const watchId = navigator.geolocation.watchPosition(successHandler, errorHandler, {
      enableHighAccuracy: true,
      timeout: 10000,
      maximumAge: 0,
    });

    return () => navigator.geolocation.clearWatch(watchId);

  }, []);

  return location;
}
