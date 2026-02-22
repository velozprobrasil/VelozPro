export default function Achievements() {
  // Mock data for now
  const achievements = [
    { id: 1, name: 'Entregador Mestre', description: 'Complete 100 entregas' },
    { id: 2, name: 'Rei da Gorjeta', description: 'Receba 50 gorjetas' },
    { id: 3, name: 'Navegador Noturno', description: 'Complete 25 entregas noturnas' },
  ];

  return (
    <div className="bg-slate-800 p-4 rounded-lg border border-slate-700">
      <h2 className="font-bold text-lg mb-3">Minhas Conquistas</h2>
      <ul className="space-y-2">
        {achievements.map(achievement => (
          <li key={achievement.id} className="bg-slate-700 p-2 rounded-md text-sm">
            <p className="font-semibold">{achievement.name}</p>
            <p className="text-slate-400 text-xs">{achievement.description}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
