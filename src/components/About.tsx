export default function About({ onClose }: { onClose: () => void }) {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-slate-800 p-6 rounded-lg max-w-sm w-full">
        <h2 className="text-2xl font-bold mb-4">Sobre o EntregaPro</h2>
        <p className="text-slate-400 mb-4">
          Este é um marketplace de entregas em tempo real que conecta entregadores a clientes de forma eficiente e transparente.
        </p>
        <button onClick={onClose} className="bg-emerald-500 hover:bg-emerald-600 text-white font-semibold px-4 py-2 rounded-md w-full">
          Fechar
        </button>
      </div>
    </div>
  );
}
