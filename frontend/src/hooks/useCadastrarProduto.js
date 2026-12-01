import { useMutation } from '@tanstack/react-query'
import { cadastrarProduto } from '../services/produtoService.js'

export function useCadastrarProduto() {
  return useMutation({ mutationFn: cadastrarProduto })
}
