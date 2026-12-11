export default function ModalEliminar({ titulo, cargando, onCancelar, onConfirmar }) {
  return (
    <div className="fixed inset-0 z-[1000] flex items-center justify-center p-4 bg-black/65 backdrop-blur-md">
      <div className="w-full max-w-[380px] rounded-[20px] p-7 border border-red-400/25 shadow-[0_24px_60px_rgba(0,0,0,0.6)]"
        style={{ background: 'rgba(15,23,42,0.95)' }}>
        <h4 className="text-lg font-extrabold text-red-400 mb-2">🗑️ {titulo}</h4>
        <p className="text-sm text-zinc-400">Esta acción no se puede deshacer.</p>
        <div className="mt-6 flex justify-end gap-2.5">
          <button onClick={onCancelar} className="px-5 py-2.5 rounded-[10px] text-sm font-bold bg-transparent text-zinc-400 border border-white/[0.15] hover:bg-white/[0.07] transition-colors">Cancelar</button>
          <button onClick={onConfirmar} disabled={cargando} className="px-5 py-2.5 rounded-[10px] text-sm font-bold text-white disabled:opacity-50 disabled:cursor-not-allowed transition-opacity"
            style={{ background: cargando ? 'rgba(248,113,113,0.4)' : 'linear-gradient(135deg, #f87171, #ef4444)' }}>
            {cargando ? 'Eliminando...' : 'Eliminar'}
          </button>
        </div>
      </div>
    </div>
  )
}