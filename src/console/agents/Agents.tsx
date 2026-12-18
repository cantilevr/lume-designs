// Settings > Agents: the agents connected to the account, and Disconnect.
import { Bot, Copy } from 'lucide-react'
import {
  AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription,
  AlertDialogFooter, AlertDialogHeader, AlertDialogTitle,
} from '@/components/ui/alert-dialog'
import { Button } from '@/components/ui/button'
import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from '@/components/ui/empty'
import { Field, FieldLabel } from '@/components/ui/field'
import { InputGroup, InputGroupAddon, InputGroupButton, InputGroupInput } from '@/components/ui/input-group'
import { Skeleton } from '@/components/ui/skeleton'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { casaFerreira } from '../data'
import type { Lang } from '../text'
import { agentsText } from './text'

export type AgentsState = 'agents' | 'none' | 'disconnecting' | 'read-only' | 'loading'

const agents = [
  { id: 'a1', client: 'Claude', host: 'claude.ai', by: 'Ana Ferreira', at: new Date(2026, 11, 17), used: new Date(2026, 11, 18, 9, 42) },
  { id: 'a2', client: 'Claude Code', host: '127.0.0.1', by: 'Rui Ferreira', at: new Date(2026, 11, 10), used: new Date(2026, 11, 17, 18, 5) },
  { id: 'a3', client: 'ChatGPT', host: 'chatgpt.com', by: 'Ana Ferreira', at: new Date(2026, 10, 28), used: new Date(2026, 11, 2, 11, 20) },
]

export function Agents({ lang, state }: { lang: Lang; state: AgentsState }) {
  const t = agentsText[lang]
  const locale = lang === 'pt' ? 'pt-PT' : 'en-GB'
  const date = (d: Date) => d.toLocaleDateString(locale, { day: 'numeric', month: 'short', year: 'numeric' })
  const dateTime = (d: Date) => d.toLocaleString(locale, { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })
  const canDisconnect = state !== 'read-only'
  return (
    <div className="mx-auto flex w-full max-w-5xl flex-col gap-6 py-4">
      <div className="flex flex-col gap-1">
        <h1 className="text-2xl font-semibold tracking-tight">{t.agents}</h1>
        <p className="text-muted-foreground text-sm">{t.agentsHint}</p>
      </div>
      {state === 'loading' ? (
        <div className="flex flex-col gap-3">
          <Skeleton className="h-9 w-full" />
          {[0, 1, 2].map((i) => <Skeleton key={i} className="h-12 w-full" />)}
        </div>
      ) : state === 'none' ? (
        <Empty className="border">
          <EmptyHeader>
            <EmptyMedia variant="icon"><Bot /></EmptyMedia>
            <EmptyTitle>{t.noAgentsTitle}</EmptyTitle>
            <EmptyDescription>{t.noAgentsBody}</EmptyDescription>
          </EmptyHeader>
          <EmptyContent className="w-full max-w-md">
            <Field>
              <FieldLabel htmlFor="mcp">{t.mcpAddress}</FieldLabel>
              <InputGroup>
                <InputGroupInput id="mcp" readOnly defaultValue="https://api.lumeserve.com/mcp" />
                <InputGroupAddon align="inline-end">
                  <InputGroupButton><Copy />{t.copy}</InputGroupButton>
                </InputGroupAddon>
              </InputGroup>
            </Field>
          </EmptyContent>
        </Empty>
      ) : (
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>{t.agentName}</TableHead>
              <TableHead>{t.agentReturnsTo}</TableHead>
              <TableHead>{t.agentConnectedBy}</TableHead>
              <TableHead>{t.agentConnectedAt}</TableHead>
              <TableHead>{t.agentLastUsed}</TableHead>
              {canDisconnect && <TableHead><span className="sr-only">{t.disconnect}</span></TableHead>}
            </TableRow>
          </TableHeader>
          <TableBody>
            {agents.map((a) => (
              <TableRow key={a.id}>
                <TableCell className="font-medium">{a.client}</TableCell>
                <TableCell className="text-muted-foreground">{a.host}</TableCell>
                <TableCell>{a.by}</TableCell>
                <TableCell>{date(a.at)}</TableCell>
                <TableCell>{dateTime(a.used)}</TableCell>
                {canDisconnect && (
                  <TableCell className="text-right">
                    <Button variant="outline" size="sm">{t.disconnect}</Button>
                  </TableCell>
                )}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      )}
      <AlertDialog open={state === 'disconnecting'}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>{t.disconnectTitle('Claude')}</AlertDialogTitle>
            <AlertDialogDescription>{t.disconnectBody(casaFerreira.name)}</AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>{t.cancel}</AlertDialogCancel>
            <AlertDialogAction variant="destructive">{t.disconnect}</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  )
}
