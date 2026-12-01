export default function AreaDeTexto({ rotulo, erro, ...props }) {
  return (
    <label className="block">
      <span className="text-sm font-medium text-slate-700">{rotulo}</span>
      <textarea
        rows={4}
        {...props}
        aria-invalid={Boolean(erro)}
        className={`mt-1 w-full rounded-md border px-3 py-2 outline-none focus:ring-2 focus:ring-indigo-200 ${erro ? 'border-red-500' : 'border-slate-300'}`}
      />
      {erro && <span className="mt-1 block text-sm text-red-600">{erro.message}</span>}
    </label>
  )
}
