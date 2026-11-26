// Each email's copy, in both languages, as lume-api's emails.md will hold it.
import type { Lang } from '@/console/text'

export type EmailKind = 'sign-in' | 'invite'

type Copy = {
  subject: string
  preview: string
  heading: string
  body: string
  button: string
  fallback: string
  safety: string
  footer: string
}

export const emailText: Record<EmailKind, Record<Lang, (v: { name: string; accountName: string }) => Copy>> = {
  'sign-in': {
    en: ({ name }) => ({
      subject: 'Your link to sign in to lume',
      preview: 'It works for 15 minutes.',
      heading: 'Sign in to lume',
      body: `Hi ${name}, use this button to sign in. It works once, for 15 minutes.`,
      button: 'Sign in to lume',
      fallback: "If the button doesn't work, copy this address into your browser:",
      safety: "If you didn't ask to sign in, ignore this email.",
      footer: 'lume · You got this email because someone asked to sign in with this address.',
    }),
    pt: ({ name }) => ({
      subject: 'O seu link para entrar no lume',
      preview: 'Funciona durante 15 minutos.',
      heading: 'Entrar no lume',
      body: `Olá ${name}, use este botão para entrar. Funciona uma vez, durante 15 minutos.`,
      button: 'Entrar no lume',
      fallback: 'Se o botão não funcionar, copie este endereço para o navegador:',
      safety: 'Se não pediu para entrar, ignore este email.',
      footer: 'lume · Recebeu este email porque alguém pediu para entrar com este endereço.',
    }),
  },
  invite: {
    en: ({ name, accountName }) => ({
      subject: `You're invited to ${accountName} on lume`,
      preview: 'You can sign in now.',
      heading: 'Welcome to lume',
      body: `Hi ${name}, you can now manage ${accountName} on lume. Use this button to sign in. It works once, for 7 days.`,
      button: 'Sign in to lume',
      fallback: "If the button doesn't work, copy this address into your browser:",
      safety: "If you weren't expecting this, ignore this email.",
      footer: 'lume · You got this email because you were given access to an account on lume.',
    }),
    pt: ({ name, accountName }) => ({
      subject: `Tem um convite para ${accountName} no lume`,
      preview: 'Já pode entrar.',
      heading: 'Boas-vindas ao lume',
      body: `Olá ${name}, já pode gerir ${accountName} no lume. Use este botão para entrar. Funciona uma vez, durante 7 dias.`,
      button: 'Entrar no lume',
      fallback: 'Se o botão não funcionar, copie este endereço para o navegador:',
      safety: 'Se não estava à espera deste email, ignore-o.',
      footer: 'lume · Recebeu este email porque recebeu um convite para uma conta no lume.',
    }),
  },
}
