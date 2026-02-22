import { useState, useEffect } from 'react';

const MOCK_DRIVER_ID = 1; // Or get from context/auth

export default function WebSocketStatus() {
  const [status, setStatus] = useState('Desconectado');

  useEffect(() => {
    const socket = new WebSocket(`ws://${window.location.host}?driverId=${MOCK_DRIVER_ID}`);

    socket.onopen = () => setStatus('Conectado');
    socket.onclose = () => setStatus('Desconectado');
    socket.onerror = () => setStatus('Erro');

    // Cleanup on component unmount
    return () => {
      if (socket.readyState === 1) { // OPEN
        socket.close();
      }
    };
  }, []);

  const getStatusColor = () => {
    switch (status) {
      case 'Conectado':
        return 'bg-green-500';
      case 'Erro':
        return 'bg-red-500';
      default:
        return 'bg-slate-500';
    }
  };

  return (
    <div className="fixed bottom-4 right-4 text-white text-xs py-1 px-3 rounded-full flex items-center shadow-lg bg-slate-800 border border-slate-700">
      <span className={`w-2 h-2 rounded-full mr-2 ${getStatusColor()}`}></span>
      <span>{status}</span>
    </div>
  );
}
