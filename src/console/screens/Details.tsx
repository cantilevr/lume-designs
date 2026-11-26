// /accounts/{accountId}/settings/details: the logo, which takes effect at once, and the details form.
import { CircleAlert, ImageUp, Pencil, Trash2 } from 'lucide-react'
import { Alert, AlertAction, AlertDescription } from '@/components/ui/alert'
import {
  AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription,
  AlertDialogFooter, AlertDialogHeader, AlertDialogTitle,
} from '@/components/ui/alert-dialog'
import { Button } from '@/components/ui/button'
import {
  Field, FieldDescription, FieldError, FieldGroup, FieldLabel, FieldLegend, FieldSeparator, FieldSet,
} from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import { Spinner } from '@/components/ui/spinner'
import { cn } from '@/lib/utils'
import { type Account, logoUrl } from '../data'
import type { Lang, Text } from '../text'
import { Reference } from './SignIn'

export type DetailsState =
  | 'idle' | 'changed' | 'errors' | 'saving' | 'saved' | 'stale' | 'failed' | 'leave' | 'read-only'
  | 'logo-none' | 'logo-uploading' | 'logo-too-large' | 'logo-remove' | 'logo-done' | 'logo-failed' | 'logo-stale' | 'logo-wrong-type' | 'logo-removing' | 'logo-remove-failed'

export function Details({ t, lang, account, state }: { t: Text; lang: Lang; account: Account; state: DetailsState }) {
  const readOnly = state === 'read-only'
  const changed = ['changed', 'errors', 'saving', 'stale', 'failed', 'leave'].includes(state)
  const name = state === 'errors' ? 'Casa Ferreira, Vinhos e Petiscos da Família Ferreira desde 1962, Porto e Norte' : changed ? 'Casa Ferreira, Vinhos' : account.name
  const whatsapp = state === 'errors' ? '912 345 678' : account.whatsapp ?? ''
  return (
    <div className="mx-auto flex w-full max-w-2xl flex-col gap-8 py-4">
      <div className="flex flex-col gap-1">
        <h1 className="text-2xl font-semibold tracking-tight">{t.detailsTitle}</h1>
        <p className="text-muted-foreground text-sm">{t.detailsHint}</p>
      </div>

      <LogoSection t={t} lang={lang} account={account} state={state} readOnly={readOnly} />

      <FieldSeparator />

      {readOnly ? (
        <dl className="grid grid-cols-[10rem_1fr] gap-x-6 gap-y-4 text-sm">
          <dt className="text-muted-foreground">{t.name}</dt>
          <dd>{account.name}</dd>
          <dt className="text-muted-foreground">{t.whatsapp}</dt>
          <dd className="tabular-nums">{account.whatsapp ?? <span className="text-muted-foreground">{t.notSet}</span>}</dd>
        </dl>
      ) : (
        <form onSubmit={(e) => e.preventDefault()}>
          <FieldGroup>
            <Field data-invalid={state === 'errors' || undefined}>
              <FieldLabel htmlFor="name">{t.name}</FieldLabel>
              <Input id="name" defaultValue={name} key={name} aria-invalid={state === 'errors' || undefined} />
              {state === 'errors' && <FieldError>{t.nameTooLong}</FieldError>}
            </Field>
            <Field data-invalid={state === 'errors' || undefined}>
              <FieldLabel htmlFor="whatsapp">{t.whatsapp}</FieldLabel>
              <Input id="whatsapp" type="tel" inputMode="tel" defaultValue={whatsapp} key={whatsapp} aria-invalid={state === 'errors' || undefined} placeholder="+351 912 345 678" />
              {state === 'errors' ? <FieldError>{t.whatsappInvalid}</FieldError> : <FieldDescription>{t.whatsappHint}</FieldDescription>}
            </Field>
            {state === 'stale' && (
              <Alert className="items-center has-[>svg]:grid-cols-[auto_1fr_auto] has-data-[slot=alert-action]:pr-2.5">
                {/* AlertAction kept on the sentence's line, but in the alert's grid instead of pinned to its
                    corner, so a long label keeps the alert's padding and sits centred beside the sentence. */}
                <CircleAlert className="row-span-1! translate-y-0!" />
                <AlertDescription className="col-start-2">{t.stale}</AlertDescription>
                <AlertAction className="static col-start-3 row-start-1">
                  <Button size="sm" variant="outline">{t.loadLatest}</Button>
                </AlertAction>
              </Alert>
            )}
            {state === 'failed' && (
              <Alert variant="destructive">
                <CircleAlert />
                <AlertDescription className="flex flex-col items-start gap-1">
                  {t.saveFailed}
                  <Reference t={t} id="4bf92f35" align="start" />
                </AlertDescription>
              </Alert>
            )}
            <Field orientation="horizontal">
              <Button type="submit" disabled={!changed || state === 'saving'}>
                {state === 'saving' && <Spinner data-icon="inline-start" />}
                {t.save}
              </Button>
              {changed && <Button type="button" variant="ghost" disabled={state === 'saving'}>{t.discard}</Button>}
              {state === 'saved' && <span className="text-muted-foreground text-sm">{t.saved}</span>}
            </Field>
          </FieldGroup>
        </form>
      )}

      <AlertDialog open={state === 'leave'}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>{t.leaveTitle}</AlertDialogTitle>
            <AlertDialogDescription>{t.leaveBody}</AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>{t.keepEditing}</AlertDialogCancel>
            <AlertDialogAction variant="destructive">{t.discard}</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  )
}

function LogoSection({ t, lang, account, state, readOnly }: { t: Text; lang: Lang; account: Account; state: DetailsState; readOnly: boolean }) {
  const size = `${new Intl.NumberFormat(lang === 'pt' ? 'pt-PT' : 'en-GB', { maximumFractionDigits: 1 }).format(3.4)} MB`
  const none = state === 'logo-none'
  const uploading = state === 'logo-uploading'
  const showLogo = !none
  return (
    <FieldSet>
      <FieldLegend>{t.logo}</FieldLegend>
      <div className="flex items-center gap-4">
        <div className={cn('bg-muted relative flex size-20 shrink-0 items-center justify-center overflow-hidden rounded-lg border', (state === 'logo-too-large' || state === 'logo-wrong-type') && 'border-destructive')}>
          {showLogo ? (
            <img src={logoUrl} alt="" className={cn('size-full object-contain', uploading && 'opacity-40')} />
          ) : (
            <span className="text-muted-foreground text-lg font-medium">{account.initials}</span>
          )}
          {uploading && <Spinner className="absolute size-5" />}
        </div>
        {!readOnly && (
          <div className="flex flex-col gap-2">
            <div className="flex gap-2">
              {none ? (
                <Button variant="outline" disabled={uploading}>
                  <ImageUp data-icon="inline-start" />
                  {t.uploadLogo}
                </Button>
              ) : (
                <>
                  <Button variant="outline" disabled={uploading}>
                    <Pencil data-icon="inline-start" />
                    {t.change}
                  </Button>
                  <Button variant="ghost" disabled={uploading}>
                    <Trash2 data-icon="inline-start" />
                    {t.remove}
                  </Button>
                </>
              )}
            </div>
            {state === 'logo-too-large' ? (
              <FieldError>{t.logoTooLarge(size)}</FieldError>
            ) : state === 'logo-wrong-type' ? (
              <FieldError>{t.logoWrongType}</FieldError>
            ) : state === 'logo-remove-failed' ? (
              <div className="flex flex-col items-start gap-0.5">
                <FieldError>{t.logoRemoveFailed}</FieldError>
                <Reference t={t} id="4bf92f35" align="start" />
              </div>
            ) : state === 'logo-failed' ? (
              <div className="flex flex-col items-start gap-0.5">
                <FieldError>{t.logoFailed}</FieldError>
                <Reference t={t} id="4bf92f35" align="start" />
              </div>
            ) : (
              <FieldDescription>
                {t.logoHint}
                {state === 'logo-done' && <span className="text-foreground ml-2">{t.saved}</span>}
              </FieldDescription>
            )}
          </div>
        )}
      </div>
      {state === 'logo-stale' && (
        <Alert className="items-center has-[>svg]:grid-cols-[auto_1fr_auto] has-data-[slot=alert-action]:pr-2.5">
          <CircleAlert className="row-span-1! translate-y-0!" />
          <AlertDescription className="col-start-2">{t.stale}</AlertDescription>
          <AlertAction className="static col-start-3 row-start-1">
            <Button size="sm" variant="outline">{t.loadLatest}</Button>
          </AlertAction>
        </Alert>
      )}
      <AlertDialog open={state === 'logo-remove' || state === 'logo-removing'}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>{t.removeLogoTitle}</AlertDialogTitle>
            <AlertDialogDescription>{t.removeLogoBody}</AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>{t.cancel}</AlertDialogCancel>
            <AlertDialogAction variant="destructive" disabled={state === 'logo-removing'}>
              {state === 'logo-removing' && <Spinner data-icon="inline-start" />}
              {t.remove}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </FieldSet>
  )
}
