import { useState } from 'react';
import TabButton from './TabButton';
import Wallet from './Wallet';
import DeliveryHistory from './DeliveryHistory';
import Ratings from './Ratings';
import Achievements from './Achievements';
import Support from './Support';
import Settings from './Settings';

type Tab = 'wallet' | 'history' | 'ratings' | 'achievements' | 'support' | 'settings';

export default function Dashboard() {
  const [activeTab, setActiveTab] = useState<Tab>('wallet');

  const renderContent = () => {
    switch (activeTab) {
      case 'history':
        return <DeliveryHistory />;
      case 'ratings':
        return <Ratings />;
      case 'achievements':
        return <Achievements />;
      case 'support':
        return <Support />;
      case 'settings':
        return <Settings />;
      case 'wallet':
      default:
        return <Wallet />;
    }
  };

  return (
    <div className="bg-slate-800 p-4 rounded-lg border border-slate-700">
      <div className="flex space-x-2 mb-4 border-b border-slate-700 pb-2">
        <TabButton label="Carteira" isActive={activeTab === 'wallet'} onClick={() => setActiveTab('wallet')} />
        <TabButton label="Histórico" isActive={activeTab === 'history'} onClick={() => setActiveTab('history')} />
        <TabButton label="Avaliações" isActive={activeTab === 'ratings'} onClick={() => setActiveTab('ratings')} />
        <TabButton label="Conquistas" isActive={activeTab === 'achievements'} onClick={() => setActiveTab('achievements')} />
        <TabButton label="Suporte" isActive={activeTab === 'support'} onClick={() => setActiveTab('support')} />
        <TabButton label="Configurações" isActive={activeTab === 'settings'} onClick={() => setActiveTab('settings')} />
      </div>
      <div>
        {renderContent()}
      </div>
    </div>
  );
}
