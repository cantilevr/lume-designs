import { casaFerreira } from '@/console/data'
import { HomeWithCellar, ImportPage, NewImport, SharedLink } from '@/console/cellar/Other'
import { Wines } from '@/console/cellar/Wines'
import { Shell, type ShellPage } from '@/console/Shell'
import type { Ctx, DesignState } from './states'

const inCellar = (ctx: Ctx, page: ShellPage, crumbs: string[], body: React.ReactNode, account = casaFerreira) => (
  <Shell t={ctx.t} lang={ctx.lang} account={account} otherAccounts={[]} page={page} crumbs={[account.name, ...crumbs]} open={ctx.open}>
    {body}
  </Shell>
)
const s = (group: string, id: string, label: string, route: string, note: string, render: (ctx: Ctx) => React.ReactNode): DesignState =>
  ({ app: 'console', group, id, label, route, note, render })

const W = '/accounts/{accountId}/cellar/wines'
const wines = (ctx: Ctx, state: Parameters<typeof Wines>[0]['state']) => inCellar(ctx, 'wines', ['Cellar', ctx.t.wines], <Wines lang={ctx.lang} state={state} />)
const link = (ctx: Ctx, state: Parameters<typeof SharedLink>[0]['state']) => inCellar(ctx, 'shared-link', [ctx.t.settings, ctx.t.sharedLink], <SharedLink lang={ctx.lang} state={state} />,
  state === 'cellar-off' ? { ...casaFerreira, products: ['menu'] } : state === 'no-whatsapp' ? { ...casaFerreira, whatsapp: null } : casaFerreira)
const newImport = (ctx: Ctx, state: Parameters<typeof NewImport>[0]['state']) => inCellar(ctx, 'import', ['Cellar', ctx.t.import], <NewImport lang={ctx.lang} state={state} />)
const anImport = (ctx: Ctx, state: Parameters<typeof ImportPage>[0]['state']) => inCellar(ctx, 'import', ['Cellar', ctx.t.import], <ImportPage lang={ctx.lang} state={state} />)
const home = (ctx: Ctx, state: Parameters<typeof HomeWithCellar>[0]['state']) => inCellar(ctx, 'home', [], <HomeWithCellar t={ctx.t} lang={ctx.lang} account={casaFerreira} state={state} />)

export const consoleCellarStates: DesignState[] = [
  s('Home', 'home-cellar', 'Cellar on', '/accounts/{accountId}', "The home with Cellar's card: the counts, the shared link, Open Cellar.", (c) => home(c, 'counts')),
  s('Home', 'home-cellar-empty', 'Cellar, no wines yet', '/accounts/{accountId}', 'The card with no wines yet, and Add a wine.', (c) => home(c, 'no-wines')),
  s('Home', 'home-cellar-failed', "Counts couldn't load", '/accounts/{accountId}', "The counts failed; the rest of the home shows.", (c) => home(c, 'failed')),

  s('Wines', 'wines', 'Wines', W, 'The table: drafts and published, with their badges; a draft without a name; a wine without a photo (a bottle on a muted square) or vintage.', (c) => wines(c, 'wines')),
  s('Wines', 'wines-more', 'More to load', W, 'More than one page: Load more under the table.', (c) => wines(c, 'more')),
  s('Wines', 'wines-loading-more', 'Loading more', W, "Load more's spinner, after the delay.", (c) => wines(c, 'loading-more')),
  s('Wines', 'wines-none', 'No wines yet', W, 'An account with no wines: add one, or import.', (c) => wines(c, 'none')),
  s('Wines', 'wines-no-match', 'No wines match', W, 'Filters that match nothing.', (c) => wines(c, 'no-match')),
  s('Wines', 'wines-no-address', 'No shared link yet', W, 'No address yet: the line under the title asks for one.', (c) => wines(c, 'no-address')),
  s('Wines', 'wines-no-whatsapp', 'No WhatsApp', W, 'The account has no WhatsApp: the notice above the table.', (c) => inCellar(c, 'wines', ['Cellar', c.t.wines], <Wines lang={c.lang} state="no-whatsapp" />, { ...casaFerreira, whatsapp: null })),
  s('Wines', 'wines-read-only', 'Without cellar:wines:add', W, 'No Add a wine; Import stays with cellar:imports:start.', (c) => wines(c, 'read-only')),
  s('Wines', 'wines-load-more-failed', "Couldn't load more", W, 'The alert under the table, with the reference and its copy button; Load more stays.', (c) => wines(c, 'load-more-failed')),

  s('Shared link', 'shared-link', 'Set', '/accounts/{accountId}/settings/shared-link', 'The address, and the Cellar link.', (c) => link(c, 'set')),
  s('Shared link', 'shared-link-none', 'None yet', '/accounts/{accountId}/settings/shared-link', 'No address yet.', (c) => link(c, 'none')),
  s('Shared link', 'shared-link-changing', 'Changing a set one', '/accounts/{accountId}/settings/shared-link', 'The dialog: old links stop working.', (c) => link(c, 'changing')),
  s('Shared link', 'shared-link-taken', 'Refused', '/accounts/{accountId}/settings/shared-link', 'Another account has it.', (c) => link(c, 'taken')),
  s('Shared link', 'shared-link-saving', "Saving, saved, couldn't save", '/accounts/{accountId}/settings/shared-link', "Save's spinner.", (c) => link(c, 'saving')),
  s('Shared link', 'shared-link-read-only', 'Without account:address:claim', '/accounts/{accountId}/settings/shared-link', 'Values only.', (c) => link(c, 'read-only')),
  s('Shared link', 'shared-link-no-whatsapp', 'No WhatsApp', '/accounts/{accountId}/settings/shared-link', "The Cellar line's warning.", (c) => link(c, 'no-whatsapp')),
  s('Shared link', 'shared-link-cellar-off', 'Cellar off', '/accounts/{accountId}/settings/shared-link', 'No Cellar line.', (c) => link(c, 'cellar-off')),

  s('Import', 'new-import', 'Nothing yet', '/accounts/{accountId}/cellar/imports/new', 'The drop zone.', (c) => newImport(c, 'nothing')),
  s('Import', 'new-import-dragging', 'Dragging over', '/accounts/{accountId}/cellar/imports/new', 'The drop zone highlighted.', (c) => newImport(c, 'dragging')),
  s('Import', 'new-import-uploading', 'Uploading', '/accounts/{accountId}/cellar/imports/new', 'Two at a time; Start waits.', (c) => newImport(c, 'uploading')),
  s('Import', 'new-import-uploaded', 'Uploaded', '/accounts/{accountId}/cellar/imports/new', 'Every file in: Start on.', (c) => newImport(c, 'uploaded')),
  s('Import', 'new-import-refused', 'A file refused before sending', '/accounts/{accountId}/cellar/imports/new', 'Too large, and the wrong type, on their rows.', (c) => newImport(c, 'refused')),
  s('Import', 'new-import-failed-upload', "A file that couldn't upload", '/accounts/{accountId}/cellar/imports/new', 'Its row, with Try again.', (c) => newImport(c, 'failed-upload')),
  s('Import', 'new-import-ten', 'Ten files', '/accounts/{accountId}/cellar/imports/new', 'The drop zone disabled.', (c) => newImport(c, 'ten')),
  s('Import', 'new-import-starting', 'Starting', '/accounts/{accountId}/cellar/imports/new', "Start's spinner.", (c) => newImport(c, 'starting')),
  s('Import', 'new-import-refused-on-start', 'A file refused on starting', '/accounts/{accountId}/cellar/imports/new', "Its row, with the API's sentence; Start stays off until it's removed.", (c) => newImport(c, 'refused-on-start')),
  s('Import', 'new-import-running', 'Another import running', '/accounts/{accountId}/cellar/imports/new', 'The alert above Start, with See the running import.', (c) => newImport(c, 'running')),
  s('Import', 'new-import-start-failed', "Couldn't start", '/accounts/{accountId}/cellar/imports/new', 'The alert, with the reference and its copy button.', (c) => newImport(c, 'start-failed')),

  s('An import', 'import-running', 'Running', '/accounts/{accountId}/cellar/imports/{importId}', 'Reading the files; the seller may leave.', (c) => anImport(c, 'running')),
  s('An import', 'import-taking-longer', 'Taking longer', '/accounts/{accountId}/cellar/imports/{importId}', 'Five minutes after it started.', (c) => anImport(c, 'taking-longer')),
  s('An import', 'import-too-much', 'Failed, too much', '/accounts/{accountId}/cellar/imports/{importId}', 'More than the model is sent at once.', (c) => anImport(c, 'too-much')),
  s('An import', 'import-done', 'Done', '/accounts/{accountId}/cellar/imports/{importId}', 'The drafts it made.', (c) => anImport(c, 'done')),
  s('An import', 'import-unreadable', 'Failed, unreadable', '/accounts/{accountId}/cellar/imports/{importId}', 'The model could not read them.', (c) => anImport(c, 'unreadable')),
  s('An import', 'import-no-wines', 'Failed, no wines', '/accounts/{accountId}/cellar/imports/{importId}', 'It found none.', (c) => anImport(c, 'no-wines')),
  s('An import', 'import-gone', 'Not found', '/accounts/{accountId}/cellar/imports/{importId}', 'Deleted 30 days after it finished.', (c) => anImport(c, 'gone')),
]
