// A failure's reference: its first 8 characters, small, with a button that copies all of it.
import { Copy } from 'lucide-react'
import { Button } from '@/components/ui/button'
import type { Lang } from '../text'

const words = { pt: { reference: 'Referência', copy: 'Copiar referência' }, en: { reference: 'Reference', copy: 'Copy reference' } }

export function Reference({ lang, id }: { lang: Lang; id: string }) {
  return (
    <span className="text-muted-foreground flex items-center gap-1 text-xs">
      {words[lang].reference}: <span className="font-mono">{id.slice(0, 8)}</span>
      <Button type="button" variant="ghost" size="icon-xs" aria-label={words[lang].copy}><Copy /></Button>
    </span>
  )
}
