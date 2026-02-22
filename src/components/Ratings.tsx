export default function Ratings() {
  // Mock data for now
  const ratings = {
    average: 4.8,
    count: 125,
  };

  return (
    <div className="bg-slate-800 p-4 rounded-lg border border-slate-700">
      <h2 className="font-bold text-lg mb-3">Minhas Avaliações</h2>
      <div className="flex items-center space-x-2">
        <span className="text-3xl font-bold text-emerald-400">{ratings.average.toFixed(1)}</span>
        <div>
          <p className="text-slate-400 text-sm">Média de {ratings.count} avaliações</p>
          {/* Star rating component would go here */}
        </div>
      </div>
    </div>
  );
}
