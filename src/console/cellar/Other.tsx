// Shared link, the two import pages, and the home's Cellar card.
import { Pencil } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { AccountLogo } from '../AccountLogo'
import { type Account, productName } from '../data'
import { Check, CircleAlert, Copy, ExternalLink, FileSpreadsheet, FileText, FileUp, Image, SearchX, Upload, Wine as WineIcon, X } from 'lucide-react'
import { Alert, AlertDescription } from '@/components/ui/alert'
import {
  AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription,
  AlertDialogFooter, AlertDialogHeader, AlertDialogTitle,
} from '@/components/ui/alert-dialog'
import { Button } from '@/components/ui/button'
import { Card, CardAction, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from '@/components/ui/empty'
import { Field, FieldDescription, FieldError, FieldGroup, FieldLabel } from '@/components/ui/field'
import { InputGroup, InputGroupAddon, InputGroupInput, InputGroupText } from '@/components/ui/input-group'
import { Spinner } from '@/components/ui/spinner'
import { cn } from '@/lib/utils'
import type { Lang, Text } from '../text'
import { drafts, sharedAddress } from './data'
import { mb } from './format'
import { Reference } from './Reference'
import { cellarText } from './text'
import { SharedLinkLine, WineTable } from './Wines'

export type SharedLinkState = 'none' | 'set' | 'changing' | 'taken' | 'saving' | 'read-only' | 'no-whatsapp' | 'cellar-off'

export function SharedLink({ lang, state }: { lang: Lang; state: SharedLinkState }) {
  const t = cellarText[lang]
  const value = state === 'none' ? '' : state === 'changing' || state === 'taken' || state === 'saving' ? 'quinta-ferreira' : sharedAddress
  const set = state !== 'none'
  return (
    <div className="mx-auto flex w-full max-w-2xl flex-col gap-8 py-4">
      <div className="flex flex-col gap-1">
        <h1 className="text-2xl font-semibold tracking-tight">{t.sharedLink}</h1>
        <p className="text-muted-foreground text-sm">{t.sharedLinkHint}</p>
      </div>
      {state === 'read-only' ? (
        <dl className="grid grid-cols-[10rem_1fr] gap-x-6 gap-y-4 text-sm">
          <dt className="text-muted-foreground">{t.address}</dt>
          <dd>{value}</dd>
        </dl>
      ) : (
        <form onSubmit={(e) => e.preventDefault()}>
          <FieldGroup>
            <Field data-invalid={state === 'taken' || undefined}>
              <FieldLabel htmlFor="address">{t.address}</FieldLabel>
              <InputGroup>
                <InputGroupAddon><InputGroupText>cellar.lumeserve.com/</InputGroupText></InputGroupAddon>
                <InputGroupInput id="address" defaultValue={value} key={value} aria-invalid={state === 'taken' || undefined} readOnly={state === 'saving'} />
              </InputGroup>
              {state === 'taken' ? <FieldError>{t.addressTaken}</FieldError> : <FieldDescription>{state === 'none' ? t.addressNone : t.addressHint}</FieldDescription>}
            </Field>
            <Field orientation="horizontal">
              <Button type="submit" disabled={!['changing', 'taken', 'saving', 'none'].includes(state) || state === 'saving'}>
                {state === 'saving' && <Spinner data-icon="inline-start" />}
                {t.save}
              </Button>
            </Field>
          </FieldGroup>
        </form>
      )}
      {set && state !== 'cellar-off' && (
        <div className="flex flex-col gap-2 rounded-lg border p-4">
          <div className="flex items-center justify-between gap-3">
            <div className="flex flex-col">
              <span className="text-sm font-medium">Cellar</span>
              <span className="text-muted-foreground text-sm">cellar.lumeserve.com/{sharedAddress}</span>
            </div>
            <div className="flex gap-1">
              <Button variant="outline" size="sm"><Copy data-icon="inline-start" />{t.copy}</Button>
              <Button variant="outline" size="sm"><ExternalLink data-icon="inline-start" />{t.open}</Button>
            </div>
          </div>
          {state === 'no-whatsapp' && (
            <Alert className="mt-2">
              <CircleAlert />
              <AlertDescription className="flex flex-col items-start gap-2">
                {t.noWhatsappLinkEarly}
                <Button size="sm" variant="outline">{t.addWhatsapp}</Button>
              </AlertDescription>
            </Alert>
          )}
        </div>
      )}
      <AlertDialog open={state === 'changing'}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>{t.changeAddressTitle}</AlertDialogTitle>
            <AlertDialogDescription>{t.changeAddressBody(`cellar.lumeserve.com/${sharedAddress}`)}</AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>{t.cancel}</AlertDialogCancel>
            <AlertDialogAction>{t.changeAddress}</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  )
}

type FileRowState = 'uploading' | 'uploaded' | 'wrong-type' | 'too-large' | 'failed' | 'not-uploaded'
const files: { name: string; bytes: number; kind: 'sheet' | 'pdf' | 'photo' }[] = [
  { name: 'tabela-precos-2026.xlsx', bytes: 84_000, kind: 'sheet' },
  { name: 'catalogo-outono.pdf', bytes: 3_400_000, kind: 'pdf' },
  { name: 'rotulo-crasto.jpg', bytes: 2_200_000, kind: 'photo' },
]

export type NewImportState = 'nothing' | 'dragging' | 'uploading' | 'uploaded' | 'refused' | 'failed-upload' | 'ten' | 'starting' | 'start-failed' | 'refused-on-start' | 'running'

export function NewImport({ lang, state }: { lang: Lang; state: NewImportState }) {
  const t = cellarText[lang]
  const rows: FileRowState[] =
    state === 'uploading' ? ['uploaded', 'uploading', 'uploading']
      : state === 'refused' ? ['uploaded', 'too-large', 'wrong-type']
        : state === 'failed-upload' ? ['uploaded', 'failed', 'uploaded']
          : state === 'refused-on-start' ? ['uploaded', 'not-uploaded', 'uploaded']
          : ['uploaded', 'uploaded', 'uploaded']
  const list = state === 'nothing' || state === 'dragging' ? [] : state === 'ten' ? Array.from({ length: 10 }, (_, i) => files[i % 3]) : files
  const ready = list.length > 0 && !rows.includes('uploading')
  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col gap-6 py-4">
      <div className="flex flex-col gap-1">
        <h1 className="text-2xl font-semibold tracking-tight">{t.importTitle}</h1>
        <p className="text-muted-foreground text-sm">{t.importHint}</p>
      </div>
      <div className={cn('flex flex-col items-center gap-2 rounded-lg border-2 border-dashed p-8 text-center', state === 'dragging' && 'border-primary bg-accent', state === 'ten' && 'opacity-50')}>
        <Upload className="text-muted-foreground size-6" />
        <p className="text-sm">{t.dropFiles}</p>
        <Button variant="outline" size="sm" disabled={state === 'ten'}>{t.chooseFiles}</Button>
        <p className="text-muted-foreground text-xs">{state === 'ten' ? t.tooManyFiles : t.filesHint}</p>
      </div>
      {list.length > 0 && (
        <ul className="flex flex-col gap-2">
          {list.map((f, i) => {
            const s: FileRowState = state === 'ten' ? 'uploaded' : rows[i]
            const Icon = f.kind === 'sheet' ? FileSpreadsheet : f.kind === 'pdf' ? FileText : Image
            const bad = s === 'wrong-type' || s === 'too-large' || s === 'failed' || s === 'not-uploaded'
            const bytes = s === 'too-large' ? 14_200_000 : f.bytes
            const name = s === 'wrong-type' ? 'notas.docx' : f.name
            return (
              <li key={i} className={cn('flex items-center gap-3 rounded-lg border p-3', bad && 'border-destructive')}>
                <Icon className="text-muted-foreground size-5 shrink-0" />
                <div className="flex min-w-0 flex-1 flex-col">
                  <span className="truncate text-sm font-medium">{name}</span>
                  <span className={cn('text-xs', bad ? 'text-destructive' : 'text-muted-foreground')}>
                    {s === 'not-uploaded' ? t.importNotUploaded : s === 'too-large' ? t.importTooLarge(mb(bytes, lang)) : s === 'wrong-type' ? t.importWrongType : s === 'failed' ? t.uploadFailed : s === 'uploading' ? t.uploading : `${mb(bytes, lang)} MB · ${t.uploaded}`}
                  </span>
                </div>
                {s === 'uploading' ? <Spinner /> : s === 'uploaded' ? <Check className="text-muted-foreground size-4" /> : s === 'failed' ? <Button variant="outline" size="sm">{t.tryAgain}</Button> : null}
                <Button variant="ghost" size="icon-sm" aria-label={t.remove}><X /></Button>
              </li>
            )
          })}
        </ul>
      )}
      {state === 'running' && (
        <Alert variant="destructive">
          <CircleAlert />
          <AlertDescription className="flex flex-col items-start gap-2">
            {t.importRunning}
            <Button variant="outline" size="sm">{t.seeRunningImport}</Button>
          </AlertDescription>
        </Alert>
      )}
      {state === 'start-failed' && (
        <Alert variant="destructive">
          <CircleAlert />
          <AlertDescription className="flex flex-col items-start gap-1">
            {t.startFailed}
            <Reference lang={lang} id="1d7f3e02a9b84c6d8e0f2a4b6c8d0e1f" />
          </AlertDescription>
        </Alert>
      )}
      <Button className="self-start" disabled={!ready || state === 'starting' || state === 'refused-on-start'}>
        {state === 'starting' ? <Spinner data-icon="inline-start" /> : <FileUp data-icon="inline-start" />}
        {t.startImport}
      </Button>
    </div>
  )
}

export type ImportState = 'running' | 'taking-longer' | 'done' | 'unreadable' | 'no-wines' | 'too-much' | 'gone'

export function ImportPage({ lang, state }: { lang: Lang; state: ImportState }) {
  const t = cellarText[lang]
  if (state === 'running' || state === 'taking-longer')
    return (
      <Empty className="my-auto">
        <EmptyHeader>
          <EmptyMedia><Spinner className="size-8" /></EmptyMedia>
          <EmptyTitle>{t.reading}</EmptyTitle>
          <EmptyDescription>{state === 'taking-longer' ? t.takingLonger : t.readingHint}</EmptyDescription>
        </EmptyHeader>
      </Empty>
    )
  if (state !== 'done')
    return (
      <Empty className="my-auto">
        <EmptyHeader>
          <EmptyMedia variant="icon">{state === 'gone' ? <SearchX /> : <CircleAlert />}</EmptyMedia>
          <EmptyTitle>{state === 'unreadable' ? t.unreadable : state === 'no-wines' ? t.noWines : state === 'too-much' ? t.tooMuch : t.importGone}</EmptyTitle>
          {state !== 'gone' && <EmptyDescription>{state === 'unreadable' ? t.unreadableHint : state === 'too-much' ? t.tooMuchHint : t.noWinesHint}</EmptyDescription>}
        </EmptyHeader>
        <EmptyContent><Button variant="outline">{state === 'gone' ? t.goToWines : t.tryOtherFiles}</Button></EmptyContent>
      </Empty>
    )
  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 py-4">
      <div className="flex flex-col gap-1">
        <h1 className="text-2xl font-semibold tracking-tight">{t.importDone(drafts.length)}</h1>
        <p className="text-muted-foreground text-sm">{t.importDoneHint}</p>
      </div>
      <WineTable lang={lang} t={t} wines={drafts} />
    </div>
  )
}

export type CardState = 'counts' | 'no-wines' | 'failed'

export function CellarCard({ lang, state }: { lang: Lang; state: CardState }) {
  const t = cellarText[lang]
  return (
    <Card className="max-w-md">
      <CardHeader>
        <CardTitle className="flex items-center gap-2"><WineIcon className="size-4" />Cellar</CardTitle>
        <CardDescription>
          {state === 'counts' ? t.cellarCounts(12, 3) : state === 'no-wines' ? t.noWinesShort : t.countsFailed}
        </CardDescription>
        <CardAction>{state === 'no-wines' && <Button size="sm" variant="outline">{t.addWine}</Button>}</CardAction>
      </CardHeader>
      <CardContent><SharedLinkLine t={t} state="set" /></CardContent>
      <CardFooter><Button variant="outline" size="sm">{t.openCellar}</Button></CardFooter>
    </Card>
  )
}

// The home, with the modules' cards under the account's summary.
export function HomeWithCellar({ t, lang, account, state }: { t: Text; lang: Lang; account: Account; state: CardState }) {
  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col gap-8 py-4">
      <div className="flex items-center gap-4">
        <AccountLogo account={account} className="size-16 text-lg" />
        <h1 className="flex-1 text-2xl font-semibold tracking-tight">{account.name}</h1>
        <Button variant="outline"><Pencil data-icon="inline-start" />{t.editDetails}</Button>
      </div>
      <dl className="grid grid-cols-[10rem_1fr] gap-x-6 gap-y-4 border-t pt-6 text-sm">
        <dt className="text-muted-foreground">{t.whatsapp}</dt>
        <dd className="tabular-nums">{account.whatsapp ?? t.notSet}</dd>
        <dt className="text-muted-foreground">{t.products}</dt>
        <dd className="flex flex-wrap gap-2">
          {account.products.map((p) => <Badge key={p} variant="secondary">{productName[p]}</Badge>)}
        </dd>
      </dl>
      <CellarCard lang={lang} state={state} />
    </div>
  )
}
