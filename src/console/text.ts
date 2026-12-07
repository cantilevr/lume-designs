// Every string on Console's screens, in both languages, as the screen docs will hold them.
export type Lang = 'pt' | 'en'

export const text = {
  pt: {},
  en: {},
}

export type Text = (typeof text)['en']
