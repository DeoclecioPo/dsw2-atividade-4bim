import { useQuery } from '@tanstack/react-query'
import { Link } from 'react-router'
import { api } from '../lib/api.js'

async function buscarProdutos() {
  const resposta = await api.get('/produtos')
  return resposta.data
}

const moeda = new Intl.NumberFormat('pt-BR', {
  style: 'currency',
  currency: 'BRL',
})

export default function Produtos() {
  const { data: produtos, isPending, isError } = useQuery({
    queryKey: ['produtos'],
    queryFn: buscarProdutos,
  })

  return (
    <section>
      <Link to="/" className="text-sm font-medium text-indigo-600 hover:text-indigo-800">
        ← Início
      </Link>
      <div className="mt-4 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-sm font-semibold uppercase tracking-wider text-indigo-600">Catálogo</p>
          <h1 className="mt-1 text-3xl font-bold text-slate-900">Produtos cadastrados</h1>
        </div>
        <Link
          to="/cadastrar-produto"
          className="rounded-md bg-indigo-600 px-4 py-2 font-medium text-white hover:bg-indigo-700"
        >
          Cadastrar produto
        </Link>
      </div>

      {isPending && <p role="status" className="mt-8 text-slate-600">Carregando produtos...</p>}
      {isError && (
        <p role="alert" className="mt-8 rounded-md bg-red-50 p-4 text-red-700">
          Não foi possível carregar os produtos. Tente novamente.
        </p>
      )}
      {!isPending && !isError && produtos.length === 0 && (
        <div className="mt-8 rounded-xl border border-dashed border-slate-300 p-8 text-center">
          <p className="font-medium text-slate-800">Ainda não há produtos cadastrados.</p>
          <Link to="/cadastrar-produto" className="mt-2 inline-block text-indigo-600 hover:underline">
            Cadastrar o primeiro produto
          </Link>
        </div>
      )}
      {produtos?.length > 0 && (
        <ul className="mt-8 grid gap-5 sm:grid-cols-2">
          {produtos.map((produto) => (
            <li key={produto.id} className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
              {produto.capa ? (
                <img src={produto.capa} alt={produto.nome} className="h-48 w-full bg-slate-100 object-cover" />
              ) : (
                <div aria-hidden="true" className="grid h-48 place-items-center bg-slate-100 text-slate-400">
                  Sem foto
                </div>
              )}
              <div className="p-5">
                <div className="flex items-start justify-between gap-3">
                  <h2 className="text-lg font-semibold text-slate-900">{produto.nome}</h2>
                  <span className="shrink-0 font-semibold text-indigo-700">{moeda.format(produto.preco)}</span>
                </div>
                {(produto.marca || produto.modelo) && (
                  <p className="mt-1 text-sm text-slate-500">
                    {[produto.marca, produto.modelo].filter(Boolean).join(' · ')}
                  </p>
                )}
                {produto.descricao && <p className="mt-3 text-sm leading-6 text-slate-600">{produto.descricao}</p>}
                <p className="mt-4 text-sm text-slate-500">
                  {produto.estoque} {produto.estoque === 1 ? 'unidade' : 'unidades'} em estoque
                </p>
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}
