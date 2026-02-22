import { useState, useEffect } from 'react';
import TopupWallet from './TopupWallet';
import Spinner from './Spinner';

interface Transaction {
  type: 'CREDIT' | 'DEBIT';
  amount: number;
  description: string;
  transaction_date: string;
}

const MOCK_DRIVER_ID = 1;

export default function Wallet() {
  const [balance, setBalance] = useState<number | null>(null);
  const [history, setHistory] = useState<Transaction[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      setIsLoading(true);
      try {
        const [balanceRes, historyRes] = await Promise.all([
          fetch(`/api/wallet/${MOCK_DRIVER_ID}/balance`),
          fetch(`/api/wallet/${MOCK_DRIVER_ID}/history`),
        ]);
        const balanceData = await balanceRes.json();
        const historyData = await historyRes.json();
        setBalance(balanceData.balance);
        setHistory(historyData);
      } catch (error) {
        console.error('Failed to fetch wallet data:', error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchData();
  }, []);

  return (
    <div className="bg-slate-800 p-4 rounded-lg border border-slate-700 col-span-1 md:col-span-2">
      <h2 className="font-bold text-lg mb-3">Minha Carteira</h2>
      {isLoading ? (
        <Spinner />
      ) : (
        <div>
          <div className="mb-4">
            <p className="text-slate-400 text-sm">Saldo Atual</p>
            <p className="text-3xl font-bold text-emerald-400">
              {balance?.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
            </p>
          </div>
          <div>
            <h3 className="font-semibold mb-2">Histórico de Transações</h3>
            <ul className="space-y-2 max-h-32 overflow-y-auto pr-2">
              {history.map((item, index) => (
                <li key={index} className="flex justify-between items-center bg-slate-700 p-2 rounded-md text-sm">
                  <div>
                    <p className="font-semibold">{item.description}</p>
                    <p className="text-slate-400 text-xs">{new Date(item.transaction_date).toLocaleString('pt-BR')}</p>
                  </div>
                  <p className={`${item.type === 'CREDIT' ? 'text-emerald-400' : 'text-red-400'} font-bold`}>
                    {item.type === 'CREDIT' ? '+' : ''}{item.amount.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
                  </p>
                </li>
              ))}
            </ul>
          </div>
          <TopupWallet />
        </div>
      )}
    </div>
  );
}
