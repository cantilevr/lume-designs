// /accounts/{accountId}/cellar/wines: the seller's catalogue, drafts and published together.
import { CircleAlert, Copy, ExternalLink, FileUp, Plus, Search, Wine as WineIcon, X } from 'lucide-react'
import { Alert, AlertAction, AlertDescription } from '@/components/ui/alert'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from '@/components/ui/empty'
import { Input } from '@/components/ui/input'
import { Spinner } from '@/components/ui/spinner'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'
import { cn } from '@/lib/utils'
import type { Lang } from '../text'
import { sharedAddress, type Wine, wines } from './data'
import { cheapest, money, size, text } from './format'
import { Reference } from './Reference'
import { type CellarText, cellarText } from './text'

export type WinesState = 'wines' | 'more' | 'loading-more' | 'none' | 'no-match' | 'read-only' | 'load-more-failed' | 'no-whatsapp' | 'no-address'

export function Wines({ lang, state }: { lang: Lang; state: WinesState }) {
  const t = cellarText[lang]
  const shown = state === 'none' || state === 'no-match' ? [] : wines
  const filtered = state === 'no-match'
  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 py-4">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="flex flex-col gap-1">
          <h1 className="text-2xl font-semibold tracking-tight">{t.wines}</h1>
          <SharedLinkLine t={t} state={state === 'no-address' ? 'none' : 'set'} />
        </div>
        {state !== 'read-only' && (
          <div className="flex gap-2">
            <Button variant="outline"><FileUp data-icon="inline-start" />{t.import}</Button>
            <Button><Plus data-icon="inline-start" />{t.addWine}</Button>
          </div>
        )}
      </div>

      {state === 'no-whatsapp' && (
        <Alert className="items-center has-[>svg]:grid-cols-[auto_1fr_auto]">
          <CircleAlert className="row-span-1! translate-y-0!" />
          <AlertDescription className="col-start-2">{t.noWhatsapp}</AlertDescription>
          <AlertAction className="static col-start-3 row-start-1">
            <Button size="sm" variant="outline">{t.addWhatsapp}</Button>
          </AlertAction>
        </Alert>
      )}

      {state !== 'none' && <Filters t={t} filtered={filtered} />}

      {state === 'none' ? (
        <Empty className="border">
          <EmptyHeader>
            <EmptyMedia variant="icon"><WineIcon /></EmptyMedia>
            <EmptyTitle>{t.noWinesTitle}</EmptyTitle>
            <EmptyDescription>{t.noWinesBody}</EmptyDescription>
          </EmptyHeader>
          <EmptyContent className="flex-row justify-center gap-2">
            <Button><Plus data-icon="inline-start" />{t.addWine}</Button>
            <Button variant="outline"><FileUp data-icon="inline-start" />{t.import}</Button>
          </EmptyContent>
        </Empty>
      ) : state === 'no-match' ? (
        <Empty className="border">
          <EmptyHeader>
            <EmptyMedia variant="icon"><Search /></EmptyMedia>
            <EmptyTitle>{t.noMatch}</EmptyTitle>
          </EmptyHeader>
          <EmptyContent><Button variant="outline">{t.clearFilters}</Button></EmptyContent>
        </Empty>
      ) : (
        <div className="flex flex-col gap-3">
          <p className="text-muted-foreground text-sm">{t.wineCount(state === 'more' || state === 'loading-more' || state === 'load-more-failed' ? 128 : shown.length)}</p>
          <WineTable lang={lang} t={t} wines={shown} />
          {state === 'load-more-failed' && (
            <Alert variant="destructive">
              <CircleAlert />
              <AlertDescription className="flex flex-col items-start gap-1">
                {t.loadMoreFailed}
                <Reference lang={lang} id="7c1e2a90b3d54f6a8c9e0b1d2f3a4c5e" />
              </AlertDescription>
            </Alert>
          )}
          {(state === 'more' || state === 'loading-more' || state === 'load-more-failed') && (
            <Button variant="outline" className="self-center" disabled={state === 'loading-more'}>
              {state === 'loading-more' && <Spinner data-icon="inline-start" />}
              {t.loadMore}
            </Button>
          )}
        </div>
      )}
    </div>
  )
}

export function SharedLinkLine({ t, state, readOnly }: { t: CellarText; state: 'set' | 'none'; readOnly?: boolean }) {
  if (state === 'none')
    return readOnly ? (
      <p className="text-muted-foreground text-sm">{t.sharedLinkNoneReadOnly}</p>
    ) : (
      <a href="#shared-link" className="text-sm underline underline-offset-4">{t.sharedLinkNone}</a>
    )
  return (
    <div className="flex items-center gap-1 text-sm">
      <span className="text-muted-foreground">cellar.lumeserve.com/{sharedAddress}</span>
      <Button size="icon-sm" variant="ghost" aria-label={t.copy}><Copy /></Button>
      <Button size="icon-sm" variant="ghost" aria-label={t.open}><ExternalLink /></Button>
    </div>
  )
}

function Filters({ t, filtered }: { t: CellarText; filtered: boolean }) {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <ToggleGroup type="single" variant="outline" value={filtered ? 'drafts' : 'all'}>
        <ToggleGroupItem value="all">{t.all}</ToggleGroupItem>
        <ToggleGroupItem value="drafts">{t.drafts}</ToggleGroupItem>
        <ToggleGroupItem value="published">{t.published}</ToggleGroupItem>
      </ToggleGroup>
      <Input className="w-44" placeholder={t.producer} />
      <Input className="w-44" placeholder={t.region} defaultValue={filtered ? 'Dão' : undefined} />
      <Input className="w-44" placeholder={t.grape} />
      {filtered && <Button variant="ghost"><X data-icon="inline-start" />{t.clearFilters}</Button>}
    </div>
  )
}

export function WineThumbnail({ wine, large }: { wine: Wine; large?: boolean }) {
  return (
    <div className={cn('bg-muted flex shrink-0 items-center justify-center overflow-hidden rounded-md border', large ? 'size-16' : 'size-10')}>
      {wine.photo ? <img src={wine.photo} alt="" className="size-full object-contain" /> : <WineIcon className="text-muted-foreground size-5" />}
    </div>
  )
}

export function WineTable({ lang, t, wines }: { lang: Lang; t: CellarText; wines: Wine[] }) {
  return (
    <div className="rounded-lg border">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="w-14" />
            <TableHead>{t.name}</TableHead>
            <TableHead>{t.producer}</TableHead>
            <TableHead>{t.region}</TableHead>
            <TableHead>{t.vintage}</TableHead>
            <TableHead>{t.status}</TableHead>
            <TableHead className="text-right">{t.price}</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {wines.map((w) => {
            const name = text(w.name, lang)
            const c = cheapest(w)
            return (
              <TableRow key={w.id} className="cursor-pointer">
                <TableCell><WineThumbnail wine={w} /></TableCell>
                <TableCell className="font-medium">{name ?? <span className="text-muted-foreground font-normal">{t.noName}</span>}</TableCell>
                <TableCell>{w.producer}</TableCell>
                <TableCell>{w.region}</TableCell>
                <TableCell className="tabular-nums">{w.vintage ?? t.noVintage}</TableCell>
                <TableCell>
                  {w.status === 'DRAFT' ? <Badge variant="outline">{t.draft}</Badge> : <Badge>{t.publishedOne}</Badge>}
                </TableCell>
                <TableCell className="text-right tabular-nums">
                  {c && `${money(c.cents, lang)} · ${c.units > 1 ? `${c.units} x ` : ''}${size(c.volumeMl, lang)}`}
                </TableCell>
              </TableRow>
            )
          })}
        </TableBody>
      </Table>
    </div>
  )
}
