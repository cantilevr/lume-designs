import type { ReactNode } from 'react'
import type { Lang, Text } from '@/console/text'

export type Ctx = { t: Text; lang: Lang; open: boolean; phone: boolean }

export type DesignState = {
  app: 'console' | 'cellar' | 'site'
  id: string
  group: string
  label: string
  route: string
  note: string
  render: (ctx: Ctx) => ReactNode
}

export const states: DesignState[] = []
