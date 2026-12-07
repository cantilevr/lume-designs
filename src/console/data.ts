// Fake data, for the designs only.
export type Product = 'cellar' | 'menu'

export const productName: Record<Product, string> = { cellar: 'Cellar', menu: 'Menu' }

export type Account = {
  id: string
  name: string
  initials: string
  logo: boolean
  whatsapp: string | null
  products: Product[]
}

export const casaFerreira: Account = {
  id: '0193b0c4-7d1e-7c3a-9f2e-5a8d1e2f3a4b',
  name: 'Casa Ferreira',
  initials: 'CF',
  logo: true,
  whatsapp: '+351 912 345 678',
  products: ['cellar', 'menu'],
}

export const casaFerreiraEmpty: Account = { ...casaFerreira, logo: false, whatsapp: null, products: [] }

export const adegaDoPorto: Account = {
  id: '0193b0c5-1a2b-7c3d-8e4f-6a7b8c9d0e1f',
  name: 'Adega do Porto',
  initials: 'AP',
  logo: false,
  whatsapp: '+351 913 222 111',
  products: ['cellar'],
}

export const me = { name: 'Ana Ferreira', email: 'ana@casa.pt', initials: 'AF' }

// A logo drawn inline, standing in for an uploaded one.
export const logoUrl =
  'data:image/svg+xml;utf8,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" fill="#6b2d3c"/><path d="M22 14h20l-3 18a9 9 0 0 1-14 0z" fill="#f3e6d8"/><rect x="31" y="32" width="2" height="12" fill="#f3e6d8"/><rect x="24" y="44" width="16" height="3" rx="1.5" fill="#f3e6d8"/></svg>',
  )
