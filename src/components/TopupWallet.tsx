import { useState } from 'react';

const MOCK_DRIVER_ID = 1;

export default function TopupWallet() {
  const [amount, setAmount] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [chargeInfo, setChargeInfo] = useState<{ qrCode: string, chargeId: string } | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isConfirming, setIsConfirming] = useState(false);

  const handleTopup = async () => {
    const topupAmount = parseFloat(amount);
    if (isNaN(topupAmount) || topupAmount <= 0) {
        setError('Por favor, insira um valor válido.');
        return;
    }

    setIsLoading(true);
    setError(null);
    setChargeInfo(null);

    try {
        const response = await fetch('/api/payments/pix-charge', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ driverId: MOCK_DRIVER_ID, amount: topupAmount }),
        });

        if (!response.ok) {
            throw new Error('Falha ao gerar cobrança PIX.');
        }

        const data = await response.json();
        setChargeInfo({ qrCode: data.qrCodePayload, chargeId: data.chargeId });

    } catch (err: any) {
        setError(err.message);
    } finally {
        setIsLoading(false);
    }
  };

  const handleConfirmPayment = async () => {
    if (!chargeInfo) return;

    setIsConfirming(true);
    setError(null);

    try {
        const response = await fetch('/api/payments/confirm-pix', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ chargeId: chargeInfo.chargeId }),
        });

        if (!response.ok) {
            throw new Error('Falha ao confirmar o pagamento.');
        }

        // Reset form and show success
        setChargeInfo(null);
        setAmount('');
        alert('Pagamento confirmado com sucesso!');
        // In a real app, you'd likely refetch wallet balance here

    } catch (err: any) {
        setError(err.message);
    } finally {
        setIsConfirming(false);
    }
  };

  return (
    <div className="mt-4 pt-4 border-t border-slate-700">
        <h3 className="font-semibold mb-2">Adicionar Saldo</h3>
        <div className="flex items-center space-x-2">
            <input 
                type="number"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="Valor da recarga"
                className="flex-grow bg-slate-700 border border-slate-600 rounded-md px-3 py-2 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
            <button onClick={handleTopup} disabled={isLoading} className="bg-emerald-500 hover:bg-emerald-600 disabled:bg-slate-600 text-white font-semibold px-4 py-2 rounded-md transition-colors">
                {isLoading ? 'Gerando...' : 'Recarregar'}
            </button>
        </div>
        {error && <p className="text-red-400 text-sm mt-2">{error}</p>}
        {chargeInfo && (
            <div className="mt-4 p-3 bg-slate-700 rounded-lg">
                <p className="text-sm text-slate-300">PIX QR Code gerado!</p>
                <p className="text-xs bg-slate-900 p-2 rounded-md mt-1 font-mono break-all">{chargeInfo.qrCode}</p>
                <p className="text-xs text-slate-400 mt-2">Aguardando pagamento... (simulação)</p>
                <button onClick={handleConfirmPayment} className="text-xs bg-green-600 hover:bg-green-700 text-white font-semibold px-3 py-1 mt-2 rounded-md w-full">
                    Simular Pagamento
                </button>
            </div>
        )}
    </div>
  );
}
