import type { ReactNode } from 'react'
import { adegaDoPorto, casaFerreira, casaFerreiraEmpty } from '@/console/data'
import { ProductOff } from '@/console/screens/Blocked'
import { Shell } from '@/console/Shell'
import type { Lang, Text } from '@/console/text'
import { cellarStates } from './cellar'
import { consoleAgentsStates } from './console-agents'
import { consoleCellarStates } from './console-cellar'
import { siteStates } from './site'
import { SignIn } from '@/console/screens/SignIn'

export type Ctx = { t: Text; lang: Lang; open: boolean; phone: boolean }

export type DesignState = {
  app: 'console' | 'cellar' | 'site'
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
    app: 'console',
    id: 'sign-in',
    group: 'Sign in',
    label: 'Ask for a link',
    route: '/sign-in',
    note: "Under the card, the line that signing in accepts the terms and the DPA, with the privacy policy; each opens on lume's site in a new tab. It shows in every state of the page.",
    render: (ctx) => <SignIn t={ctx.t} lang={ctx.lang} />,
  },
  {
    app: 'console',
    id: 'shell-person-menu',
    group: 'Shell',
    label: 'The person menu',
    route: '/accounts/{accountId}',
    note: "Your language, then lume's terms, privacy policy and DPA, each opening on lume's site in a new tab, then Sign out.",
    render: (ctx) => inAccount(ctx, { page: 'home', crumbs: [casaFerreira.name], menu: 'person' }, null),
  },
  ...consoleCellarStates,
  ...consoleAgentsStates,
  {
    app: 'console',
    id: 'product-off-owner',
    group: 'Blocked',
    label: 'Product off, as an owner',
    route: '/accounts/{accountId}/team/...',
    note: 'A module whose product is off, as an owner: they’re told how to turn it on.',
    render: (ctx) => inAccount(ctx, { page: 'other', crumbs: [casaFerreira.name, 'Team'] }, <ProductOff t={ctx.t} account={casaFerreira} product="Team" owner />),
  },
  {
    app: 'console',
    id: 'product-off',
    group: 'Blocked',
    label: 'Product off, as anyone else',
    route: '/accounts/{accountId}/team/...',
    note: 'The same, for someone who isn’t an owner: only that it’s off.',
    render: (ctx) => inAccount(ctx, { page: 'other', crumbs: [casaFerreira.name, 'Team'] }, <ProductOff t={ctx.t} account={casaFerreira} product="Team" owner={false} />),
  },
  ...cellarStates,
  ...siteStates,
]
