export default function DeliveryHistory() {
  // Mock data for now
  const deliveries = [
    { id: 1, client: 'Cliente A', value: 25.50, date: '2024-07-28' },
    { id: 2, client: 'Cliente B', value: 15.75, date: '2024-07-27' },
    { id: 3, client: 'Cliente C', value: 35.00, date: '2024-07-26' },
  ];

  return (
    <div className="bg-slate-800 p-4 rounded-lg border border-slate-700">
      <h2 className="font-bold text-lg mb-3">Histórico de Entregas</h2>
      <ul className="space-y-2">
        {deliveries.map(delivery => (
          <li key={delivery.id} className="flex justify-between items-center bg-slate-700 p-2 rounded-md text-sm">
            <div>
              <p className="font-semibold">{delivery.client}</p>
              <p className="text-slate-400 text-xs">{new Date(delivery.date).toLocaleDateString('pt-BR')}</p>
            </div>
            <p className="text-emerald-400 font-bold">
              {delivery.value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
}
