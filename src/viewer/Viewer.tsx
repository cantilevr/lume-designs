import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'
import { TooltipProvider } from '@/components/ui/tooltip'
import { type Lang, text } from '@/console/text'
import { cn } from '@/lib/utils'
import { states } from './states'

type App = 'console' | 'cellar' | 'site'
type Device = 'laptop' | 'tablet' | 'phone' | 'desktop'
const frames: Record<Device, { w: number; h: number; label: string; touch: boolean; page?: boolean }> = {
  laptop: { w: 1280, h: 800, label: 'Laptop, 1280 × 800, mouse', touch: false },
  tablet: { w: 1180, h: 820, label: 'Tablet landscape, 1180 × 820, touch', touch: true },
  phone: { w: 390, h: 844, label: 'Phone, 390 wide, the whole page, touch', touch: true, page: true },
  desktop: { w: 1280, h: 800, label: 'Desktop, 1280 wide, the whole page, mouse', touch: false, page: true },
}
const apps: Record<App, { name: string; devices: Device[] }> = {
  console: { name: 'Console', devices: ['laptop', 'tablet'] },
  cellar: { name: 'lume-cellar', devices: ['phone', 'desktop'] },
  site: { name: 'lume-site', devices: ['phone', 'desktop'] },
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
const appOf = (id: string): App => states.find((s) => s.id === id)?.app ?? 'console'

export function Viewer() {
  const [id, setId] = useState(idFromHash)
  const [lang, setLang] = useState<Lang>(() => read('lang', 'pt', ['pt', 'en']))
  const app = appOf(id)
  const [devices, setDevices] = useState<Record<App, Device>>(() => ({
    console: read('device.console', 'laptop', ['laptop', 'tablet']),
    cellar: read('device.cellar', 'phone', ['phone', 'desktop']),
    site: read('device.site', 'phone', ['phone', 'desktop']),
  }))
  const device = devices[app]
  const holder = useRef<HTMLDivElement>(null)
  const [scale, setScale] = useState(1)
  const inner = useRef<HTMLDivElement>(null)
  const [height, setHeight] = useState(0)

  useEffect(() => {
    const onHash = () => setId(idFromHash())
    addEventListener('hashchange', onHash)
    return () => removeEventListener('hashchange', onHash)
  }, [])
  useEffect(() => {
    document.documentElement.dataset.pointer = frames[device].touch ? 'touch' : 'mouse'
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

  useLayoutEffect(() => {
    const el = inner.current
    if (!el) return
    const measure = () => setHeight(el.offsetHeight)
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(el)
    return () => ro.disconnect()
  }, [device, id, lang])

  const state = states.find((s) => s.id === id) ?? states[0]
  if (!state) return <p className="text-muted-foreground p-6 text-sm">No designs: each milestone's are deleted once it lands.</p>
  const frame = frames[device]
  const shown = states.filter((s) => s.app === app)
  const groups = [...new Set(shown.map((s) => s.group))]
  const firstOf = (a: App) => states.find((s) => s.app === a)?.id ?? ''

  return (
    <TooltipProvider>
      <div className="flex min-h-full flex-col gap-5 px-[max(16px,env(safe-area-inset-left,0px))] py-6">
        <header className="flex flex-wrap items-end justify-between gap-4">
          <div className="flex flex-col gap-1">
            <p className="text-muted-foreground text-xs font-medium tracking-wide uppercase">lume-designs · {apps[app].name} · throwaway</p>
            <h1 className="text-xl font-semibold tracking-tight">{apps[app].name}</h1>
          </div>
          <div className="flex flex-wrap gap-3">
            <ToggleGroup type="single" variant="outline" value={app} onValueChange={(v) => v && (location.hash = firstOf(v as App))}>
              <ToggleGroupItem value="console">Console</ToggleGroupItem>
              <ToggleGroupItem value="cellar">lume-cellar</ToggleGroupItem>
              <ToggleGroupItem value="site">lume-site</ToggleGroupItem>
            </ToggleGroup>
            <ToggleGroup type="single" variant="outline" value={lang} onValueChange={(v) => v && (setLang(v as Lang), write('lang', v))}>
              <ToggleGroupItem value="pt">Português</ToggleGroupItem>
              <ToggleGroupItem value="en">English</ToggleGroupItem>
            </ToggleGroup>
            <ToggleGroup type="single" variant="outline" value={device} onValueChange={(v) => v && (setDevices((d) => ({ ...d, [app]: v })), write(`device.${app}`, v))}>
              {apps[app].devices.map((d) => (
                <ToggleGroupItem key={d} value={d}>{d[0].toUpperCase() + d.slice(1)}</ToggleGroupItem>
              ))}
            </ToggleGroup>
          </div>
        </header>

        <nav className="flex flex-wrap gap-x-8 gap-y-3" aria-label="States">
          {groups.map((g) => (
            <div key={g} className="flex flex-col gap-1.5">
              <span className="text-muted-foreground text-xs font-medium tracking-wide uppercase">{g}</span>
              <div className="flex flex-wrap gap-1.5">
                {shown.filter((s) => s.group === g).map((s) => (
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
          <div style={{ width: frame.w * scale, height: (frame.page ? Math.max(height, frame.h) : frame.h) * scale }}>
            <div
              ref={inner}
              className="design-frame bg-background rounded-lg border shadow-sm"
              style={{ width: frame.w, height: frame.page ? undefined : frame.h, minHeight: frame.page ? frame.h : undefined, transform: `scale(${scale})`, transformOrigin: 'top left' }}
            >
              {state.render({ t: text[lang], lang, open: device === 'laptop', phone: device === 'phone' })}
            </div>
          </div>
        </div>
      </div>
    </TooltipProvider>
  )
}
