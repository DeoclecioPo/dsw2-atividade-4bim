import { Link } from 'react-router'

const paginas = [
  {
    titulo: 'Ver produtos',
    descricao: 'Confira os produtos cadastrados no catálogo.',
    destino: '/produtos',
    destaque: true,
  },
  {
    titulo: 'Cadastrar produto',
    descricao: 'Adicione um novo produto ao catálogo.',
    destino: '/cadastrar-produto',
  },
  {
    titulo: 'Assinar newsletter',
    descricao: 'Cadastre seu e-mail para receber novidades.',
    destino: '/assinar-newsletter',
  },
]

export default function Inicio() {
  return (
    <main className="min-h-screen bg-slate-950 px-6 py-12 text-white sm:py-20">
      <div className="mx-auto max-w-5xl">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-indigo-300">
          Loja · Catálogo
        </p>
        <h1 className="mt-4 max-w-2xl text-4xl font-bold tracking-tight sm:text-6xl">
          O que você quer fazer?
        </h1>
        <p className="mt-4 max-w-xl text-lg leading-8 text-slate-300">
          Acesse as páginas da loja ou veja os produtos cadastrados.
        </p>

        <nav aria-label="Páginas do site" className="mt-10 grid gap-4 sm:grid-cols-2">
          {paginas.map((pagina) => (
            <Link
              key={pagina.destino}
              to={pagina.destino}
              className={`group rounded-2xl border p-6 transition hover:-translate-y-1 hover:border-indigo-400 hover:bg-slate-800 ${pagina.destaque ? 'border-indigo-400 bg-indigo-950/60 sm:col-span-2' : 'border-slate-700 bg-slate-900'}`}
            >
              <span className="text-xl font-semibold">{pagina.titulo}</span>
              <p className="mt-2 text-slate-300">{pagina.descricao}</p>
              <span className="mt-6 inline-block font-medium text-indigo-300 group-hover:text-white">
                Acessar <span aria-hidden="true">→</span>
              </span>
            </Link>
          ))}
        </nav>
      </div>
    </main>
  )
}
