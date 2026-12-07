import { PackageX } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from '@/components/ui/empty'
import type { Account } from '../data'
import type { Text } from '../text'

export function ProductOff({ t, account, product, owner }: { t: Text; account: Account; product: string; owner: boolean }) {
  return (
    <Empty className="h-full">
      <EmptyHeader>
        <EmptyMedia variant="icon"><PackageX /></EmptyMedia>
        <EmptyTitle>{t.productOffTitle(product)}</EmptyTitle>
        <EmptyDescription>
          {t.productOffBody(product, account.name)}
          {owner && <> {t.productOffOwner}</>}
        </EmptyDescription>
      </EmptyHeader>
      <EmptyContent>
        <Button variant="outline">{t.goHome}</Button>
      </EmptyContent>
    </Empty>
  )
}
