import { Cart, Catalogue, Missing, WinePage } from '@/cellar/Pages'
import type { Ctx, DesignState } from './states'

const s = (group: string, id: string, label: string, route: string, note: string, render: (ctx: Ctx) => React.ReactNode): DesignState =>
  ({ app: 'cellar', group, id, label, route, note, render })

export const cellarStates: DesignState[] = [
  s('Catalogue', 'catalogue', 'Wines', '/{address}', 'A seller\'s published wines, no prices, with the filters and the cart\'s count; more load as the buyer scrolls.', (c) => <Catalogue lang={c.lang} phone={c.phone} state="wines" />),
  s('Catalogue', 'catalogue-loading-more', 'Loading more', '/{address}', 'Scrolled near the end: the next 24 coming, a spinner under the grid.', (c) => <Catalogue lang={c.lang} phone={c.phone} state="loading-more" />),
  s('Catalogue', 'catalogue-load-more-failed', "Couldn't load more", '/{address}', 'The next wines failed: the line under the grid, with Try again.', (c) => <Catalogue lang={c.lang} phone={c.phone} state="load-more-failed" />),
  s('Catalogue', 'catalogue-none', 'No published wines', '/{address}', 'The seller has published nothing yet.', (c) => <Catalogue lang={c.lang} phone={c.phone} state="none" />),
  s('Catalogue', 'catalogue-no-match', 'No wines match', '/{address}?region=...', 'Filters that match nothing.', (c) => <Catalogue lang={c.lang} phone={c.phone} state="no-match" />),
  s('Catalogue', 'catalogue-no-whatsapp', 'No WhatsApp', '/{address}', 'A seller with no WhatsApp: no contact, no cart.', (c) => <Catalogue lang={c.lang} phone={c.phone} state="no-whatsapp" />),
  s('Catalogue', 'catalogue-one-language', 'One language', '/{address}', 'A seller who writes in one language: no PT and EN switch, the page in it whatever was asked.', (c) => <Catalogue lang={c.lang} phone={c.phone} state="wines" single />),
  s('A wine', 'shop-wine', 'A wine', '/{address}/{wineId}', 'Its photo, facts, notes, formats with Add, the sheet, Ask on WhatsApp.', (c) => <WinePage lang={c.lang} phone={c.phone} state="wine" />),
  s('A wine', 'shop-wine-bare', 'No photo, notes or sheet', '/{address}/{wineId}', 'Only what it has; a sparkling wine with no vintage or grapes.', (c) => <WinePage lang={c.lang} phone={c.phone} state="bare" />),
  s('A wine', 'shop-wine-added', 'Added', '/{address}/{wineId}', 'Added beside Add, and the count.', (c) => <WinePage lang={c.lang} phone={c.phone} state="added" />),
  s('A wine', 'shop-wine-full', 'Cart full', '/{address}/{wineId}', 'Thirty lines: Add disabled.', (c) => <WinePage lang={c.lang} phone={c.phone} state="full" />),
  s('A wine', 'shop-wine-gone', 'No longer published', '/{address}/{wineId}', 'A 404, with a link to the catalogue.', (c) => <WinePage lang={c.lang} phone={c.phone} state="gone" />),
  s('A wine', 'shop-wine-no-whatsapp', 'No WhatsApp', '/{address}/{wineId}', 'No Add, no Ask.', (c) => <WinePage lang={c.lang} phone={c.phone} state="no-whatsapp" />),
  s('A wine', 'shop-wine-one-language', 'One language', '/{address}/{wineId}', 'No PT and EN switch.', (c) => <WinePage lang={c.lang} phone={c.phone} state="wine" single />),
  s('Cart', 'cart', 'Lines', '/{address}/cart', 'The lines, the total, Send on WhatsApp.', (c) => <Cart lang={c.lang} phone={c.phone} state="lines" />),
  s('Cart', 'cart-empty', 'Empty', '/{address}/cart', 'Nothing in it yet.', (c) => <Cart lang={c.lang} phone={c.phone} state="empty" />),
  s('Cart', 'cart-dropped', 'Some dropped', '/{address}/cart', 'Wines no longer offered were taken out.', (c) => <Cart lang={c.lang} phone={c.phone} state="dropped" />),
  s('Cart', 'cart-one-language', 'One language', '/{address}/cart', 'No PT and EN switch.', (c) => <Cart lang={c.lang} phone={c.phone} state="lines" single />),
  s('Not found', 'catalogue-not-found', 'No such catalogue', '/{address}', 'An address that is no seller\'s, or Cellar off.', (c) => <Missing lang={c.lang} phone={c.phone} state="catalogue" />),
  s('Not found', 'page-not-found', 'Page not found', '/', 'Any other address.', (c) => <Missing lang={c.lang} phone={c.phone} state="page" />),
  s('Not found', 'error', 'The error page', 'Any', 'The API did not answer: 503.', (c) => <Missing lang={c.lang} phone={c.phone} state="error" />),
]
