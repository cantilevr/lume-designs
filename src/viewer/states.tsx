import type { ReactNode } from 'react'
import { adegaDoPorto, casaFerreira, casaFerreiraEmpty } from '@/console/data'
import { NoAccess, ProductOff } from '@/console/screens/Blocked'
import { Details, type DetailsState } from '@/console/screens/Details'
import { Home } from '@/console/screens/Home'
import { ChooseAccount, NoAccount } from '@/console/screens/OutsideAccount'
import { SignIn } from '@/console/screens/SignIn'
import { Shell } from '@/console/Shell'
import type { Lang, Text } from '@/console/text'

export type Ctx = { t: Text; lang: Lang; open: boolean }

export type DesignState = {
  id: string
  group: string
  label: string
  route: string
  note: string
  render: (ctx: Ctx) => ReactNode
}

const inAccount = (ctx: Ctx, props: { page: 'home' | 'details' | 'other'; crumbs: string[]; one?: boolean; menu?: 'account' | 'person'; empty?: boolean }, body: ReactNode) => (
  <Shell
    t={ctx.t}
    lang={ctx.lang}
    account={props.empty ? casaFerreiraEmpty : casaFerreira}
    otherAccounts={props.one ? [] : [adegaDoPorto]}
    page={props.page}
    crumbs={props.crumbs}
    open={ctx.open}
    menu={props.menu}
  >
    {body}
  </Shell>
)

export const states: DesignState[] = [
  {
    id: 'sign-in', group: 'Signing in', label: 'Ask for a link', route: '/sign-in',
    note: 'Not signed in. The language follows the browser until changed with the switch at the top.',
    render: (ctx) => <SignIn t={ctx.t} lang={ctx.lang} state="ask" />,
  },
  {
    id: 'sign-in-unknown', group: 'Signing in', label: 'Unknown email', route: '/sign-in',
    note: 'The API answered identity.email.unknown on the email field. A badly formed address is caught before sending, in the same place.',
    render: (ctx) => <SignIn t={ctx.t} lang={ctx.lang} state="unknown" />,
  },
  {
    id: 'sign-in-ended', group: 'Signing in', label: 'Session ended', route: '/sign-in',
    note: 'Sent here by a 401 while signed in.',
    render: (ctx) => <SignIn t={ctx.t} lang={ctx.lang} state="ended" />,
  },
  {
    id: 'sign-in-check', group: 'Signing in', label: 'Check your email', route: '/sign-in',
    note: 'The link was sent. “Send again” waits out the minute, counting down; a too_soon answer lands here too, counting from Retry-After.',
    render: (ctx) => <SignIn t={ctx.t} lang={ctx.lang} state="check" />,
  },
  {
    id: 'sign-in-check-ready', group: 'Signing in', label: 'Check your email, after the minute', route: '/sign-in',
    note: 'The minute has passed: another link can be sent.',
    render: (ctx) => <SignIn t={ctx.t} lang={ctx.lang} state="check-ready" />,
  },
  {
    id: 'sign-in-signing', group: 'Signing in', label: 'Signing you in', route: '/sign-in#token=…',
    note: 'Opened from the email. The token has already left the address bar; it’s sent once, then / sends you on.',
    render: (ctx) => <SignIn t={ctx.t} lang={ctx.lang} state="signing" />,
  },
  {
    id: 'sign-in-dead', group: 'Signing in', label: 'The link no longer works', route: '/sign-in',
    note: 'identity.link.invalid: used, cancelled, expired or unknown, all alike. Asking for a new link is right there.',
    render: (ctx) => <SignIn t={ctx.t} lang={ctx.lang} state="dead" />,
  },
  {
    id: 'sign-in-failed', group: 'Signing in', label: 'Couldn’t reach the API', route: '/sign-in',
    note: 'No answer while signing in. “Try again” resends the token; if it was used meanwhile, the next answer is “no longer works”.',
    render: (ctx) => <SignIn t={ctx.t} lang={ctx.lang} state="failed" />,
  },
  {
    id: 'home',
    group: 'Home',
    label: 'As an owner',
    route: '/accounts/{accountId}',
    note: 'Foundation’s home: the account at a glance. An owner in two accounts, so the account at the top opens a menu.',
    render: (ctx) => inAccount(ctx, { page: 'home', crumbs: [casaFerreira.name, ctx.t.home] }, <Home t={ctx.t} account={casaFerreira} canEdit />),
  },
  {
    id: 'home-read-only',
    group: 'Home',
    label: 'Without account:details:change',
    route: '/accounts/{accountId}',
    note: 'The same home for someone who may not change the details: no “Edit details”. Only possible once Team brings other roles.',
    render: (ctx) => inAccount(ctx, { page: 'home', crumbs: [casaFerreira.name, ctx.t.home] }, <Home t={ctx.t} account={casaFerreira} canEdit={false} />),
  },
  {
    id: 'home-nothing-set',
    group: 'Home',
    label: 'Nothing set yet',
    route: '/accounts/{accountId}',
    note: 'A new account: no logo (its initials instead), no WhatsApp contact, no products on.',
    render: (ctx) => inAccount(ctx, { page: 'home', crumbs: [casaFerreira.name, ctx.t.home], empty: true }, <Home t={ctx.t} account={casaFerreiraEmpty} canEdit />),
  },
  {
    id: 'home-one-account',
    group: 'Home',
    label: 'In one account only',
    route: '/accounts/{accountId}',
    note: 'With a single account, the account at the top is only a label: no menu, no chevron.',
    render: (ctx) => inAccount(ctx, { page: 'home', crumbs: [casaFerreira.name, ctx.t.home], one: true }, <Home t={ctx.t} account={casaFerreira} canEdit />),
  },
  {
    id: 'details', group: 'Details', label: "Nothing changed yet", route: '/accounts/{accountId}/settings/details',
    note: "Save is disabled until something changes.",
    render: (ctx) => inAccount(ctx, { page: 'details', crumbs: [casaFerreira.name, ctx.t.settings, ctx.t.details] }, <Details t={ctx.t} lang={ctx.lang} account={casaFerreira} state={'idle' as DetailsState} />),
  },
  {
    id: 'details-changed', group: 'Details', label: "Changed", route: '/accounts/{accountId}/settings/details',
    note: "Save is on, and Discard appears.",
    render: (ctx) => inAccount(ctx, { page: 'details', crumbs: [casaFerreira.name, ctx.t.settings, ctx.t.details] }, <Details t={ctx.t} lang={ctx.lang} account={casaFerreira} state={'changed' as DetailsState} />),
  },
  {
    id: 'details-errors', group: 'Details', label: "Fields refused", route: '/accounts/{accountId}/settings/details',
    note: "Checked when leaving each field, and again on Save: the name is over 80 characters, the number isn’t in international form.",
    render: (ctx) => inAccount(ctx, { page: 'details', crumbs: [casaFerreira.name, ctx.t.settings, ctx.t.details] }, <Details t={ctx.t} lang={ctx.lang} account={casaFerreira} state={'errors' as DetailsState} />),
  },
  {
    id: 'details-saving', group: 'Details', label: "Saving", route: '/accounts/{accountId}/settings/details',
    note: "The button shows its spinner after 300 ms; the form stays as it is.",
    render: (ctx) => inAccount(ctx, { page: 'details', crumbs: [casaFerreira.name, ctx.t.settings, ctx.t.details] }, <Details t={ctx.t} lang={ctx.lang} account={casaFerreira} state={'saving' as DetailsState} />),
  },
  {
    id: 'details-saved', group: 'Details', label: "Saved", route: '/accounts/{accountId}/settings/details',
    note: "The answer is the form’s new starting point; “Saved” shows for 3 seconds.",
    render: (ctx) => inAccount(ctx, { page: 'details', crumbs: [casaFerreira.name, ctx.t.settings, ctx.t.details] }, <Details t={ctx.t} lang={ctx.lang} account={casaFerreira} state={'saved' as DetailsState} />),
  },
  {
    id: 'details-stale', group: 'Details', label: "Changed by someone else", route: '/accounts/{accountId}/settings/details',
    note: "conflict.stale: the alert, with “Load the latest”, which puts the latest values in the form.",
    render: (ctx) => inAccount(ctx, { page: 'details', crumbs: [casaFerreira.name, ctx.t.settings, ctx.t.details] }, <Details t={ctx.t} lang={ctx.lang} account={casaFerreira} state={'stale' as DetailsState} />),
  },
  {
    id: 'details-failed', group: 'Details', label: "Couldn\u2019t save", route: '/accounts/{accountId}/settings/details',
    note: "No answer, or a 5xx: what was typed is kept; the reference is shown.",
    render: (ctx) => inAccount(ctx, { page: 'details', crumbs: [casaFerreira.name, ctx.t.settings, ctx.t.details] }, <Details t={ctx.t} lang={ctx.lang} account={casaFerreira} state={'failed' as DetailsState} />),
  },
  {
    id: 'details-leave', group: 'Details', label: "Leaving with changes", route: '/accounts/{accountId}/settings/details',
    note: "Moving to another page with unsaved changes asks first.",
    render: (ctx) => inAccount(ctx, { page: 'details', crumbs: [casaFerreira.name, ctx.t.settings, ctx.t.details] }, <Details t={ctx.t} lang={ctx.lang} account={casaFerreira} state={'leave' as DetailsState} />),
  },
  {
    id: 'details-read-only', group: 'Details', label: "Without permission to change", route: '/accounts/{accountId}/settings/details',
    note: "Without account:details:change or the logo permissions: values only, no controls. Only possible once Team brings other roles.",
    render: (ctx) => inAccount(ctx, { page: 'details', crumbs: [casaFerreira.name, ctx.t.settings, ctx.t.details] }, <Details t={ctx.t} lang={ctx.lang} account={casaFerreira} state={'read-only' as DetailsState} />),
  },
  {
    id: 'logo-none', group: 'Details', label: "Logo: none yet", route: '/accounts/{accountId}/settings/details',
    note: "The initials in the square, and “Upload a logo”. A file can also be dropped on the square.",
    render: (ctx) => inAccount(ctx, { page: 'details', crumbs: [casaFerreira.name, ctx.t.settings, ctx.t.details] }, <Details t={ctx.t} lang={ctx.lang} account={casaFerreira} state={'logo-none' as DetailsState} />),
  },
  {
    id: 'logo-uploading', group: 'Details', label: "Logo: uploading", route: '/accounts/{accountId}/settings/details',
    note: "The chosen picture shows at once, dimmed, with a spinner; the buttons wait.",
    render: (ctx) => inAccount(ctx, { page: 'details', crumbs: [casaFerreira.name, ctx.t.settings, ctx.t.details] }, <Details t={ctx.t} lang={ctx.lang} account={casaFerreira} state={'logo-uploading' as DetailsState} />),
  },
  {
    id: 'logo-too-large', group: 'Details', label: "Logo: too large", route: '/accounts/{accountId}/settings/details',
    note: "Checked before anything is sent; the old logo stays.",
    render: (ctx) => inAccount(ctx, { page: 'details', crumbs: [casaFerreira.name, ctx.t.settings, ctx.t.details] }, <Details t={ctx.t} lang={ctx.lang} account={casaFerreira} state={'logo-too-large' as DetailsState} />),
  },
  {
    id: 'logo-remove', group: 'Details', label: "Logo: removing", route: '/accounts/{accountId}/settings/details',
    note: "Removing asks first.",
    render: (ctx) => inAccount(ctx, { page: 'details', crumbs: [casaFerreira.name, ctx.t.settings, ctx.t.details] }, <Details t={ctx.t} lang={ctx.lang} account={casaFerreira} state={'logo-remove' as DetailsState} />),
  },
  {
    id: 'logo-done', group: 'Details', label: "Logo: done", route: '/accounts/{accountId}/settings/details',
    note: "The new logo, and “Saved” beside the hint for 3 seconds.",
    render: (ctx) => inAccount(ctx, { page: 'details', crumbs: [casaFerreira.name, ctx.t.settings, ctx.t.details] }, <Details t={ctx.t} lang={ctx.lang} account={casaFerreira} state={'logo-done' as DetailsState} />),
  },
  {
    id: 'logo-failed', group: 'Details', label: "Logo: failed", route: '/accounts/{accountId}/settings/details',
    note: "The upload or the change failed: the old logo is back, with the sentence and the reference.",
    render: (ctx) => inAccount(ctx, { page: 'details', crumbs: [casaFerreira.name, ctx.t.settings, ctx.t.details] }, <Details t={ctx.t} lang={ctx.lang} account={casaFerreira} state={'logo-failed' as DetailsState} />),
  },
  {
    id: 'logo-stale', group: 'Details', label: "Logo: changed by someone else", route: '/accounts/{accountId}/settings/details',
    note: "conflict.stale on the logo: the same alert as the form, under the logo.",
    render: (ctx) => inAccount(ctx, { page: 'details', crumbs: [casaFerreira.name, ctx.t.settings, ctx.t.details] }, <Details t={ctx.t} lang={ctx.lang} account={casaFerreira} state={'logo-stale' as DetailsState} />),
  },
  {
    id: 'account-menu',
    group: 'Shell',
    label: 'Switching accounts',
    route: 'any page in an account',
    note: 'The account menu, open: your accounts, the current one ticked, and “All accounts”, which goes to /accounts.',
    render: (ctx) => inAccount(ctx, { page: 'home', crumbs: [casaFerreira.name, ctx.t.home], menu: 'account' }, <Home t={ctx.t} account={casaFerreira} canEdit />),
  },
  {
    id: 'person-menu',
    group: 'Shell',
    label: 'Your menu',
    route: 'any page in an account',
    note: 'Your menu, open: the language, ticked, which saves to you and switches the screens at once; and signing out.',
    render: (ctx) => inAccount(ctx, { page: 'home', crumbs: [casaFerreira.name, ctx.t.home], menu: 'person' }, <Home t={ctx.t} account={casaFerreira} canEdit />),
  },
  {
    id: 'choose-account',
    group: 'Outside an account',
    label: 'Choose an account',
    route: '/accounts',
    note: 'Where / sends you with several accounts and none remembered in this browser, and where “All accounts” leads.',
    render: (ctx) => <ChooseAccount t={ctx.t} accounts={[adegaDoPorto, casaFerreira]} />,
  },
  {
    id: 'no-account',
    group: 'Outside an account',
    label: 'In no account',
    route: '/',
    note: 'Signed in, but in no account, such as after being removed from the only one.',
    render: (ctx) => <NoAccount t={ctx.t} />,
  },
  {
    id: 'no-access',
    group: 'Blocked',
    label: 'No access',
    route: 'a page whose permission you don’t hold',
    note: 'Drawn in the shell, where the page would be, when the route’s permission isn’t yours or the API answers 403 access.denied.',
    render: (ctx) => inAccount(ctx, { page: 'other', crumbs: [casaFerreira.name, ctx.t.noAccessTitle] }, <NoAccess t={ctx.t} account={casaFerreira} />),
  },
  {
    id: 'product-off-owner',
    group: 'Blocked',
    label: 'Product off, as an owner',
    route: '/accounts/{accountId}/team/...',
    note: 'A module whose product is off, as an owner: they’re told how to turn it on.',
    render: (ctx) => inAccount(ctx, { page: 'other', crumbs: [casaFerreira.name, 'Team'] }, <ProductOff t={ctx.t} account={casaFerreira} product="Team" owner />),
  },
  {
    id: 'product-off',
    group: 'Blocked',
    label: 'Product off, as anyone else',
    route: '/accounts/{accountId}/team/...',
    note: 'The same, for someone who isn’t an owner: only that it’s off.',
    render: (ctx) => inAccount(ctx, { page: 'other', crumbs: [casaFerreira.name, 'Team'] }, <ProductOff t={ctx.t} account={casaFerreira} product="Team" owner={false} />),
  },
]
