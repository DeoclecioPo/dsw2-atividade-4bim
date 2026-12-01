import { z } from 'zod'

export const produtoSchema = z.object({
  nome: z.string().trim().min(3, 'Informe um nome com pelo menos 3 caracteres.'),
  slug: z
    .string()
    .regex(/^[a-z0-9]+(-[a-z0-9]+)*$/, 'Use apenas letras minúsculas, números e hífens.'),
  preco: z.number('Informe o preço.').positive('O preço deve ser maior que zero.'),
  estoque: z
    .number('Informe a quantidade em estoque.')
    .int('Informe um número inteiro.')
    .min(0, 'O estoque não pode ser negativo.'),
  marca: z.string().trim(),
  modelo: z.string().trim(),
  descricao: z.string().trim().max(500, 'A descrição pode ter até 500 caracteres.'),
  capa: z.url('Informe um endereço válido.').or(z.literal('')),
})
