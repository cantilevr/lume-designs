// lume-cellar's pages: a seller's catalogue, a wine, the cart, and not found and the error page.
// `phone` picks the layout, since the frame is scaled and the window's width isn't the page's.
import { ArrowLeft, CircleAlert, FileText, MessageCircle, Minus, Plus, SearchX, ShoppingCart, Trash2, Wine as WineIcon } from 'lucide-react'
import type { ReactNode } from 'react'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Button } from '@/components/ui/button'
import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from '@/components/ui/empty'
import { Input } from '@/components/ui/input'
import { Select, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Separator } from '@/components/ui/separator'
import { Spinner } from '@/components/ui/spinner'
import { cn } from '@/lib/utils'
import { crasto, type Offer, type Wine, wines } from '@/console/cellar/data'
import { money, percent, size, text } from '@/console/cellar/format'
import { logoUrl } from '@/console/data'
import type { Lang } from '@/console/text'
import { type ShopText, shopText } from './text'

type P = { lang: Lang; phone: boolean }
const seller = { name: 'Casa Ferreira', initials: 'CF', address: 'casa-ferreira', whatsapp: true }
const published = wines.filter((w) => w.status === 'PUBLISHED')
const offerName = (o: Offer, lang: Lang, t: ShopText) =>
  [o.label?.[lang] ?? o.label?.pt, o.units > 1 ? t.caseOf(o.units, size(o.volumeMl, lang)) : size(o.volumeMl, lang)].filter(Boolean).join(', ')

function Frame({ lang, phone, cartCount = 0, children, withSeller = true, whatsapp = true, single = false, logo = true }: P & { cartCount?: number; children: ReactNode; withSeller?: boolean; whatsapp?: boolean; single?: boolean; logo?: boolean }) {
  const t = shopText[lang]
  return (
    <div className="flex min-h-[inherit] flex-col">
      <header className="border-b">
        <div className={cn('mx-auto flex w-full max-w-6xl items-center gap-3', phone ? 'px-4 py-3' : 'px-8 py-4')}>
          {withSeller && (
            <>
              <Avatar className={cn('rounded-md', phone ? 'size-9' : 'size-10')}>
                {logo && <AvatarImage src={logoUrl} alt="" />}
                <AvatarFallback className="rounded-md">{seller.initials}</AvatarFallback>
              </Avatar>
              <span className="flex-1 truncate font-semibold">{seller.name}</span>
            </>
          )}
          {!withSeller && <span className="flex-1" />}
          {withSeller && !single && <nav aria-label={t.language} className="flex items-center gap-1 text-sm">
            <a href="#" aria-current={lang === 'pt' ? 'true' : undefined} className={cn('rounded px-1.5 py-1', lang === 'pt' ? 'font-semibold' : 'text-muted-foreground')}>PT</a>
            <a href="#" aria-current={lang === 'en' ? 'true' : undefined} className={cn('rounded px-1.5 py-1', lang === 'en' ? 'font-semibold' : 'text-muted-foreground')}>EN</a>
          </nav>}
          {withSeller && whatsapp && (
            <Button asChild variant="outline" size={phone ? 'icon' : 'default'} className="relative">
              <a href="#" aria-label={t.cartLink(cartCount)}>
                <ShoppingCart data-icon={phone ? undefined : 'inline-start'} />
                {!phone && t.cart}
                {cartCount > 0 && (
                  <span aria-hidden className="bg-primary text-primary-foreground absolute -top-1.5 -right-1.5 flex min-w-5 items-center justify-center rounded-full px-1 text-xs tabular-nums">{cartCount > 99 ? '99+' : cartCount}</span>
                )}
              </a>
            </Button>
          )}
        </div>
      </header>
      <main className={cn('mx-auto flex w-full max-w-6xl flex-1 flex-col', phone ? 'gap-5 px-4 py-5' : 'gap-8 px-8 py-8')}>{children}</main>
      <footer className="border-t">
        <div className={cn('text-muted-foreground mx-auto flex w-full max-w-6xl flex-col gap-2 text-xs', phone ? 'px-4 py-4' : 'px-8 py-5')}>
          <div className="flex gap-4">
            <a href="#" className="hover:text-foreground">{t.madeWith}</a>
            <a href="#" className="hover:text-foreground underline underline-offset-4">{t.privacy}</a>
          </div>
          <p>{t.minors}</p>
        </div>
      </footer>
    </div>
  )
}

function QuantityStepper({ value, t, cart = false }: { value: number; t: ShopText; cart?: boolean }) {
  return (
    <div className="flex items-center rounded-md border">
      <Button type={cart ? 'submit' : 'button'} variant="ghost" size="icon-sm" aria-label={t.decrease} disabled={cart && value <= 1}><Minus /></Button>
      <Input type="number" name="quantity" min={1} max={99} defaultValue={value} aria-label={t.quantity} className="h-8 w-12 [appearance:textfield] border-0 px-0 text-center tabular-nums shadow-none [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none" />
      <Button type={cart ? 'submit' : 'button'} variant="ghost" size="icon-sm" aria-label={t.increase} disabled={value >= 99}><Plus /></Button>
    </div>
  )
}

function Bottle({ wine, className }: { wine: Wine; className?: string }) {
  return (
    <div className={cn('bg-muted flex items-center justify-center overflow-hidden', className)}>
      {wine.photo ? <img src={wine.photo} alt="" className="size-full object-contain" /> : <WineIcon className="text-muted-foreground size-10" />}
    </div>
  )
}

export type CatalogueState = 'wines' | 'loading-more' | 'load-more-failed' | 'none' | 'no-match' | 'no-whatsapp' | 'no-photo' | 'no-logo'

export function Catalogue({ lang, phone, state, single }: P & { state: CatalogueState; single?: boolean }) {
  const t = shopText[lang]
  const base = state === 'no-photo' ? published.map((w, i) => (i % 2 === 0 ? { ...w, photo: null } : w)) : published
  const list = state === 'none' || state === 'no-match' ? [] : state === 'loading-more' || state === 'load-more-failed' ? [...base, ...base, ...base].map((w, i) => ({ ...w, id: `${w.id}-${i}` })) : base
  const whatsapp = state !== 'no-whatsapp'
  return (
    <Frame lang={lang} phone={phone} whatsapp={whatsapp} single={single} logo={state !== 'no-logo'} cartCount={state === 'wines' ? 7 : 0}>
      <div className={cn('flex gap-3', phone ? 'flex-col' : 'items-end justify-between')}>
        <div className="flex flex-col gap-1">
          <h1 className={cn('font-semibold tracking-tight', phone ? 'text-2xl' : 'text-3xl')}>{seller.name}</h1>
        </div>
        {whatsapp && <Button variant="outline" className={cn(phone && 'w-full')}><MessageCircle data-icon="inline-start" />{t.contact}</Button>}
      </div>

      {state !== 'none' && (
        <form className={cn('grid gap-2', phone ? 'grid-cols-2' : 'grid-cols-[repeat(3,14rem)_auto] items-end')} onSubmit={(e) => e.preventDefault()}>
          {[t.producer, t.region, t.grape].map((label, i) => (
            <label key={label} className={cn('flex flex-col gap-1 text-sm', phone && i === 2 && 'col-span-2')}>
              <span className="text-muted-foreground text-xs">{label}</span>
              <Select value={state === 'no-match' && i === 1 ? 'x' : 'all'}>
                <SelectTrigger className="w-full"><SelectValue placeholder={state === 'no-match' && i === 1 ? 'Dão' : t.all}>{state === 'no-match' && i === 1 ? 'Dão' : t.all}</SelectValue></SelectTrigger>
              </Select>
            </label>
          ))}
          {state === 'no-match' && <Button variant="ghost" className={cn(phone && 'col-span-2')}>{t.clearFilters}</Button>}
        </form>
      )}

      {state === 'none' ? (
        <Empty className="border">
          <EmptyHeader>
            <EmptyMedia variant="icon"><WineIcon /></EmptyMedia>
            <EmptyTitle>{t.emptyTitle}</EmptyTitle>
            <EmptyDescription>{t.emptyBody(seller.name)}</EmptyDescription>
          </EmptyHeader>
        </Empty>
      ) : state === 'no-match' ? (
        <Empty className="border">
          <EmptyHeader>
            <EmptyMedia variant="icon"><SearchX /></EmptyMedia>
            <EmptyTitle>{t.noMatch}</EmptyTitle>
          </EmptyHeader>
          <EmptyContent><Button variant="outline">{t.clearFilters}</Button></EmptyContent>
        </Empty>
      ) : (
        <ul className={cn('grid', phone ? 'grid-cols-2 gap-3' : 'grid-cols-4 gap-6')}>
          {list.map((w) => {
            return (
              <li key={w.id} className="flex flex-col overflow-hidden rounded-lg border">
                <Bottle wine={w} className="aspect-[3/4]" />
                <div className="flex flex-1 flex-col gap-0.5 p-3">
                  <span className="text-muted-foreground text-xs">{w.producer}</span>
                  <span className="text-sm leading-snug font-medium">{[text(w.name, lang), w.vintage].filter(Boolean).join(' ')}</span>
                  {w.region && <span className="text-muted-foreground text-xs">{w.region}</span>}
                </div>
              </li>
            )
          })}
        </ul>
      )}
      {state === 'loading-more' && <Spinner className="size-6 self-center" aria-label={t.loadingMore} />}
      {state === 'load-more-failed' && (
        <div className="flex flex-col items-center gap-2 text-sm">
          <span className="text-muted-foreground">{t.loadMoreFailed}</span>
          <Button variant="outline" size="sm">{t.tryAgain}</Button>
        </div>
      )}
    </Frame>
  )
}

export type WineState = 'wine' | 'no-photo' | 'no-notes' | 'added' | 'full' | 'gone' | 'no-whatsapp'

export function WinePage({ lang, phone, state, single }: P & { state: WineState; single?: boolean }) {
  const t = shopText[lang]
  const whatsapp = state !== 'no-whatsapp'
  if (state === 'gone')
    return (
      <Frame lang={lang} phone={phone} single>
        <Empty className="my-auto">
          <EmptyHeader>
            <EmptyMedia variant="icon"><WineIcon /></EmptyMedia>
            <EmptyTitle>{t.wineGone}</EmptyTitle>
          </EmptyHeader>
          <EmptyContent><Button variant="outline">{t.seeCatalogue}</Button></EmptyContent>
        </Empty>
      </Frame>
    )
  const w: Wine = state === 'no-photo' ? { ...crasto, photo: null } : state === 'no-notes' ? { ...wines[6], notes: null, sheet: null } : crasto
  const facts: [string, string | null][] = [
    [t.region, w.region],
    [t.grapes, w.grapes.join(', ') || null],
    [t.vintage, w.vintage ? String(w.vintage) : null],
    [t.alcohol, percent(w.alcohol ?? 0, lang)],
  ]
  return (
    <Frame lang={lang} phone={phone} whatsapp={whatsapp} single={single} cartCount={state === 'added' ? 6 : state === 'full' ? 124 : 0}>
      <a href="#" className="text-muted-foreground flex items-center gap-1 text-sm"><ArrowLeft className="size-4" />{t.backToCatalogue}</a>
      <div className={cn('grid', phone ? 'grid-cols-[minmax(0,1fr)] gap-5' : 'grid-cols-[minmax(0,5fr)_minmax(0,7fr)] gap-10')}>
        <Bottle wine={w} className={cn('rounded-lg', phone ? 'aspect-square' : 'aspect-[3/4]')} />
        <div className="flex flex-col gap-6">
          <div className="flex flex-col gap-1">
            <span className="text-muted-foreground text-sm">{w.producer}</span>
            <h1 className={cn('font-semibold tracking-tight', phone ? 'text-2xl' : 'text-3xl')}>{[text(w.name, lang), w.vintage].filter(Boolean).join(' ')}</h1>
          </div>
          <dl className="grid grid-cols-[7rem_1fr] gap-x-4 gap-y-2 text-sm">
            {facts.filter(([, v]) => v).map(([k, v]) => (
              <div key={k} className="contents">
                <dt className="text-muted-foreground">{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
          {text(w.notes, lang) && (
            <div className="flex flex-col gap-1">
              <h2 className="text-sm font-medium">{t.notes}</h2>
              <p className="text-sm leading-relaxed">{text(w.notes, lang)}</p>
            </div>
          )}
          <div className="flex flex-col gap-2">
            <h2 className="text-sm font-medium">{t.formats}</h2>
            <ul className="flex flex-col divide-y rounded-lg border">
              {w.offers.map((o, i) => (
                <li key={o.id} className={cn('flex gap-3 p-3', phone ? 'flex-col' : 'items-center')}>
                  <div className="flex flex-1 items-baseline justify-between gap-3">
                    <span className="text-sm">{offerName(o, lang, t)}</span>
                    <span className="text-sm font-medium tabular-nums">{money(o.cents, lang)}</span>
                  </div>
                  {whatsapp && (
                    <form className="flex flex-wrap items-center gap-2" onSubmit={(e) => e.preventDefault()}>
                      <QuantityStepper value={state === 'added' && i === 0 ? 6 : 1} t={t} />
                      <Button size="sm" className={cn(phone && 'flex-1')} disabled={state === 'full' && i !== 0}>{t.add}</Button>
                      {state === 'added' && i === 0 && <span role="status" className={cn('text-muted-foreground text-sm', phone && 'basis-full')}>{t.added}</span>}
                    </form>
                  )}
                </li>
              ))}
            </ul>
            <p className="text-muted-foreground text-xs">{t.vatIncluded}</p>
            {state === 'full' && <p className="text-muted-foreground text-sm">{t.cartFull}</p>}
          </div>
          {w.sheet && <a href="#" className="flex items-center gap-2 text-sm underline underline-offset-4"><FileText className="size-4" />{t.sheet}</a>}
          {whatsapp && <Button variant="outline" className={cn(phone ? 'w-full' : 'self-start')}><MessageCircle data-icon="inline-start" />{t.ask}</Button>}
        </div>
      </div>
    </Frame>
  )
}

export type CartState = 'lines' | 'empty' | 'dropped' | 'all-gone'

export function Cart({ lang, phone, state, single }: P & { state: CartState; single?: boolean }) {
  const t = shopText[lang]
  const lines = state === 'empty' || state === 'all-gone' ? [] : [
    { wine: crasto, offer: crasto.offers[0], qty: 6 },
    { wine: wines[1], offer: wines[1].offers[0], qty: 2 },
    { wine: wines[3], offer: wines[3].offers[0], qty: 1 },
  ]
  const total = lines.reduce((s, l) => s + l.qty * l.offer.cents, 0)
  return (
    <Frame lang={lang} phone={phone} single={single} cartCount={lines.reduce((s, l) => s + l.qty, 0)}>
      <h1 className={cn('font-semibold tracking-tight', phone ? 'text-2xl' : 'text-3xl')}>{t.cartTitle}</h1>
      {lines.length === 0 ? (
        <div className="flex flex-col gap-3">
          {state === 'all-gone' && (
            <Alert>
              <CircleAlert />
              <AlertDescription>{t.dropped}</AlertDescription>
            </Alert>
          )}
          <Empty className="border">
            <EmptyHeader>
              <EmptyMedia variant="icon"><ShoppingCart /></EmptyMedia>
              <EmptyTitle>{t.cartEmptyTitle}</EmptyTitle>
              <EmptyDescription>{t.cartEmptyBody}</EmptyDescription>
            </EmptyHeader>
            <EmptyContent><Button asChild><a href="#">{t.seeWines}</a></Button></EmptyContent>
          </Empty>
        </div>
      ) : (
        <div className={cn('grid', phone ? 'grid-cols-[minmax(0,1fr)] gap-5' : 'grid-cols-[minmax(0,1fr)_20rem] items-start gap-10')}>
          <div className="flex flex-col gap-3">
            {state === 'dropped' && (
              <Alert>
                <CircleAlert />
                <AlertDescription>{t.dropped}</AlertDescription>
              </Alert>
            )}
            <ul className="flex flex-col divide-y rounded-lg border">
              {lines.map((l) => (
                <li key={`${l.wine.id}:${l.offer.id}`} className="flex gap-3 p-3">
                  <a href="#" tabIndex={-1} aria-hidden className="shrink-0"><Bottle wine={l.wine} className="size-16 rounded-md" /></a>
                  <div className="flex min-w-0 flex-1 flex-col gap-2">
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex min-w-0 flex-col">
                        <a href="#" className="truncate text-sm font-medium hover:underline">{[l.wine.producer, text(l.wine.name, lang), l.wine.vintage].filter(Boolean).join(' ')}</a>
                        <span className="text-muted-foreground text-xs">{offerName(l.offer, lang, t)} · {t.unitPrice(l.qty, money(l.offer.cents, lang))}</span>
                      </div>
                      <span className="text-sm font-medium tabular-nums">{money(l.qty * l.offer.cents, lang)}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <form className="flex items-center gap-2" onSubmit={(e) => e.preventDefault()}>
                        <QuantityStepper value={l.qty} t={t} cart />
                        <noscript><Button type="submit" variant="outline" size="sm">{t.update}</Button></noscript>
                      </form>
                      <Button variant="ghost" size="sm"><Trash2 data-icon="inline-start" />{t.remove}</Button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
          <div className="flex flex-col gap-3 rounded-lg border p-4">
            <span className="text-lg font-semibold tabular-nums">{t.total(money(total, lang))}</span>
            <span className="text-muted-foreground text-xs">{t.totalNote}</span>
            <Separator />
            <Button className="w-full"><MessageCircle data-icon="inline-start" />{t.send}</Button>
            <Button variant="ghost" className="w-full">{t.empty}</Button>
          </div>
        </div>
      )}
    </Frame>
  )
}

export type MissingState = 'catalogue' | 'page' | 'error'

export function Missing({ lang, phone, state }: P & { state: MissingState }) {
  const t = shopText[lang]
  return (
    <Frame lang={lang} phone={phone} withSeller={false}>
      <Empty className="my-auto">
        <EmptyHeader>
          <EmptyMedia variant="icon">{state === 'error' ? <CircleAlert /> : <SearchX />}</EmptyMedia>
          <EmptyTitle>{state === 'catalogue' ? t.catalogueNotFound : state === 'page' ? t.pageNotFound : t.errorTitle}</EmptyTitle>
          {state !== 'page' && <EmptyDescription>{state === 'catalogue' ? t.checkLink : t.errorBody}</EmptyDescription>}
        </EmptyHeader>
        {state === 'error' && <EmptyContent><Button>{t.tryAgain}</Button></EmptyContent>}
      </Empty>
    </Frame>
  )
}
