import { useMutation } from '@tanstack/react-query'
import { assinarNewsletter } from '../services/newsletterService.js'

export function useAssinarNewsletter() {
  return useMutation({ mutationFn: assinarNewsletter })
}
