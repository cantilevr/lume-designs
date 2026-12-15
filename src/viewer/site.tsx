import { Home, LegalText, NotFound, Services } from '@/site/Pages'
import type { Ctx, DesignState } from './states'

const s = (group: string, id: string, label: string, route: string, note: string, render: (ctx: Ctx) => React.ReactNode): DesignState =>
  ({ app: 'site', group, id, label, route, note, render })

export const siteStates: DesignState[] = [
  s('Home', 'site-home', 'Home', '/pt/, /en/', "What lume is, the contact, and the four legal texts. / redirects to one by the browser's language.", (c) => <Home lang={c.lang} phone={c.phone} />),
  s('Legal texts', 'site-text', 'A legal text', '/pt/privacy, /en/privacy', 'The title, the date it last changed, the body; in English, the note that the Portuguese text prevails. A table scrolls sideways within itself on a phone. The terms and the DPA look the same.', (c) => <LegalText lang={c.lang} phone={c.phone} />),
  s('Legal texts', 'site-services', 'The list of services', '/pt/services, /en/services', 'A short introduction and a row per service.', (c) => <Services lang={c.lang} phone={c.phone} />),
  s('Not found', 'site-not-found', 'Not found', 'Any other address', 'Both languages at once, since the address names neither.', (c) => <NotFound phone={c.phone} />),
]
