// Connect an agent: a card page with no shell, as Sign in.
import { CircleAlert, Clock, ShieldAlert, ShieldCheck, UserX } from 'lucide-react'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Field, FieldLabel } from '@/components/ui/field'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Spinner } from '@/components/ui/spinner'
import { adegaDoPorto, casaFerreira } from '../data'
import { Reference } from '../cellar/Reference'
import type { Lang } from '../text'
import { agentsText } from './text'

export type ConnectState = 'ask' | 'ask-several' | 'ask-unverified' | 'allowing' | 'failed' | 'invalid' | 'gone' | 'no-account' | 'loading'

function Frame({ lang, children }: { lang: Lang; children: React.ReactNode }) {
  return (
    <div className="bg-muted flex min-h-[inherit] flex-col items-center justify-center gap-6 p-6">
      <div className="flex w-full max-w-sm flex-col gap-6">
        {children}
        <p className="text-muted-foreground text-center text-sm">
          {lang === 'pt' ? <>Português · <a href="#" className="underline underline-offset-4">English</a></> : <><a href="#" className="underline underline-offset-4">Português</a> · English</>}
        </p>
      </div>
    </div>
  )
}

function Message({ icon, title, body, cancel }: { icon: React.ReactNode; title: string; body: string; cancel?: string }) {
  return (
    <Card>
      <CardHeader>
        <div className="flex items-center gap-2">
          <span className="text-muted-foreground [&>svg]:size-5">{icon}</span>
          <CardTitle>{title}</CardTitle>
        </div>
        <CardDescription>{body}</CardDescription>
      </CardHeader>
      {cancel && (
        <CardFooter>
          <Button variant="outline" className="w-full">{cancel}</Button>
        </CardFooter>
      )}
    </Card>
  )
}

export function Connect({ lang, state }: { lang: Lang; state: ConnectState }) {
  const t = agentsText[lang]
  if (state === 'loading')
    return (
      <Frame lang={lang}>
        <Card className="min-h-64 items-center justify-center"><Spinner className="size-6" /></Card>
      </Frame>
    )
  if (state === 'invalid') return <Frame lang={lang}><Message icon={<ShieldAlert />} title={t.connectInvalidTitle} body={t.connectInvalidBody} /></Frame>
  if (state === 'gone') return <Frame lang={lang}><Message icon={<Clock />} title={t.connectGoneTitle} body={t.connectGoneBody} /></Frame>
  if (state === 'no-account') return <Frame lang={lang}><Message icon={<UserX />} title={t.connectNoAccountTitle} body={t.connectNoAccountBody} cancel={t.cancel} /></Frame>

  const unverified = state === 'ask-unverified'
  const client = unverified ? 'Wine helper' : 'Claude'
  const several = state === 'ask-several'
  const host = unverified ? 'winehelper.example' : 'claude.ai'
  const busy = state === 'allowing'
  return (
    <Frame lang={lang}>
      <Card>
        <CardHeader>
          <div className="flex items-center gap-3">
            <div className="bg-muted flex size-10 items-center justify-center rounded-lg">
              {unverified ? <ShieldAlert className="text-muted-foreground size-5" /> : <ShieldCheck className="size-5" />}
            </div>
            <div className="flex flex-col">
              <CardTitle>{client}</CardTitle>
              <span className="text-muted-foreground text-sm">{unverified ? t.connectUnverified : 'claude.ai'}</span>
            </div>
          </div>
        </CardHeader>
        <CardContent className="flex flex-col gap-4 text-sm">
          <p className="font-medium">{t.connectAsk(client, casaFerreira.name)}</p>
          {several && (
            <Field>
              <FieldLabel htmlFor="account">{t.connectAccount}</FieldLabel>
              <Select defaultValue={casaFerreira.id}>
                <SelectTrigger id="account" className="w-full"><SelectValue /></SelectTrigger>
                <SelectContent>
                  {[adegaDoPorto, casaFerreira].map((a) => <SelectItem key={a.id} value={a.id}>{a.name}</SelectItem>)}
                </SelectContent>
              </Select>
            </Field>
          )}
          <p className="text-muted-foreground">{t.connectWhat}</p>
          <p className="text-muted-foreground">{t.connectReturnsTo(host)}</p>
          {state === 'failed' && (
            <Alert variant="destructive">
              <CircleAlert />
              <AlertDescription className="flex flex-col items-start gap-1">
                {t.connectFailed}
                <Reference lang={lang} id="4b9d2e71c0a34f5e8d6c1b2a3f4e5d6c" />
              </AlertDescription>
            </Alert>
          )}
        </CardContent>
        <CardFooter className="flex gap-2">
          <Button variant="outline" className="flex-1" disabled={busy}>{t.cancel}</Button>
          <Button className="flex-1" disabled={busy}>{busy && <Spinner data-icon="inline-start" />}{t.allow}</Button>
        </CardFooter>
      </Card>
    </Frame>
  )
}
