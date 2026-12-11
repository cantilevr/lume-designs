import { casaFerreira } from '@/console/data'
import { HomeWithCellar, ImportPage, NewImport, SharedLink } from '@/console/cellar/Other'
import { AddWine, WinePage } from '@/console/cellar/Wine'
import { Wines } from '@/console/cellar/Wines'
import { Languages } from '@/console/Languages'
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
const L = '/accounts/{accountId}/settings/languages'
const langs = (ctx: Ctx, state: Parameters<typeof Languages>[0]['state']) => inCellar(ctx, 'languages', [ctx.t.settings, ctx.t.languages], <Languages lang={ctx.lang} state={state} />)
const wines = (ctx: Ctx, state: Parameters<typeof Wines>[0]['state']) => inCellar(ctx, 'wines', ['Cellar', ctx.t.wines], <Wines lang={ctx.lang} state={state} />)
const add = (ctx: Ctx, state: Parameters<typeof AddWine>[0]['state']) => inCellar(ctx, 'wines', ['Cellar', ctx.t.wines, ctx.lang === 'pt' ? 'Adicionar vinho' : 'Add a wine'], <AddWine lang={ctx.lang} state={state} />)
const wine = (ctx: Ctx, state: Parameters<typeof WinePage>[0]['state']) => inCellar(ctx, 'wines', ['Cellar', ctx.t.wines, 'Quinta do Crasto'], <WinePage lang={ctx.lang} state={state} />)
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

  s('Add a wine', 'add-wine', 'Empty', `${W}/new`, 'A new wine: everything empty, one 750 ml format without a price.', (c) => add(c, 'empty')),
  s('Add a wine', 'add-wine-filled', 'Changed', `${W}/new`, 'Filled in, before Save.', (c) => add(c, 'filled')),
  s('Add a wine', 'add-wine-one-language', 'One language', `${W}/new`, 'An account with one language: name and notes are plain fields, no PT and EN switch.', (c) => inCellar(c, 'wines', ['Cellar', c.t.wines, c.lang === 'pt' ? 'Adicionar vinho' : 'Add a wine'], <AddWine lang={c.lang} state="filled" single />)),
  s('Add a wine', 'add-wine-suggestions', 'Suggestions', `${W}/new`, 'Typing a producer: what the seller typed before.', (c) => add(c, 'suggestions')),
  s('Add a wine', 'add-wine-no-suggestions', 'No suggestions', `${W}/new`, 'Nothing typed before matches.', (c) => add(c, 'no-suggestions')),
  s('Add a wine', 'add-wine-refused-en', 'A refusal in English', `${W}/new`, "The English name too long: shown in English, the EN switch marked.", (c) => add(c, 'refused-en')),
  s('Add a wine', 'add-wine-refused-format', 'A refusal on a format', `${W}/new`, 'A format without a price, under its row.', (c) => add(c, 'refused-format')),
  s('Add a wine', 'add-wine-other-size', 'Another size', `${W}/new`, 'A size that is no preset: Other, with the millilitres and the units.', (c) => add(c, 'other-size')),
  s('Add a wine', 'add-wine-no-size', 'No size', `${W}/new`, 'An added format, its size left without choosing one: the placeholder, and the refusal under it.', (c) => add(c, 'no-size')),
  s('Add a wine', 'add-wine-too-many-formats', 'Too many formats', `${W}/new`, 'Twenty formats: Add a format disabled.', (c) => add(c, 'too-many-formats')),
  s('Add a wine', 'add-wine-too-many-grapes', 'Too many grapes', `${W}/new`, 'Ten grapes: the input disabled.', (c) => add(c, 'too-many-grapes')),
  s('Add a wine', 'add-wine-saving', 'Saving', `${W}/new`, "Save's spinner; the fields read-only.", (c) => add(c, 'saving')),
  s('Add a wine', 'add-wine-failed', "Couldn't save", `${W}/new`, 'A 5xx: the alert, with the reference and its copy button.', (c) => add(c, 'failed')),
  s('Add a wine', 'add-wine-leave', 'Leaving with changes', `${W}/new`, 'Moving away with something typed.', (c) => add(c, 'leave')),

  s('A wine', 'wine-draft-missing', 'A draft, missing something', `${W}/{wineId}`, "What keeps it from being published, joined in the page's language; Publish disabled.", (c) => wine(c, 'draft-missing')),
  s('A wine', 'wine-draft-complete', 'A draft, complete', `${W}/{wineId}`, 'Publish on.', (c) => wine(c, 'draft-complete')),
  s('A wine', 'wine', 'Published', `${W}/{wineId}`, 'A published wine: Unpublish, its photo and sheet, the form.', (c) => wine(c, 'published')),
  s('A wine', 'wine-publishing', 'Publishing, unpublishing', `${W}/{wineId}`, "The button's spinner, after the delay.", (c) => wine(c, 'publishing')),
  s('A wine', 'wine-save-before-publish', 'Publishing with changes', `${W}/{wineId}`, 'Unsaved changes: save them first?', (c) => wine(c, 'save-before-publish')),
  s('A wine', 'wine-publish-failed', "Couldn't publish", `${W}/{wineId}`, 'The toast, with the reference and its copy button.', (c) => wine(c, 'publish-failed')),
  s('A wine', 'wine-unpublish-failed', "Couldn't unpublish", `${W}/{wineId}`, 'The toast, with the reference and its copy button.', (c) => wine(c, 'unpublish-failed')),
  s('A wine', 'wine-publish-incomplete', 'Publish refused as incomplete', `${W}/{wineId}`, "The refusal's missing in MissingAlert; the wine reloads.", (c) => wine(c, 'publish-incomplete')),
  s('A wine', 'wine-save-incomplete', 'Refused as incomplete, on saving', `${W}/{wineId}`, "A save that would leave a published wine incomplete: the form's alert.", (c) => wine(c, 'save-incomplete')),
  s('A wine', 'wine-changed-on-button', 'Changed by someone else, on a button', `${W}/{wineId}`, 'A 409 on Publish, Unpublish, Remove, the photo or the sheet: the wine refetched, and the toast.', (c) => wine(c, 'changed-on-button')),
  s('A wine', 'wine-remove', 'Removing', `${W}/{wineId}`, 'The dialog.', (c) => wine(c, 'remove')),
  s('A wine', 'wine-removing', 'Removing, waiting', `${W}/{wineId}`, "The dialog's spinner; Cancel waits.", (c) => wine(c, 'removing')),
  s('A wine', 'wine-remove-failed', "Couldn't remove", `${W}/{wineId}`, 'The toast, with the reference and its copy button.', (c) => wine(c, 'remove-failed')),
  s('A wine', 'wine-gone', 'Removed by someone else', `${W}/{wineId}`, 'A 404: the wine is gone.', (c) => wine(c, 'gone')),
  s('A wine', 'wine-stale', "The form's states: stale", `${W}/{wineId}`, 'A newer version came on the stream: the alert at once, what was typed kept. The rest as Add a wine.', (c) => wine(c, 'stale')),
  s('A wine', 'wine-one-language', "The form's states: one language", `${W}/{wineId}`, 'An account with one language: no PT and EN switch.', (c) => inCellar(c, 'wines', ['Cellar', c.t.wines, 'Quinta do Crasto'], <WinePage lang={c.lang} state="published" single />)),
  s('A wine', 'wine-read-only', 'Without cellar:wines:change', `${W}/{wineId}`, 'Values only, the photo in the header only, the sheet as a link; no Publish, no menu.', (c) => wine(c, 'read-only')),
  s('A wine', 'wine-no-publish', 'Without cellar:wines:publish or :unpublish', `${W}/{wineId}`, 'No Publish or Unpublish.', (c) => wine(c, 'no-publish')),
  s('A wine', 'wine-no-remove', 'Without cellar:wines:remove', `${W}/{wineId}`, 'No menu.', (c) => wine(c, 'no-remove')),
  s('A wine: photo', 'wine-photo-none', 'None yet', `${W}/{wineId}`, 'A bottle, Upload a photo.', (c) => wine(c, 'photo-none')),
  s('A wine: photo', 'wine-photo-uploading', 'Uploading', `${W}/{wineId}`, 'The picture, dimmed, with a spinner.', (c) => wine(c, 'photo-uploading')),
  s('A wine: photo', 'wine-photo-done', 'Done', `${W}/{wineId}`, 'Saved beside the hint, for 3 seconds.', (c) => wine(c, 'photo-done')),
  s('A wine: photo', 'wine-photo-wrong-type', 'Wrong type', `${W}/{wineId}`, 'Before sending.', (c) => wine(c, 'photo-wrong-type')),
  s('A wine: photo', 'wine-photo-too-large', 'Too large', `${W}/{wineId}`, 'Before sending, with its size.', (c) => wine(c, 'photo-too-large')),
  s('A wine: photo', 'wine-photo-failed', 'Failed', `${W}/{wineId}`, 'The old photo back, with the sentence and the reference.', (c) => wine(c, 'photo-failed')),
  s('A wine: photo', 'wine-photo-remove', 'Removing', `${W}/{wineId}`, 'The dialog.', (c) => wine(c, 'photo-remove')),
  s('A wine: photo', 'wine-photo-remove-failed', 'Removing failed', `${W}/{wineId}`, 'Under the photo.', (c) => wine(c, 'photo-remove-failed')),
  s('A wine: photo', 'wine-photo-no-permission', "Without the photo's permissions", `${W}/{wineId}`, 'The photo, without Upload, Change or Remove.', (c) => wine(c, 'photo-no-permission')),
  s('A wine: sheet', 'wine-sheet-none', 'None yet', `${W}/{wineId}`, 'Upload a technical sheet.', (c) => wine(c, 'sheet-none')),
  s('A wine: sheet', 'wine-sheet-uploading', 'Uploading', `${W}/{wineId}`, 'The row, with a spinner.', (c) => wine(c, 'sheet-uploading')),
  s('A wine: sheet', 'wine-sheet-done', 'Done', `${W}/{wineId}`, 'Saved beside the hint, for 3 seconds.', (c) => wine(c, 'sheet-done')),
  s('A wine: sheet', 'wine-sheet-wrong-type', 'Wrong type', `${W}/{wineId}`, 'Before sending; the old sheet stays.', (c) => wine(c, 'sheet-wrong-type')),
  s('A wine: sheet', 'wine-sheet-too-large', 'Too large', `${W}/{wineId}`, 'Before sending, with its size.', (c) => wine(c, 'sheet-too-large')),
  s('A wine: sheet', 'wine-sheet-failed', 'Failed', `${W}/{wineId}`, 'The old sheet stays, with the sentence and the reference.', (c) => wine(c, 'sheet-failed')),
  s('A wine: sheet', 'wine-sheet-remove', 'Removing', `${W}/{wineId}`, 'The dialog.', (c) => wine(c, 'sheet-remove')),
  s('A wine: sheet', 'wine-sheet-remove-failed', 'Removing failed', `${W}/{wineId}`, 'Under the row.', (c) => wine(c, 'sheet-remove-failed')),
  s('A wine: sheet', 'wine-sheet-no-permission', "Without the sheet's permissions", `${W}/{wineId}`, 'The row, without Change or Remove.', (c) => wine(c, 'sheet-no-permission')),

  s('Shared link', 'shared-link', 'Set', '/accounts/{accountId}/settings/shared-link', 'The address, and the Cellar link.', (c) => link(c, 'set')),
  s('Shared link', 'shared-link-none', 'None yet', '/accounts/{accountId}/settings/shared-link', 'No address yet.', (c) => link(c, 'none')),
  s('Shared link', 'shared-link-changing', 'Changing a set one', '/accounts/{accountId}/settings/shared-link', 'The dialog: old links stop working.', (c) => link(c, 'changing')),
  s('Shared link', 'shared-link-taken', 'Refused', '/accounts/{accountId}/settings/shared-link', 'Another account has it.', (c) => link(c, 'taken')),
  s('Shared link', 'shared-link-saving', "Saving, saved, couldn't save", '/accounts/{accountId}/settings/shared-link', "Save's spinner.", (c) => link(c, 'saving')),
  s('Shared link', 'shared-link-read-only', 'Without account:address:claim', '/accounts/{accountId}/settings/shared-link', 'Values only.', (c) => link(c, 'read-only')),
  s('Shared link', 'shared-link-no-whatsapp', 'No WhatsApp', '/accounts/{accountId}/settings/shared-link', "The Cellar line's warning.", (c) => link(c, 'no-whatsapp')),
  s('Shared link', 'shared-link-cellar-off', 'Cellar off', '/accounts/{accountId}/settings/shared-link', 'No Cellar line.', (c) => link(c, 'cellar-off')),

  s('Languages', 'languages', 'One language', L, 'Portuguese alone, as every account starts: its box ticked and disabled.', (c) => langs(c, 'one')),
  s('Languages', 'languages-two', 'Two languages', L, 'Both ticked, and the main language.', (c) => langs(c, 'two')),
  s('Languages', 'languages-removing', 'Removing a language', L, 'English unticked, on Save: its texts are kept, hidden.', (c) => langs(c, 'removing')),
  s('Languages', 'languages-counting', 'Removing, counting', L, "Save's spinner while the count loads, then the dialog.", (c) => langs(c, 'counting')),
  s('Languages', 'languages-drafted', 'Removing, wines go back', L, "The dialog, with the count's sentence.", (c) => langs(c, 'drafted')),
  s('Languages', 'languages-saving', 'Saving', L, "Save's spinner.", (c) => langs(c, 'saving')),
  s('Languages', 'languages-saved', 'Saved', L, 'Saved beside Save.', (c) => langs(c, 'saved')),
  s('Languages', 'languages-failed', "Couldn't save", L, 'A 5xx: the alert, with the reference and its copy button.', (c) => langs(c, 'failed')),
  s('Languages', 'languages-stale', 'Stale', L, 'Changed by someone else since it opened.', (c) => langs(c, 'stale')),
  s('Languages', 'languages-read-only', 'Without account:languages:change', L, 'The languages as a value.', (c) => langs(c, 'read-only-two')),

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
