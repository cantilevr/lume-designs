// /accounts/{accountId}/cellar/wines/new and /accounts/{accountId}/cellar/wines/{wineId}.
import { CircleAlert, FileText, ImageUp, MoreHorizontal, Pencil, Trash2, Upload, Wine as WineIcon } from 'lucide-react'
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'
import {
  AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription,
  AlertDialogFooter, AlertDialogHeader, AlertDialogTitle,
} from '@/components/ui/alert-dialog'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu'
import { Empty, EmptyContent, EmptyHeader, EmptyMedia, EmptyTitle } from '@/components/ui/empty'
import { FieldDescription, FieldError, FieldLegend, FieldSeparator, FieldSet } from '@/components/ui/field'
import { Spinner } from '@/components/ui/spinner'
import { cn } from '@/lib/utils'
import type { Lang } from '../text'
import { crasto, photos, type Wine as WineData, wines } from './data'
import { mb, money, percent, size, text } from './format'
import { Reference } from './Reference'
import { type CellarText, cellarText, list } from './text'
import { WineThumbnail } from './Wines'
import { type FormState, WineForm } from './WineForm'

export function AddWine({ lang, state, single }: { lang: Lang; state: FormState; single?: boolean }) {
  const t = cellarText[lang]
  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col gap-8 py-4">
      <h1 className="text-2xl font-semibold tracking-tight">{t.addWine}</h1>
      <WineForm lang={lang} state={state} wine={crasto} single={single} />
    </div>
  )
}

export type WineState =
  | 'draft-missing' | 'draft-complete' | 'published' | 'publishing' | 'publish-failed' | 'unpublish-failed'
  | 'publish-incomplete' | 'save-incomplete' | 'changed-on-button' | 'save-before-publish'
  | 'remove' | 'removing' | 'remove-failed' | 'gone' | 'stale' | 'read-only' | 'no-publish' | 'no-remove'
  | 'photo-none' | 'photo-uploading' | 'photo-wrong-type' | 'photo-too-large' | 'photo-failed' | 'photo-remove' | 'photo-done'
  | 'photo-remove-failed' | 'photo-no-permission'
  | 'sheet-none' | 'sheet-uploading' | 'sheet-done' | 'sheet-wrong-type' | 'sheet-too-large' | 'sheet-failed' | 'sheet-remove'
  | 'sheet-remove-failed' | 'sheet-no-permission'

export function WinePage({ lang, state, single }: { lang: Lang; state: WineState; single?: boolean }) {
  const t = cellarText[lang]
  if (state === 'gone')
    return (
      <Empty className="my-auto">
        <EmptyHeader>
          <EmptyMedia variant="icon"><WineIcon /></EmptyMedia>
          <EmptyTitle>{t.wineGone}</EmptyTitle>
        </EmptyHeader>
        <EmptyContent><Button variant="outline">{t.goToWines}</Button></EmptyContent>
      </Empty>
    )
  const wine: WineData =
    state === 'draft-missing' || state === 'save-before-publish' ? wines[5]
      : state === 'draft-complete' ? wines[4]
        : state === 'publish-incomplete' ? { ...wines[4], missing: ['alcohol'] as WineData['missing'] }
        : state === 'photo-none' ? { ...crasto, photo: null }
          : state === 'sheet-none' ? { ...crasto, sheet: null }
            : crasto
  const draft = wine.status === 'DRAFT'
  const name = [wine.producer, text(wine.name, lang), wine.vintage].filter(Boolean).join(' ')
  const readOnly = state === 'read-only'
  const missing = wine.missing
  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col gap-8 py-4">
      <div className="flex items-start gap-4">
        <WineThumbnail wine={wine} large />
        <div className="flex min-w-0 flex-1 flex-col gap-1.5">
          <h1 className="text-2xl font-semibold tracking-tight">{name}</h1>
          <div>{draft ? <Badge variant="outline">{t.draft}</Badge> : <Badge>{t.publishedOne}</Badge>}</div>
        </div>
        {!readOnly && state !== 'no-publish' && (
          draft ? (
            <Button disabled={missing.length > 0}>{t.publish}</Button>
          ) : (
            <Button variant="outline" disabled={state === 'publishing'}>
              {state === 'publishing' && <Spinner data-icon="inline-start" />}
              {t.unpublish}
            </Button>
          )
        )}
        {!readOnly && state !== 'no-remove' && (
          <DropdownMenu open={state === 'remove' || undefined} modal={false}>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon" aria-label={t.more}><MoreHorizontal /></Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem variant="destructive"><Trash2 />{t.remove}</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        )}
      </div>

      {draft && missing.length > 0 && (
        <Alert>
          <CircleAlert />
          <AlertTitle>{t.missingTitle}</AlertTitle>
          <AlertDescription>{t.missingBody(list(missing.map((m) => t.missing[m]), lang))}</AlertDescription>
        </Alert>
      )}
      {state === 'publish-failed' && <Toast text={t.publishFailed} lang={lang} />}
      {state === 'unpublish-failed' && <Toast text={t.unpublishFailed} lang={lang} />}
      {state === 'remove-failed' && <Toast text={t.removeFailed} lang={lang} />}
      {state === 'changed-on-button' && <Toast text={t.changedElsewhere} />}

      {readOnly ? (
        <SheetField t={t} lang={lang} wine={wine} state={state} readOnly />
      ) : (
        <div className="grid gap-8 md:grid-cols-2">
          <PhotoField t={t} lang={lang} wine={wine} state={state} />
          <SheetField t={t} lang={lang} wine={wine} state={state} readOnly={false} />
        </div>
      )}

      <FieldSeparator />

      {readOnly ? (
        <WineDetails t={t} lang={lang} wine={wine} />
      ) : (
        <WineForm
          lang={lang}
          wine={wine}
          onPage
          single={single}
          state={state === 'stale' ? 'stale' : state === 'save-incomplete' ? 'incomplete' : state === 'save-before-publish' ? 'filled' : 'empty'}
        />
      )}

      <AlertDialog open={state === 'remove' || state === 'removing'}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>{t.removeWineTitle}</AlertDialogTitle>
            <AlertDialogDescription>{t.removeWineBody}</AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel disabled={state === 'removing'}>{t.cancel}</AlertDialogCancel>
            <AlertDialogAction variant="destructive" disabled={state === 'removing'}>
              {state === 'removing' && <Spinner data-icon="inline-start" />}
              {t.remove}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
      <AlertDialog open={state === 'save-before-publish'}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>{t.saveBeforePublishTitle}</AlertDialogTitle>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>{t.cancel}</AlertDialogCancel>
            <AlertDialogAction>{t.saveAndPublish}</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
      <AlertDialog open={state === 'photo-remove' || state === 'sheet-remove'}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>{state === 'photo-remove' ? t.removePhotoTitle : t.removeSheetTitle}</AlertDialogTitle>
            <AlertDialogDescription>{state === 'photo-remove' ? t.removePhotoBody : t.removeSheetBody}</AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>{t.cancel}</AlertDialogCancel>
            <AlertDialogAction variant="destructive">{t.remove}</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  )
}

function Toast({ text, lang }: { text: string; lang?: Lang }) {
  return (
    <div role="status" className="bg-popover fixed right-6 bottom-6 z-50 flex max-w-sm flex-col gap-0.5 rounded-lg border p-4 text-sm shadow-lg">
      <span className="font-medium">{text}</span>
      {lang && <Reference lang={lang} id="9a01bc33c5e74a8b9d0f1e2a3b4c5d6f" />}
    </div>
  )
}

function PhotoField({ t, lang, wine, state }: { t: CellarText; lang: Lang; wine: WineData; state: WineState }) {
  const bad = state === 'photo-wrong-type' || state === 'photo-too-large'
  const uploading = state === 'photo-uploading'
  const src = uploading ? photos.white : wine.photo
  const allowed = state !== 'photo-no-permission'
  return (
    <FieldSet>
      <FieldLegend>{t.photo}</FieldLegend>
      <div className="flex items-center gap-4">
        <div className={cn('bg-muted relative flex size-24 shrink-0 items-center justify-center overflow-hidden rounded-lg border', bad && 'border-destructive')}>
          {src ? <img src={src} alt="" className={cn('size-full object-contain', uploading && 'opacity-40')} /> : <WineIcon className="text-muted-foreground size-8" />}
          {uploading && <Spinner className="absolute size-6" />}
        </div>
        {allowed && <div className="flex flex-wrap gap-2">
            {src ? (
              <>
                <Button variant="outline" size="sm" disabled={uploading}><Pencil data-icon="inline-start" />{t.change}</Button>
                <Button variant="ghost" size="sm" disabled={uploading}><Trash2 data-icon="inline-start" />{t.remove}</Button>
              </>
            ) : (
              <Button variant="outline" size="sm"><ImageUp data-icon="inline-start" />{t.uploadPhoto}</Button>
            )}
        </div>}
      </div>
      {state === 'photo-wrong-type' ? <FieldError>{t.photoWrongType}</FieldError>
        : state === 'photo-too-large' ? <FieldError>{t.photoTooLarge(mb(7_340_032, lang))}</FieldError>
          : state === 'photo-failed' ? <FieldError className="flex flex-col items-start gap-1">{t.photoFailed}<Reference lang={lang} id="7c3e1a9b0d2f4e6a8b1c3d5e7f9a0b2c" /></FieldError>
            : state === 'photo-remove-failed' ? <FieldError>{t.photoRemoveFailed}</FieldError>
            : !allowed ? null
            : <FieldDescription>{t.photoHint}{state === 'photo-done' && <span className="ml-2">{t.saved}</span>}</FieldDescription>}
    </FieldSet>
  )
}

function SheetField({ t, lang, wine, state, readOnly }: { t: CellarText; lang: Lang; wine: WineData; state: WineState; readOnly: boolean }) {
  const uploading = state === 'sheet-uploading'
  const sheet = uploading ? { name: 'ficha-tecnica.pdf', bytes: 2_100_000 } : wine.sheet
  const allowed = !readOnly && state !== 'sheet-no-permission'
  const bad = state === 'sheet-too-large' || state === 'sheet-wrong-type'
  return (
    <FieldSet>
      <FieldLegend>{t.sheet}</FieldLegend>
      {sheet ? (
        <div className={cn('flex items-center gap-3 rounded-lg border p-3', bad && 'border-destructive')}>
          <FileText className="text-muted-foreground size-5 shrink-0" />
          <div className="flex min-w-0 flex-1 flex-col">
            <a href="#wine" className="truncate text-sm font-medium underline-offset-4 hover:underline">{t.sheet}</a>
            <span className="text-muted-foreground text-xs">
              {uploading ? t.uploading : `PDF, ${mb(sheet.bytes, lang)} MB`}
            </span>
          </div>
          {uploading ? <Spinner /> : allowed && (
            <div className="flex gap-1">
              <Button variant="ghost" size="sm">{t.change}</Button>
              <Button variant="ghost" size="sm">{t.remove}</Button>
            </div>
          )}
        </div>
      ) : !allowed ? (
        <span className="text-muted-foreground text-sm">{t.notSet}</span>
      ) : (
        <Button variant="outline" size="sm" className="self-start"><Upload data-icon="inline-start" />{t.uploadSheet}</Button>
      )}
      {state === 'sheet-too-large' ? <FieldError>{t.sheetTooLarge(mb(12_800_000, lang))}</FieldError>
        : state === 'sheet-wrong-type' ? <FieldError>{t.sheetWrongType}</FieldError>
        : state === 'sheet-failed' ? <FieldError className="flex flex-col items-start gap-1">{t.sheetFailed}<Reference lang={lang} id="2d4f6a8c0e1b3d5f7a9c1e3b5d7f9a1c" /></FieldError>
        : state === 'sheet-remove-failed' ? <FieldError>{t.sheetRemoveFailed}</FieldError>
        : allowed && <FieldDescription>{t.sheetHint}{state === 'sheet-done' && <span className="ml-2">{t.saved}</span>}</FieldDescription>}
    </FieldSet>
  )
}

function WineDetails({ t, lang, wine }: { t: CellarText; lang: Lang; wine: WineData }) {
  const row = (term: string, value: React.ReactNode) => (
    <>
      <dt className="text-muted-foreground">{term}</dt>
      <dd>{value ?? <span className="text-muted-foreground">{t.notSet}</span>}</dd>
    </>
  )
  return (
    <dl className="grid grid-cols-[10rem_1fr] gap-x-6 gap-y-4 text-sm">
      {row(t.producer, wine.producer)}
      {row(t.name, text(wine.name, lang))}
      {row(t.region, wine.region)}
      {row(t.grapes, wine.grapes.join(', ') || null)}
      {row(t.vintage, wine.vintage)}
      {row(t.alcohol, wine.alcohol ? percent(wine.alcohol, lang) : null)}
      {row(t.notes, text(wine.notes, lang))}
      {row(t.formats, (
        <ul className="flex flex-col gap-1">
          {wine.offers.map((o) => (
            <li key={o.id} className="tabular-nums">{o.units > 1 ? `${o.units} x ` : ''}{size(o.volumeMl, lang)} · {money(o.cents, lang)}</li>
          ))}
        </ul>
      ))}
    </dl>
  )
}
