import { useState } from 'react';
import { useSettings } from '../contexts/SettingsContext';
import toast from 'react-hot-toast';
import { Motorcycle } from './icons/Motorcycle';
import { useDriverLocation } from '../hooks/useDriverLocation';

export default function DriverControls() {
  const [isOnline, setIsOnline] = useState(false);
  const [delivery, setDelivery] = useState<{ id: number; client: string; value: number } | null>(null);
  const { notificationsEnabled } = useSettings();
  const [isLoading, setIsLoading] = useState(false);

  useDriverLocation(isOnline);

  const handleAccept = () => {
    // Logic to accept the delivery
    if (notificationsEnabled) toast.success('Entrega aceita com sucesso!');
    setDelivery(null);
  };

  const handleDecline = () => {
    // Logic to decline the delivery
    if (notificationsEnabled) toast.error('Entrega recusada.');
    setDelivery(null);
  };

  const toggleOnlineStatus = async () => {
    setIsLoading(true);
    try {
      // Using a mock driver ID for now
      const response = await fetch('/api/drivers/1/status', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ isOnline: !isOnline }),
      });
      if (!response.ok) {
        throw new Error('Failed to update status');
      }
      const data = await response.json();
      setIsOnline(data.isOnline);
      if (notificationsEnabled) toast.success(`Status alterado para ${data.isOnline ? 'Online' : 'Offline'}`);
    } catch (error) {
      console.error("Error toggling driver status:", error);
      // Optionally, revert state or show an error message
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="bg-slate-800 p-4 rounded-lg border border-slate-700">
      {delivery && (
        <div className="mb-4 p-3 bg-slate-700 rounded-lg">
          <h3 className="font-semibold">Nova Entrega!</h3>
          <p className="text-sm text-slate-300">Cliente: {delivery.client}</p>
          <p className="text-sm text-slate-300">Valor: R$ {delivery.value.toFixed(2)}</p>
          <div className="flex justify-end space-x-2 mt-2">
            <button onClick={handleDecline} className="text-xs bg-red-600 hover:bg-red-700 text-white font-semibold px-3 py-1 rounded-md">Recusar</button>
            <button onClick={handleAccept} className="text-xs bg-green-600 hover:bg-green-700 text-white font-semibold px-3 py-1 rounded-md">Aceitar</button>
          </div>
        </div>
      )}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-3">
            <Motorcycle className="w-8 h-8 text-slate-400" />
            <div>
                <h2 className="font-bold text-lg">Modo Entregador</h2>
                <p className={`text-sm font-semibold ${isOnline ? 'text-emerald-400' : 'text-slate-400'}`}>
                    {isOnline ? 'ONLINE' : 'OFFLINE'}
                </p>
            </div>
        </div>
        <button 
          onClick={toggleOnlineStatus}
          disabled={isLoading}
          className={`relative inline-flex items-center h-6 rounded-full w-11 transition-colors duration-200 ${isOnline ? 'bg-emerald-500' : 'bg-slate-600'} disabled:opacity-50`}>
          <span
            className={`inline-block w-4 h-4 transform bg-white rounded-full transition-transform duration-200 ${isOnline ? 'translate-x-6' : 'translate-x-1'}`}
          />
        </button>
      </div>
      <button onClick={() => setDelivery({ id: Date.now(), client: 'Cliente Fantasma', value: Math.random() * 100 })} className="text-xs bg-blue-600 hover:bg-blue-700 text-white font-semibold px-3 py-1 mt-2 rounded-md w-full">
        Simular Nova Entrega
      </button>
    </div>
  );
}
