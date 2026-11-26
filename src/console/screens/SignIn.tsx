// /sign-in, every state, on shadcn's login-01 block. Only the card's content changes.
import { CircleAlert, Copy, MailCheck, WifiOff } from 'lucide-react'
import type { ReactNode } from 'react'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Field, FieldDescription, FieldError, FieldGroup, FieldLabel } from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import { Spinner } from '@/components/ui/spinner'
import { cn } from '@/lib/utils'
import type { Lang, Text } from '../text'

export type SignInState = 'ask' | 'unknown' | 'invalid' | 'request-failed' | 'ended' | 'check' | 'check-ready' | 'signing' | 'dead' | 'failed'
type P = { t: Text; lang: Lang; state: SignInState }

export function SignIn({ t, lang, state }: P) {
  const card = <StateCard t={t} state={state} />
  return (
    <div className="flex h-full w-full items-center justify-center p-6 md:p-10">
      <div className="w-full max-w-sm">
        <div className="flex flex-col gap-6">
          {card}
          <LanguageLinks lang={lang} />
        </div>
      </div>
    </div>
  )
}

function LanguageLinks({ lang }: { lang: Lang }) {
  return (
    <FieldDescription className="px-6 text-center">
      {lang === 'pt' ? <span>Português</span> : <a href="#">Português</a>}
      {' · '}
      {lang === 'en' ? <span>English</span> : <a href="#">English</a>}
    </FieldDescription>
  )
}

// The state's icon sits beside its title, never alone above it.
function Header({ glyph, title, description }: { glyph?: ReactNode; title: string; description: string }) {
  return (
    <CardHeader>
      <CardTitle className={cn(glyph && 'flex items-center gap-2 [&_svg]:size-4 [&_svg]:shrink-0')}>
        {glyph}
        {title}
      </CardTitle>
      <CardDescription>{description}</CardDescription>
    </CardHeader>
  )
}

function StateCard({ t, state }: { t: Text; state: SignInState }) {
  const h = (glyph: ReactNode | undefined, title: string, description: string) => (
    <Header glyph={glyph} title={title} description={description} />
  )
  switch (state) {
    case 'ask':
    case 'unknown':
    case 'invalid':
    case 'request-failed':
    case 'ended':
      return (
        <Card>
          {h(undefined, t.signInTitle, t.signInHint)}
          <CardContent>
            <AskForm t={t} email={state === 'unknown' ? 'ana@casaferreira.pt' : state === 'invalid' ? 'ana@casa' : state === 'request-failed' ? 'ana@casa.pt' : undefined} error={state === 'unknown' ? t.unknownEmail : state === 'invalid' ? t.emailInvalid : undefined} notice={state === 'ended' ? t.sessionEnded : undefined} failure={state === 'request-failed' ? t.linkRequestFailed : undefined} />
          </CardContent>
        </Card>
      )
    case 'dead':
      return (
        <Card>
          {h(<CircleAlert />, t.deadTitle, t.deadBody)}
          <CardContent>
            <AskForm t={t} />
          </CardContent>
        </Card>
      )
    case 'check':
    case 'check-ready':
      return (
        <Card>
          {h(<MailCheck />, t.checkTitle, t.checkBody('ana@casa.pt'))}
          <CardContent>
            <FieldGroup>
              <Field>
                <Button variant="outline" disabled={state === 'check'}>
                  {state === 'check' ? t.sendAgainIn(42) : t.sendAgain}
                </Button>
                <Button variant="ghost">{t.otherEmail}</Button>
              </Field>
            </FieldGroup>
          </CardContent>
        </Card>
      )
    case 'signing':
      return (
        <Card>
          <CardContent className="flex items-center justify-center gap-3 py-10 text-sm">
            <Spinner />
            {t.signingIn}
          </CardContent>
        </Card>
      )
    case 'failed':
      return (
        <Card>
          {h(<WifiOff />, t.failedTitle, t.failedBody)}
          <CardContent>
            <FieldGroup>
              <Field>
                <Button>{t.tryAgain}</Button>
                <Reference t={t} id="4bf92f35" />
              </Field>
            </FieldGroup>
          </CardContent>
        </Card>
      )
  }
}

function AskForm({ t, email, error, notice, failure }: { t: Text; email?: string; error?: string; notice?: string; failure?: string }) {
  return (
    <form onSubmit={(e) => e.preventDefault()}>
      <FieldGroup>
        {failure && (
          <Alert variant="destructive">
            <CircleAlert />
            <AlertDescription>{failure}</AlertDescription>
          </Alert>
        )}
        {notice && (
          <Alert>
            <CircleAlert />
            <AlertDescription>{notice}</AlertDescription>
          </Alert>
        )}
        <Field data-invalid={error ? true : undefined}>
          <FieldLabel htmlFor="email">{t.email}</FieldLabel>
          <Input id="email" type="email" required defaultValue={email} aria-invalid={error ? true : undefined} placeholder={t.emailPlaceholder} />
          {error && <FieldError>{error}</FieldError>}
        </Field>
        <Field>
          <Button type="submit">{t.emailMe}</Button>
        </Field>
      </FieldGroup>
    </form>
  )
}

export function Reference({ t, id, align = 'center' }: { t: Text; id: string; align?: 'center' | 'start' }) {
  return (
    <FieldDescription className={cn('flex items-center gap-1 text-xs', align === 'center' ? 'justify-center' : 'justify-start')}>
      {t.reference}: <code className="tabular-nums">{id}</code>
      <Button variant="ghost" size="icon-xs" aria-label={`${t.reference}: copy`}>
        <Copy />
      </Button>
    </FieldDescription>
  )
}
