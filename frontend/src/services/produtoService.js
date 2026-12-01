import { api } from '../lib/api.js'

export async function cadastrarProduto(dados) {
  const resposta = await api.post('/produtos', dados)
  return resposta.data
}
