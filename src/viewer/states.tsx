import type { ReactNode } from 'react'
import { adegaDoPorto, casaFerreira, casaFerreiraEmpty } from '@/console/data'
import { ProductOff } from '@/console/screens/Blocked'
import { Shell } from '@/console/Shell'
import type { Lang, Text } from '@/console/text'
import { cellarStates } from './cellar'
import { consoleCellarStates } from './console-cellar'

export type Ctx = { t: Text; lang: Lang; open: boolean; phone: boolean }

export type DesignState = {
  app: 'console' | 'cellar'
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
  ...consoleCellarStates,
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
]
