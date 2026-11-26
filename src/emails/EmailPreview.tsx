// Shows an email as an inbox would: subject and preview line, then the email at a desktop width and a
// phone's, and its plain-text version.
import { render, toPlainText } from '@react-email/render'
import { useEffect, useState } from 'react'
import type { Lang } from '@/console/text'
import { Email } from './Email'
import { type EmailKind, emailText } from './text'

export function EmailPreview({ kind, lang }: { kind: EmailKind; lang: Lang }) {
  const [html, setHtml] = useState('')
  const t = emailText[kind][lang]({ name: 'Ana', accountName: 'Casa Ferreira' })
  useEffect(() => {
    let live = true
    render(<Email kind={kind} lang={lang} />).then((h) => live && setHtml(h))
    return () => {
      live = false
    }
  }, [kind, lang])
  return (
    <div className="flex h-full flex-col gap-4 overflow-auto bg-muted/40 p-6">
      <div className="bg-background flex flex-col gap-0.5 rounded-lg border p-4 text-sm">
        <span className="text-muted-foreground text-xs">lume &lt;no-reply@lume.example&gt;</span>
        <span className="font-semibold">{t.subject}</span>
        <span className="text-muted-foreground">{t.preview}</span>
      </div>
      <div className="flex flex-wrap items-start gap-6">
        <figure className="flex flex-col gap-2">
          <figcaption className="text-muted-foreground text-xs">Desktop, 640px</figcaption>
          <iframe title="desktop" srcDoc={html} className="bg-background h-[560px] w-[640px] rounded-lg border" />
        </figure>
        <figure className="flex flex-col gap-2">
          <figcaption className="text-muted-foreground text-xs">Phone, 375px</figcaption>
          <iframe title="phone" srcDoc={html} className="bg-background h-[560px] w-[375px] rounded-lg border" />
        </figure>
      </div>
      <figure className="flex flex-col gap-2">
        <figcaption className="text-muted-foreground text-xs">Plain text</figcaption>
        <pre className="bg-background max-w-[640px] rounded-lg border p-4 text-xs whitespace-pre-wrap">{html ? toPlainText(html) : ''}</pre>
      </figure>
    </div>
  )
}
