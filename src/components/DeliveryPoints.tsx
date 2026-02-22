import { useState, useEffect } from 'react';
import Spinner from './Spinner';

interface Point {
  id: number;
  address: string;
  lat: number;
  lng: number;
}

interface DeliveryPointsProps {
  points: Point[];
  setPoints: (points: Point[]) => void;
}

export default function DeliveryPoints({ points, setPoints }: DeliveryPointsProps) {
  const [newPointAddress, setNewPointAddress] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const addPoint = async () => {
    if (!newPointAddress.trim() || points.length >= 3) return;

    setIsLoading(true);
    setError(null);

    try {
      const response = await fetch(`/api/geocode?address=${encodeURIComponent(newPointAddress)}`);
      if (!response.ok) {
        const { error } = await response.json();
        throw new Error(error || 'Failed to find address');
      }
      const { latitude, longitude } = await response.json();

      const newPoint = { 
        id: Date.now(), 
        address: newPointAddress, 
        lat: latitude, 
        lng: longitude 
      };
      setPoints([...points, newPoint]);
      setNewPointAddress('');
    } catch (err: any) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  const removePoint = (id: number) => {
    setPoints(points.filter(p => p.id !== id));
  };

  return (
    <div className="bg-slate-800 p-4 rounded-lg border border-slate-700 space-y-3">
        <h2 className="font-bold text-lg">Pontos de Entrega</h2>
        <div className="flex space-x-2">
            <input 
                type="text"
                value={newPointAddress}
                onChange={(e) => setNewPointAddress(e.target.value)}
                placeholder="Adicionar um ponto de parada..."
                className="flex-grow bg-slate-700 border border-slate-600 rounded-md px-3 py-2 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
            <button onClick={addPoint} disabled={points.length >= 3} className="bg-emerald-500 hover:bg-emerald-600 disabled:bg-slate-600 text-white font-semibold px-4 py-2 rounded-md transition-colors">
                Adicionar
            </button>
        </div>
        {isLoading ? <Spinner /> : <ul className="space-y-2">
            {points.map((point, index) => (
                <li key={point.id} className="flex items-center justify-between bg-slate-700 p-2 rounded-md">
                    <span className="text-slate-300">{index + 1}. {point.address}</span>
                    <button onClick={() => removePoint(point.id)} className="text-red-400 hover:text-red-500 font-semibold">
                        Remover
                    </button>
                </li>
            ))}
        </ul>}
    </div>
  );
}
