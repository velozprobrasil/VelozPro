import { useState } from 'react';
import { SettingsProvider } from './contexts/SettingsContext';
import Map from './components/Map';
import Wallet from './components/Wallet';
import DriverControls from './components/DriverControls';
import DeliveryPoints from './components/DeliveryPoints';
import NoResults from './components/NoResults';
import WebSocketStatus from './components/WebSocketStatus';
import { Toaster } from 'react-hot-toast';
import About from './components/About';
import Footer from './components/Footer';
import DriverProfile from './components/DriverProfile';
import DeliveryHistory from './components/DeliveryHistory';
import Ratings from './components/Ratings';
import Achievements from './components/Achievements';
import Dashboard from './components/Dashboard';

export default function App() {
  const [isSearching, setIsSearching] = useState(false);
  const [deliveryPoints, setDeliveryPoints] = useState([
    { id: 1, address: 'Ponto de Coleta Principal', lat: -23.5505, lng: -46.6333 }
  ]);
  const [showAbout, setShowAbout] = useState(false);
  

  return (
    <SettingsProvider>
      <main className="bg-slate-900 text-white min-h-screen font-sans">
      {showAbout && <About onClose={() => setShowAbout(false)} />}
      <Toaster />
      <WebSocketStatus />
      <div className="container mx-auto p-4 max-w-4xl">
        <header className="text-center mb-8">
        <div className="flex justify-end mb-4">
          <DriverProfile />
        </div>
          <h1 className="text-4xl font-bold tracking-tight text-emerald-400">
            VelozPro
          </h1>
          <p className="text-slate-400">sua entrega agora aqui é mais Barata</p>
          <div className="flex justify-center items-center mt-4 space-x-4">
            <button onClick={() => setShowAbout(true)} className="bg-slate-800 hover:bg-slate-700 text-white font-semibold px-4 py-2 rounded-md transition-colors">
              Sobre
            </button>
          </div>
        </header>
        <div className="space-y-6">
          <Map isSearching={isSearching} points={deliveryPoints} />
          <DeliveryPoints points={deliveryPoints} setPoints={setDeliveryPoints} />
          <Dashboard />
        </div>
      </div>
    <Footer />
      </main>
    </SettingsProvider>
  );
}
