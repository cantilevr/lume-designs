// WineForm: the facts, name, notes and formats, on Add a wine and on a wine's page.
import { CircleAlert, Plus, Trash2, X } from 'lucide-react'
import { Alert, AlertAction, AlertDescription } from '@/components/ui/alert'
import {
  AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription,
  AlertDialogFooter, AlertDialogHeader, AlertDialogTitle,
} from '@/components/ui/alert-dialog'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Field, FieldDescription, FieldError, FieldGroup, FieldLabel, FieldLegend, FieldSet } from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import { InputGroup, InputGroupAddon, InputGroupInput, InputGroupText } from '@/components/ui/input-group'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Spinner } from '@/components/ui/spinner'
import { Textarea } from '@/components/ui/textarea'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'
import { cn } from '@/lib/utils'
import type { Lang } from '../text'
import type { Wine } from './data'
import { Reference } from './Reference'
import { type CellarText, cellarText, list } from './text'

export type FormState =
  | 'empty' | 'filled' | 'suggestions' | 'no-suggestions' | 'refused-en' | 'refused-format' | 'too-many-formats'
  | 'too-many-grapes' | 'other-size' | 'no-size' | 'saving' | 'saved' | 'failed' | 'leave' | 'stale' | 'incomplete'

const sizeKey = (o: { volumeMl: number; units: number }) =>
  o.units === 1 ? ({ 375: 's375', 500: 's500', 750: 's750', 1500: 'magnum' } as const)[o.volumeMl as 375] ?? 'other'
    : o.volumeMl === 750 && o.units === 6 ? 'case6' : o.volumeMl === 750 && o.units === 12 ? 'case12' : 'other'

export function WineForm({ lang, state, wine, onPage, single }: { lang: Lang; state: FormState; wine: Wine | null; onPage?: boolean; single?: boolean }) {
  const t = cellarText[lang]
  const filled = onPage || state !== 'empty' ? wine : null
  const changed = !['empty', 'saved'].includes(state) || !onPage
  const offers = filled?.offers.length ? filled.offers : [{ id: 'new', volumeMl: 750, units: 1, cents: 0 }]
  const many = state === 'too-many-formats'
  const grapes = state === 'too-many-grapes'
    ? ['Touriga Nacional', 'Touriga Franca', 'Tinta Roriz', 'Tinta Barroca', 'Tinto Cão', 'Sousão', 'Tinta Amarela', 'Rufete', 'Bastardo', 'Tinta Francisca']
    : filled?.grapes ?? []
  const lockedForSave = state === 'saving'
  return (
    <form onSubmit={(e) => e.preventDefault()} className="flex flex-col gap-8">
      <FieldGroup>
        <div className="grid gap-6 md:grid-cols-2">
          <Field>
            <FieldLabel htmlFor="producer">{t.producer}</FieldLabel>
            <div className="relative">
              <Input id="producer" defaultValue={state === 'suggestions' || state === 'no-suggestions' ? (state === 'suggestions' ? 'Quinta' : 'Adega Ma') : filled?.producer ?? ''} readOnly={lockedForSave} />
              {(state === 'suggestions' || state === 'no-suggestions') && (
                <div className="bg-popover text-popover-foreground absolute top-full z-10 mt-1 w-full rounded-md border p-1 shadow-md">
                  {state === 'suggestions' ? (
                    ['Quinta do Crasto', 'Quinta do Vallado', 'Quinta da Pellada'].map((s, i) => (
                      <div key={s} className={cn('rounded-sm px-2 py-1.5 text-sm', i === 0 && 'bg-accent')}>{s}</div>
                    ))
                  ) : (
                    <div className="text-muted-foreground px-2 py-1.5 text-sm">{t.noSuggestions}</div>
                  )}
                </div>
              )}
            </div>
          </Field>
          <TranslatedField single={single} id="name" label={t.name} value={filled?.name ?? null} error={state === 'refused-en' ? t.tooLong(120) : undefined} showing={state === 'refused-en' ? 'en' : 'pt'} readOnly={lockedForSave} />
          <Field>
            <FieldLabel htmlFor="region">{t.region}</FieldLabel>
            <Input id="region" defaultValue={filled?.region ?? ''} readOnly={lockedForSave} />
          </Field>
          <Field data-invalid={grapes.length >= 10 || undefined}>
            <FieldLabel htmlFor="grapes">{t.grapes}</FieldLabel>
            <div className="border-input flex min-h-9 flex-wrap items-center gap-1.5 rounded-md border px-2 py-1.5">
              {grapes.map((g) => (
                <Badge key={g} variant="secondary" className="gap-1">{g}<X className="size-3" /></Badge>
              ))}
              <input id="grapes" className="min-w-20 flex-1 bg-transparent text-sm outline-none disabled:cursor-not-allowed" disabled={grapes.length >= 10} />
            </div>
            {grapes.length >= 10 ? <FieldDescription>{t.grapesTooMany(10)}</FieldDescription> : <FieldDescription>{t.grapesHint}</FieldDescription>}
          </Field>
          <Field>
            <FieldLabel htmlFor="vintage">{t.vintage}</FieldLabel>
            <Input id="vintage" inputMode="numeric" className="w-32" defaultValue={filled?.vintage ?? ''} readOnly={lockedForSave} />
            <FieldDescription>{t.vintageHint}</FieldDescription>
          </Field>
          <Field>
            <FieldLabel htmlFor="alcohol">{t.alcohol}</FieldLabel>
            <InputGroup className="w-32">
              <InputGroupInput id="alcohol" inputMode="decimal" defaultValue={filled?.alcohol ? new Intl.NumberFormat(lang === 'pt' ? 'pt-PT' : 'en-GB').format(filled.alcohol / 10) : ''} readOnly={lockedForSave} />
              <InputGroupAddon align="inline-end"><InputGroupText>%</InputGroupText></InputGroupAddon>
            </InputGroup>
          </Field>
        </div>
        <TranslatedField single={single} id="notes" label={t.notes} value={filled?.notes ?? null} multiline showing="pt" readOnly={lockedForSave} />
      </FieldGroup>

      <FieldSet>
        <FieldLegend>{t.formats}</FieldLegend>
        <FieldDescription>{t.priceHint}</FieldDescription>
        <div className="flex flex-col gap-3">
          {(many ? Array.from({ length: 20 }, (_, i) => offers[i % offers.length]) : offers).slice(0, many ? 4 : undefined).map((o, i) => (
            <FormatRow key={i} t={t} offer={o} single={single} error={state === 'refused-format' && i === offers.length - 1 ? t.priceRequired : undefined} readOnly={lockedForSave} />
          ))}
          {many && <p className="text-muted-foreground text-sm">…</p>}
          {state === 'other-size' && (
            <FormatRow t={t} single={single} offer={{ id: 'y', volumeMl: 3000, units: 1, cents: 21000, label: { pt: 'Garrafeira', en: 'Garrafeira' } }} readOnly={false} />
          )}
          {state === 'no-size' && (
            <FormatRow t={t} single={single} offer={{ id: 'z', volumeMl: 750, units: 1, cents: 0 }} noSize sizeError={t.sizeRequired} readOnly={false} />
          )}
          {state === 'refused-format' && (
            <FormatRow t={t} single={single} offer={{ id: 'x', volumeMl: 750, units: 1, cents: 0 }} error={t.priceRequired} readOnly={false} />
          )}
          <div className="flex items-center gap-3">
            <Button type="button" variant="outline" size="sm" disabled={many}><Plus data-icon="inline-start" />{t.addFormat}</Button>
            {many && <span className="text-muted-foreground text-sm">{t.offersTooMany(20)}</span>}
          </div>
        </div>
      </FieldSet>

      {state === 'stale' && (
        <Alert className="items-center has-[>svg]:grid-cols-[auto_1fr_auto]">
          <CircleAlert className="row-span-1! translate-y-0!" />
          <AlertDescription className="col-start-2">{t.stale}</AlertDescription>
          <AlertAction className="static col-start-3 row-start-1">
            <Button size="sm" variant="outline">{t.loadLatest}</Button>
          </AlertAction>
        </Alert>
      )}
      {state === 'incomplete' && (
        <Alert variant="destructive">
          <CircleAlert />
          <AlertDescription>{t.incomplete(list([t.missing.producer], lang))}</AlertDescription>
        </Alert>
      )}
      {state === 'failed' && (
        <Alert variant="destructive">
          <CircleAlert />
          <AlertDescription className="flex flex-col items-start gap-1">
            {t.saveFailed}
            <Reference lang={lang} id="4bf92f35e1a04c7b9d2e6f8a0b1c3d5e" />
          </AlertDescription>
        </Alert>
      )}

      <Field orientation="horizontal">
        <Button type="submit" disabled={(onPage && !changed) || state === 'saving'}>
          {state === 'saving' && <Spinner data-icon="inline-start" />}
          {t.save}
        </Button>
        {onPage ? changed && <Button type="button" variant="ghost" disabled={state === 'saving'}>{t.discard}</Button> : <Button type="button" variant="ghost">{t.cancel}</Button>}
        {state === 'saved' && <span className="text-muted-foreground text-sm">{t.saved}</span>}
      </Field>

      <AlertDialog open={state === 'leave'}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>{lang === 'pt' ? 'Descartar as alterações?' : 'Discard your changes?'}</AlertDialogTitle>
            <AlertDialogDescription>{lang === 'pt' ? 'O que alterou nesta página ainda não foi guardado.' : "What you changed on this page hasn't been saved yet."}</AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>{lang === 'pt' ? 'Continuar a editar' : 'Keep editing'}</AlertDialogCancel>
            <AlertDialogAction variant="destructive">{t.discard}</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </form>
  )
}

function TranslatedField({ id, label, value, error, showing, multiline, readOnly, single }: {
  single?: boolean; id: string; label: string; value: { pt?: string; en?: string } | null
  error?: string; showing: 'pt' | 'en'; multiline?: boolean; readOnly: boolean
}) {
  const v = value?.[showing] ?? ''
  const shown = error ? `${v} ${'Reserva Especial das Vinhas Velhas do Cima Corgo, '.repeat(3)}` : v
  return (
    <Field data-invalid={error ? true : undefined}>
      <div className="flex items-center justify-between">
        <FieldLabel htmlFor={id}>{label}</FieldLabel>
        {!single && <ToggleGroup type="single" size="sm" variant="outline" value={showing}>
          <ToggleGroupItem value="pt" className="px-2 text-xs">PT{value?.pt && <span className="bg-primary ml-1 size-1.5 rounded-full" />}</ToggleGroupItem>
          <ToggleGroupItem value="en" className={cn('px-2 text-xs', error && 'text-destructive')}>
            EN{(value?.en || error) && <span className={cn('ml-1 size-1.5 rounded-full', error ? 'bg-destructive' : 'bg-primary')} />}
          </ToggleGroupItem>
        </ToggleGroup>}
      </div>
      {multiline ? (
        <Textarea id={id} rows={4} defaultValue={shown} readOnly={readOnly} />
      ) : (
        <Input id={id} defaultValue={shown} aria-invalid={error ? true : undefined} readOnly={readOnly} />
      )}
      {error && <FieldError>{error}</FieldError>}
    </Field>
  )
}

function FormatRow({ t, offer, error, noSize, sizeError, readOnly, single }: { t: CellarText; offer: Wine['offers'][number]; error?: string; noSize?: boolean; sizeError?: string; readOnly: boolean; single?: boolean }) {
  const key = noSize ? '' : sizeKey(offer)
  const price = offer.cents ? (offer.cents / 100).toFixed(2).replace('.', ',') : ''
  return (
    <div className="grid grid-cols-[12rem_8rem_1fr_auto] items-start gap-3">
      <Field data-invalid={sizeError ? true : undefined}>
        <FieldLabel className="sr-only">{t.size}</FieldLabel>
        <Select value={key}>
          <SelectTrigger className="w-full" aria-invalid={sizeError ? true : undefined}><SelectValue placeholder={t.sizeChoose} /></SelectTrigger>
          <SelectContent>
            {(Object.keys(t.sizes) as (keyof CellarText['sizes'])[]).map((k) => (
              <SelectItem key={k} value={k}>{t.sizes[k]}</SelectItem>
            ))}
          </SelectContent>
        </Select>
        {key === 'other' && (
          <div className="grid grid-cols-[1fr_5rem] gap-2">
            <InputGroup>
              <InputGroupInput inputMode="numeric" aria-label={t.millilitres} defaultValue={offer.volumeMl} readOnly={readOnly} />
              <InputGroupAddon align="inline-end"><InputGroupText>ml</InputGroupText></InputGroupAddon>
            </InputGroup>
            <InputGroup>
              <InputGroupAddon><InputGroupText>x</InputGroupText></InputGroupAddon>
              <InputGroupInput inputMode="numeric" aria-label={t.units} defaultValue={offer.units} readOnly={readOnly} />
            </InputGroup>
          </div>
        )}
        {sizeError && <FieldError>{sizeError}</FieldError>}
      </Field>
      <Field data-invalid={error ? true : undefined}>
        <FieldLabel className="sr-only">{t.priceEuros}</FieldLabel>
        <InputGroup>
          <InputGroupInput inputMode="decimal" defaultValue={price} aria-invalid={error ? true : undefined} readOnly={readOnly} />
          <InputGroupAddon align="inline-end"><InputGroupText>€</InputGroupText></InputGroupAddon>
        </InputGroup>
        {error && <FieldError>{error}</FieldError>}
      </Field>
      <Field>
        <FieldLabel className="sr-only">{t.label}</FieldLabel>
        <InputGroup>
          <InputGroupInput placeholder={t.labelHint} defaultValue={offer.label?.pt ?? ''} readOnly={readOnly} />
          {!single && (
            <InputGroupAddon align="inline-end">
              <ToggleGroup type="single" size="sm" value="pt" className="h-6">
                <ToggleGroupItem value="pt" className="h-6 px-1.5 text-xs">PT</ToggleGroupItem>
                <ToggleGroupItem value="en" className="h-6 px-1.5 text-xs">EN</ToggleGroupItem>
              </ToggleGroup>
            </InputGroupAddon>
          )}
        </InputGroup>
      </Field>
      <Button type="button" variant="ghost" size="icon" aria-label={t.removeFormat}><Trash2 /></Button>
    </div>
  )
}
