// Every string on Console's screens, in both languages, as the screen docs will hold them.
export type Lang = 'pt' | 'en'

export const text = {
  pt: {
    home: 'Início',
    settings: 'Definições',
    details: 'Detalhes',
    yourAccounts: 'As suas contas',
    allAccounts: 'Todas as contas',
    language: 'Idioma',
    signOut: 'Terminar sessão',
    goHome: 'Ir para o início',
    productOffTitle: (product: string) => `${product} não está ativo`,
    productOffBody: (product: string, account: string) => `${product} não está ativo em ${account}.`,
    productOffOwner: 'Contacte o lume para o ativar.',
    toggleSidebar: 'Mostrar ou esconder o menu',
  },
  en: {
    home: 'Home',
    settings: 'Settings',
    details: 'Details',
    yourAccounts: 'Your accounts',
    allAccounts: 'All accounts',
    language: 'Language',
    signOut: 'Sign out',
    goHome: 'Go to home',
    productOffTitle: (product: string) => `${product} isn't on`,
    productOffBody: (product: string, account: string) => `${product} isn't on for ${account}.`,
    productOffOwner: 'Contact lume to turn it on.',
    toggleSidebar: 'Show or hide the menu',
  },
} satisfies Record<Lang, Record<string, unknown>>

export type Text = (typeof text)['en']
