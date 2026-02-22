import { useSettings } from '../contexts/SettingsContext';

export default function Settings() {
  const { isDarkMode, setIsDarkMode, notificationsEnabled, setNotificationsEnabled } = useSettings();
  return (
    <div className="bg-slate-800 p-4 rounded-lg border border-slate-700">
      <h2 className="font-bold text-lg mb-3">Configurações</h2>
      <div className="space-y-4">
        <div>
          <label htmlFor="notifications" className="flex items-center justify-between">
            <span className="text-slate-300">Receber notificações de novas entregas</span>
            <input type="checkbox" id="notifications" className="form-checkbox h-5 w-5 text-emerald-500 bg-slate-700 border-slate-600 rounded focus:ring-emerald-500" checked={notificationsEnabled} onChange={() => setNotificationsEnabled(!notificationsEnabled)} />
          </label>
        </div>
        <div>
          <label htmlFor="dark-mode" className="flex items-center justify-between">
            <span className="text-slate-300">Modo escuro</span>
            <input type="checkbox" id="dark-mode" className="form-checkbox h-5 w-5 text-emerald-500 bg-slate-700 border-slate-600 rounded focus:ring-emerald-500" checked={isDarkMode} onChange={() => setIsDarkMode(!isDarkMode)} />
          </label>
        </div>
      </div>
    </div>
  );
}
