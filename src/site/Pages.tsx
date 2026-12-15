// lume-site's pages: the home, a legal text, the list of services, and not found. No JavaScript ships
// on the real site: every control here is a plain link.
import type { ReactNode } from 'react'
import { Separator } from '@/components/ui/separator'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { cn } from '@/lib/utils'
import type { Lang } from '@/console/text'
import { contactEmail, type SiteText, siteText } from './text'

type P = { lang: Lang; phone: boolean }

function Link({ children, muted }: { children: ReactNode; muted?: boolean }) {
  return <a href="#" className={cn('underline underline-offset-4', muted && 'text-muted-foreground hover:text-foreground')}>{children}</a>
}

function Frame({ lang, phone, children }: P & { children: ReactNode }) {
  const t = siteText[lang]
  return (
    <div className="flex min-h-[inherit] flex-col">
      <header className="border-b">
        <div className={cn('mx-auto flex w-full max-w-3xl items-center justify-between', phone ? 'px-4 py-3' : 'px-8 py-4')}>
          <a href="#" aria-label={t.home} className="text-lg font-semibold tracking-tight">lume</a>
          <nav aria-label={t.language} className="flex items-center gap-1 text-sm">
            <a href="#" aria-current={lang === 'pt' ? 'true' : undefined} className={cn('rounded px-1.5 py-1', lang === 'pt' ? 'font-semibold' : 'text-muted-foreground')}>PT</a>
            <span className="text-muted-foreground">·</span>
            <a href="#" aria-current={lang === 'en' ? 'true' : undefined} className={cn('rounded px-1.5 py-1', lang === 'en' ? 'font-semibold' : 'text-muted-foreground')}>EN</a>
          </nav>
        </div>
      </header>
      <main className={cn('mx-auto flex w-full max-w-3xl flex-1 flex-col', phone ? 'gap-5 px-4 py-6' : 'gap-6 px-8 py-10')}>{children}</main>
      <Footer t={t} phone={phone} />
    </div>
  )
}

function Footer({ t, phone }: { t: SiteText; phone: boolean }) {
  return (
    <footer className="border-t">
      <div className={cn('text-muted-foreground mx-auto flex w-full max-w-3xl flex-col gap-3 text-xs', phone ? 'px-4 py-4' : 'px-8 py-5')}>
        <nav className={cn('flex gap-x-4 gap-y-2', phone ? 'flex-col' : 'flex-wrap')}>
          {[t.terms, t.privacy, t.dataProcessingAgreement, t.services].map((name) => <Link key={name} muted>{name}</Link>)}
        </nav>
        <p>{t.contact(contactEmail)}</p>
      </div>
    </footer>
  )
}

function DataTable({ head, rows }: { head: string[]; rows: string[][] }) {
  return (
    <div className="overflow-x-auto rounded-md border">
      <Table>
        <TableHeader><TableRow>{head.map((h) => <TableHead key={h}>{h}</TableHead>)}</TableRow></TableHeader>
        <TableBody>{rows.map((r) => <TableRow key={r[0]}>{r.map((c) => <TableCell key={c} className="whitespace-normal">{c}</TableCell>)}</TableRow>)}</TableBody>
      </Table>
    </div>
  )
}

export function Home({ lang, phone }: P) {
  const t = siteText[lang]
  return (
    <Frame lang={lang} phone={phone}>
      <h1 className="text-3xl font-semibold tracking-tight">lume</h1>
      <p className="text-lg">{t.homeLead}</p>
      <p className="text-muted-foreground">{t.homeCellar}</p>
      <p>{t.homeContact} <Link>{contactEmail}</Link></p>
      <Separator />
      <h2 className="font-semibold">{t.legal}</h2>
      <ul className="flex flex-col gap-2">
        {[t.terms, t.privacy, t.dataProcessingAgreement, t.services].map((name) => <li key={name}><Link>{name}</Link></li>)}
      </ul>
    </Frame>
  )
}

function Heading({ t, title }: { t: SiteText; title: string }) {
  return (
    <div className="flex flex-col gap-2">
      <h1 className="text-2xl font-semibold tracking-tight">{title}</h1>
      <p className="text-muted-foreground text-sm">{t.lastUpdated(t.date)}</p>
      {t.translation && <p className="bg-muted rounded-md px-3 py-2 text-sm">{t.translation}</p>}
    </div>
  )
}

export function LegalText({ lang, phone }: P) {
  const t = siteText[lang]
  return (
    <Frame lang={lang} phone={phone}>
      <Heading t={t} title={t.privacy} />
      <h2 className="text-lg font-semibold">{t.sampleSection}</h2>
      <p className="leading-relaxed">{t.sampleBody}</p>
      <DataTable head={t.sampleHead} rows={t.sampleRows} />
    </Frame>
  )
}

export function Services({ lang, phone }: P) {
  const t = siteText[lang]
  return (
    <Frame lang={lang} phone={phone}>
      <Heading t={t} title={t.services} />
      <p className="leading-relaxed">{t.servicesIntro}</p>
      <DataTable head={t.servicesHead} rows={t.servicesRows} />
    </Frame>
  )
}

export function NotFound({ phone }: Omit<P, 'lang'>) {
  const pt = siteText.pt
  const en = siteText.en
  return (
    <div className="flex min-h-[inherit] flex-col">
      <header className="border-b">
        <div className={cn('mx-auto w-full max-w-3xl', phone ? 'px-4 py-3' : 'px-8 py-4')}>
          <a href="#" className="text-lg font-semibold tracking-tight">lume</a>
        </div>
      </header>
      <main className={cn('mx-auto flex w-full max-w-3xl flex-1 flex-col justify-center gap-6', phone ? 'px-4 py-6' : 'px-8 py-10')}>
        <div lang="pt-PT" className="flex flex-col gap-1"><h1 className="text-xl font-semibold">{pt.notFound}</h1><Link>{pt.goHome}</Link></div>
        <div lang="en-GB" className="flex flex-col gap-1"><h1 className="text-xl font-semibold">{en.notFound}</h1><Link>{en.goHome}</Link></div>
      </main>
    </div>
  )
}
