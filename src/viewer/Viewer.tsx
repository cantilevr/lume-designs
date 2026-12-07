import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'
import { TooltipProvider } from '@/components/ui/tooltip'
import { type Lang, text } from '@/console/text'
import { cn } from '@/lib/utils'
import { states } from './states'

type Device = 'laptop' | 'tablet'
const frames: Record<Device, { w: number; h: number; label: string }> = {
  laptop: { w: 1280, h: 800, label: 'Laptop, 1280 × 800, mouse' },
  tablet: { w: 1180, h: 820, label: 'Tablet landscape, 1180 × 820, touch' },
}

function read<T extends string>(key: string, fallback: T, allowed: T[]): T {
  try {
    const v = localStorage.getItem(key) as T | null
    return v && allowed.includes(v) ? v : fallback
  } catch {
    return fallback
  }
}
function write(key: string, value: string) {
  try {
    localStorage.setItem(key, value)
  } catch {
    /* a convenience only */
  }
}
const idFromHash = () => {
  const id = location.hash.slice(1)
  return states.some((s) => s.id === id) ? id : (states[0]?.id ?? '')
}

export function Viewer() {
  const [id, setId] = useState(idFromHash)
  const [lang, setLang] = useState<Lang>(() => read('lang', 'pt', ['pt', 'en']))
  const [device, setDevice] = useState<Device>(() => read('device', 'laptop', ['laptop', 'tablet']))
  const holder = useRef<HTMLDivElement>(null)
  const [scale, setScale] = useState(1)

  useEffect(() => {
    const onHash = () => setId(idFromHash())
    addEventListener('hashchange', onHash)
    return () => removeEventListener('hashchange', onHash)
  }, [])
  useEffect(() => {
    document.documentElement.dataset.pointer = device === 'tablet' ? 'touch' : 'mouse'
    document.documentElement.lang = lang
  }, [device, lang])
  useLayoutEffect(() => {
    const el = holder.current
    if (!el) return
    const fit = () => setScale(Math.min(1, el.clientWidth / frames[device].w))
    fit()
    const ro = new ResizeObserver(fit)
    ro.observe(el)
    return () => ro.disconnect()
  }, [device])

  const state = states.find((s) => s.id === id) ?? states[0]
  if (!state) return <p className="text-muted-foreground p-6 text-sm">No designs: each milestone's are deleted once it lands.</p>
  const frame = frames[device]
  const groups = [...new Set(states.map((s) => s.group))]

  return (
    <TooltipProvider>
      <div className="flex min-h-full flex-col gap-5 px-[max(16px,env(safe-area-inset-left,0px))] py-6">
        <header className="flex flex-wrap items-end justify-between gap-4">
          <div className="flex flex-col gap-1">
            <p className="text-muted-foreground text-xs font-medium tracking-wide uppercase">lume-designs · Console · throwaway</p>
            <h1 className="text-xl font-semibold tracking-tight">Console</h1>
          </div>
          <div className="flex flex-wrap gap-3">
            <ToggleGroup type="single" variant="outline" value={lang} onValueChange={(v) => v && (setLang(v as Lang), write('lang', v))}>
              <ToggleGroupItem value="pt">Português</ToggleGroupItem>
              <ToggleGroupItem value="en">English</ToggleGroupItem>
            </ToggleGroup>
            <ToggleGroup type="single" variant="outline" value={device} onValueChange={(v) => v && (setDevice(v as Device), write('device', v))}>
              <ToggleGroupItem value="laptop">Laptop</ToggleGroupItem>
              <ToggleGroupItem value="tablet">Tablet</ToggleGroupItem>
            </ToggleGroup>
          </div>
        </header>

        <nav className="flex flex-wrap gap-x-8 gap-y-3" aria-label="States">
          {groups.map((g) => (
            <div key={g} className="flex flex-col gap-1.5">
              <span className="text-muted-foreground text-xs font-medium tracking-wide uppercase">{g}</span>
              <div className="flex flex-wrap gap-1.5">
                {states.filter((s) => s.group === g).map((s) => (
                  <a
                    key={s.id}
                    href={`#${s.id}`}
                    aria-current={s.id === state.id ? 'page' : undefined}
                    className={cn(
                      'rounded-md border px-2.5 py-1 text-sm transition-colors focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none',
                      s.id === state.id ? 'bg-primary text-primary-foreground border-primary' : 'hover:bg-muted',
                    )}
                  >
                    {s.label}
                  </a>
                ))}
              </div>
            </div>
          ))}
        </nav>

        <div className="flex flex-col gap-1 text-sm">
          <p>
            <code className="bg-muted rounded px-1.5 py-0.5 text-xs">{state.route}</code>
            <span className="text-muted-foreground"> · {frame.label}</span>
          </p>
          <p className="text-muted-foreground max-w-[70ch]">{state.note}</p>
        </div>

        <div ref={holder} className="w-full min-w-0">
          <div style={{ width: frame.w * scale, height: frame.h * scale }}>
            <div
              className="design-frame bg-background rounded-lg border shadow-sm"
              style={{ width: frame.w, height: frame.h, transform: `scale(${scale})`, transformOrigin: 'top left' }}
            >
              {state.render({ t: text[lang], lang, open: device === 'laptop' })}
            </div>
          </div>
        </div>
      </div>
    </TooltipProvider>
  )
}
