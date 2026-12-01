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
    <main className="min-h-screen px-4 py-10 sm:px-6 sm:py-16">
      <div className="mx-auto max-w-3xl">
        <h1 className="text-2xl font-bold text-slate-900">
          O que você quer fazer?
        </h1>

        <p className="mt-3 leading-7 text-slate-600">
          Acesse as páginas da loja ou veja os produtos cadastrados.
        </p>

        <nav
          aria-label="Páginas do site"
          className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2"
        >
          {paginas.map((pagina) => (
            <Link
              key={pagina.destino}
              to={pagina.destino}
              className={`group rounded-md border p-5 transition-colors hover:border-indigo-400 hover:bg-indigo-50 ${
                pagina.destaque
                  ? 'border-indigo-300 bg-indigo-50 sm:col-span-2'
                  : 'border-slate-200 bg-white'
              }`}
            >
              <span className="text-lg font-semibold text-slate-900">
                {pagina.titulo}
              </span>

              <p className="mt-2 text-sm leading-6 text-slate-600">
                {pagina.descricao}
              </p>

              <span className="mt-5 inline-block font-medium text-indigo-600 group-hover:text-indigo-800">
                Acessar <span aria-hidden="true">→</span>
              </span>
            </Link>
          ))}
        </nav>
      </div>
    </main>
  )
}