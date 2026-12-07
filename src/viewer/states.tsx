import type { ReactNode } from 'react'
import type { Lang, Text } from '@/console/text'

export type Ctx = { t: Text; lang: Lang; open: boolean }

export type DesignState = {
  id: string
  group: string
  label: string
  route: string
  note: string
  render: (ctx: Ctx) => ReactNode
}

export const states: DesignState[] = []
