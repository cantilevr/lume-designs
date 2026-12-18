import { Agents } from '@/console/agents/Agents'
import { Connect } from '@/console/agents/Connect'
import { DuplicateWine } from '@/console/agents/Duplicate'
import { casaFerreira } from '@/console/data'
import { Shell, type ShellPage } from '@/console/Shell'
import type { Ctx, DesignState } from './states'

const inShell = (ctx: Ctx, page: ShellPage, crumbs: string[], body: React.ReactNode) => (
  <Shell t={ctx.t} lang={ctx.lang} account={casaFerreira} otherAccounts={[]} page={page} crumbs={[casaFerreira.name, ...crumbs]} open={ctx.open}>
    {body}
  </Shell>
)
const s = (group: string, id: string, label: string, route: string, note: string, render: (ctx: Ctx) => React.ReactNode): DesignState =>
  ({ app: 'console', group, id, label, route, note, render })

const C = '/connect?authorization={id}'
const A = '/accounts/{accountId}/settings/agents'
const connect = (ctx: Ctx, state: Parameters<typeof Connect>[0]['state']) => <Connect lang={ctx.lang} state={state} />
const agents = (ctx: Ctx, state: Parameters<typeof Agents>[0]['state']) => inShell(ctx, 'agents', [ctx.t.settings, ctx.t.agents], <Agents lang={ctx.lang} state={state} />)

export const consoleAgentsStates: DesignState[] = [
  s('Connect', 'connect', 'Ask, one account', C, 'An agent with a metadata document: its host under its name. The one account where you may connect is named in the sentence.', (c) => connect(c, 'ask')),
  s('Connect', 'connect-several', 'Ask, several accounts', C, 'More than one account where you may connect: the Select, starting on the last account opened here.', (c) => connect(c, 'ask-several')),
  s('Connect', 'connect-unverified', 'Ask, an unverified agent', C, 'An agent that registered itself: "Unverified" under its name.', (c) => connect(c, 'ask-unverified')),
  s('Connect', 'connect-allowing', 'Allowing, cancelling', C, "The button pressed shows its spinner; both disabled until the browser leaves for the agent.", (c) => connect(c, 'allowing')),
  s('Connect', 'connect-failed', "Couldn't answer", C, 'No answer, a 5xx or another refusal: the alert above the buttons, with the reference.', (c) => connect(c, 'failed')),
  s('Connect', 'connect-invalid', 'Invalid', '/connect?error={code}', "The API couldn't send the agent's request back to it.", (c) => connect(c, 'invalid')),
  s('Connect', 'connect-gone', 'Gone', C, 'Not found, expired or answered already, or an id that isn\'t one.', (c) => connect(c, 'gone')),
  s('Connect', 'connect-no-account', 'No account to connect', C, 'No account where you may connect an agent; Cancel answers the agent.', (c) => connect(c, 'no-account')),
  s('Connect', 'connect-loading', 'Loading', C, 'The card, then a spinner after 300 ms.', (c) => connect(c, 'loading')),

  s('Agents', 'agents', 'Agents', A, 'The agents connected now, newest first.', (c) => agents(c, 'agents')),
  s('Agents', 'agents-none', 'None', A, "No agents: how to connect one, with lume's MCP address and Copy.", (c) => agents(c, 'none')),
  s('Agents', 'agents-disconnecting', 'Disconnecting', A, 'The dialog, naming the agent.', (c) => agents(c, 'disconnecting')),
  s('Agents', 'agents-read-only', 'Without identity:agents:disconnect', A, 'The table, without Disconnect.', (c) => agents(c, 'read-only')),
  s('Agents', 'agents-loading', 'Loading', A, 'The header and three rows.', (c) => agents(c, 'loading')),

  s('Duplicate wine', 'add-wine-duplicate', 'Already in your wines, adding', '/accounts/{accountId}/cellar/wines/new', 'cellar.wine.duplicate: the form alert above the buttons, with Open it; what was typed stays. Only the part of the form it changes.', (c) =>
    inShell(c, 'wines', ['Cellar', c.t.wines, c.lang === 'pt' ? 'Adicionar vinho' : 'Add a wine'], <DuplicateWine lang={c.lang} page="add" />)),
  s('Duplicate wine', 'wine-duplicate', 'Already in your wines, saving', '/accounts/{accountId}/cellar/wines/{wineId}', 'The same alert on saving a wine that would become another\'s twin, opening the other wine.', (c) =>
    inShell(c, 'wines', ['Cellar', c.t.wines, 'Quinta do Crasto Reserva 2019'], <DuplicateWine lang={c.lang} page="wine" />)),
]
