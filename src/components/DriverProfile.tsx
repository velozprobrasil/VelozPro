export default function DriverProfile() {
  // Mock data for now
  const driver = {
    name: 'João Silva',
    avatar: 'https://i.pravatar.cc/150?u=joaosilva',
  };

  return (
    <div className="flex items-center space-x-4">
      <img src={driver.avatar} alt={driver.name} className="w-10 h-10 rounded-full" />
      <div>
        <p className="font-semibold text-white">{driver.name}</p>
        <p className="text-sm text-slate-400">Motorista</p>
      </div>
    </div>
  );
}
