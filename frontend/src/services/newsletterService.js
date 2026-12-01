import { api } from '../lib/api.js'

export async function assinarNewsletter(dados) {
  const resposta = await api.post('/newsletter', dados)
  return resposta.data
}
