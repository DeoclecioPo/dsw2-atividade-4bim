import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { useAssinarNewsletter } from '../hooks/useAssinarNewsletter.js'
import { newsletterSchema } from '../schemas/newsletterSchema.js'

export default function AssinarNewsletter() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({ resolver: zodResolver(newsletterSchema) })
  const { mutate, isPending, isSuccess, isError } = useAssinarNewsletter()

  function enviar(dados) {
    mutate(dados, { onSuccess: () => reset() })
  }

  return (
    <form onSubmit={handleSubmit(enviar)} noValidate>
      <h1 className="text-2xl font-bold text-slate-900">Newsletter</h1>
      <p className="mt-2 text-slate-600">Receba as novidades da loja no seu email.</p>
      <label className="mt-6 block">
        <span className="text-sm font-medium text-slate-700">E-mail</span>
        <input
          type="email"
          placeholder="seuemail@exemplo.com"
          aria-invalid={Boolean(errors.email)}
          aria-describedby={errors.email ? 'email-erro' : undefined}
          {...register('email')}
          className={`mt-1 w-full rounded-md border px-3 py-2 outline-none focus:ring-2 focus:ring-indigo-200 ${errors.email ? 'border-red-500' : 'border-slate-300'}`}
        />
        {errors.email && (
          <span id="email-erro" className="mt-1 block text-sm text-red-600">
            {errors.email.message}
          </span>
        )}
      </label>
      <button
        type="submit"
        disabled={isPending}
        className="mt-6 w-full rounded-md bg-indigo-600 px-4 py-2 font-medium text-white hover:bg-indigo-700 disabled:opacity-60"
      >
        {isPending ? 'Enviando...' : 'Assinar'}
      </button>
      {isSuccess && (
        <p role="status" className="mt-4 rounded-md bg-green-50 p-3 text-sm text-green-700">
          Inscrição realizada com sucesso.
        </p>
      )}
      {isError && (
        <p role="alert" className="mt-4 rounded-md bg-red-50 p-3 text-sm text-red-700">
          Não foi possível concluir a inscrição. Tente novamente.
        </p>
      )}
    </form>
  )
}
