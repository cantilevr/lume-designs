// Fake wines, for the designs only.
export type Offer = { id: string; label?: { pt?: string; en?: string }; volumeMl: number; units: number; cents: number }
export type Wine = {
  id: string
  producer: string | null
  name: { pt?: string; en?: string } | null
  region: string | null
  grapes: string[]
  vintage: number | null
  alcohol: number | null
  notes: { pt?: string; en?: string } | null
  offers: Offer[]
  photo: string | null
  sheet: { name: string; bytes: number } | null
  status: 'DRAFT' | 'PUBLISHED'
  missing: ('producer' | 'alcohol' | 'name' | 'offers')[]
  version: number
}

const bottle = (glass: string, label: string) =>
  'data:image/svg+xml;utf8,' +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 160"><rect width="120" height="160" fill="#f4f1ec"/><path d="M52 10h16v30c0 6 14 12 14 26v82a4 4 0 0 1-4 4H42a4 4 0 0 1-4-4V66c0-14 14-20 14-26z" fill="${glass}"/><rect x="42" y="86" width="36" height="34" rx="2" fill="${label}"/></svg>`,
  )

export const photos = {
  red: bottle('#3b1c24', '#efe4d2'),
  white: bottle('#b9b77a', '#ffffff'),
  port: bottle('#2a1610', '#d8b36a'),
  sparkling: bottle('#25351f', '#e9e1c9'),
}

export const crasto: Wine = {
  id: '0193c1a2-0001-7000-8000-000000000001',
  producer: 'Quinta do Crasto',
  name: { pt: 'Reserva Vinhas Velhas', en: 'Reserva Old Vines' },
  region: 'Douro',
  grapes: ['Touriga Nacional', 'Touriga Franca', 'Tinta Roriz'],
  vintage: 2019,
  alcohol: 145,
  notes: {
    pt: 'Fruta preta madura, esteva e notas de cacau. Taninos firmes e um final longo.',
    en: 'Ripe black fruit, rockrose and cocoa. Firm tannins and a long finish.',
  },
  offers: [
    { id: 'o1', volumeMl: 750, units: 1, cents: 3250 },
    { id: 'o2', volumeMl: 1500, units: 1, cents: 7200 },
    { id: 'o3', volumeMl: 750, units: 6, cents: 18500 },
  ],
  photo: photos.red,
  sheet: { name: 'crasto-reserva-2019.pdf', bytes: 412_000 },
  status: 'PUBLISHED',
  missing: [],
  version: 7,
}

export const wines: Wine[] = [
  crasto,
  { ...crasto, id: 'w2', producer: 'Quinta do Vallado', name: { pt: 'Tinto' }, grapes: ['Touriga Franca', 'Tinta Roriz'], vintage: 2020, alcohol: 140, offers: [{ id: 'o4', volumeMl: 750, units: 1, cents: 1490 }, { id: 'o5', volumeMl: 750, units: 6, cents: 8400 }], sheet: null },
  { ...crasto, id: 'w3', producer: 'Niepoort', name: { pt: 'Redoma Branco' }, grapes: ['Rabigato', 'Códega', 'Viosinho'], vintage: 2021, alcohol: 130, offers: [{ id: 'o6', volumeMl: 750, units: 1, cents: 2400 }], photo: photos.white, sheet: null },
  { ...crasto, id: 'w4', producer: "Graham's", name: { pt: '10 Anos Tawny', en: '10 Year Old Tawny' }, region: 'Porto', grapes: [], vintage: null, alcohol: 200, offers: [{ id: 'o7', volumeMl: 750, units: 1, cents: 2990 }], photo: photos.port },
  { ...crasto, id: 'w5', producer: 'Soalheiro', name: { pt: 'Alvarinho' }, region: 'Monção e Melgaço', grapes: ['Alvarinho'], vintage: 2022, alcohol: 125, offers: [{ id: 'o8', volumeMl: 750, units: 1, cents: 1650 }], photo: null, status: 'DRAFT', sheet: null },
  { ...crasto, id: 'w6', producer: 'Luís Pato', name: { pt: 'Vinhas Velhas' }, region: 'Bairrada', grapes: ['Baga'], vintage: 2017, alcohol: null, offers: [{ id: 'o9', volumeMl: 750, units: 1, cents: 2200 }], photo: null, status: 'DRAFT', missing: ['alcohol'], sheet: null },
  { ...crasto, id: 'w7', producer: 'Murganheira', name: { pt: 'Bruto Reserva' }, region: 'Távora-Varosa', grapes: [], vintage: null, alcohol: 125, offers: [{ id: 'o10', volumeMl: 750, units: 1, cents: 1390 }], photo: photos.sparkling },
  { ...crasto, id: 'w8', producer: 'Herdade do Esporão', name: null, region: 'Alentejo', grapes: ['Aragonez', 'Trincadeira'], vintage: 2021, alcohol: null, offers: [], photo: null, status: 'DRAFT', missing: ['alcohol', 'name', 'offers'], sheet: null, notes: null },
]

export const drafts = wines.filter((w) => w.status === 'DRAFT')
export const sharedAddress = 'casa-ferreira'
