import { Pencil } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { AccountLogo } from '../AccountLogo'
import { type Account, productName } from '../data'
import type { Text } from '../text'

// Foundation's home: the account at a glance, until Cellar brings the home of modules and apps.
export function Home({ t, account, canEdit }: { t: Text; account: Account; canEdit: boolean }) {
  return (
    <div className="mx-auto flex max-w-3xl flex-col gap-8">
      <div className="flex items-center gap-4">
        <AccountLogo account={account} className="size-16 text-lg" />
        <h1 className="flex-1 text-2xl font-semibold tracking-tight">{account.name}</h1>
        {canEdit && (
          <Button variant="outline">
            <Pencil data-icon="inline-start" />
            {t.editDetails}
          </Button>
        )}
      </div>
      <dl className="grid grid-cols-[10rem_1fr] gap-x-6 gap-y-4 border-t pt-6 text-sm">
        <dt className="text-muted-foreground">{t.whatsapp}</dt>
        <dd className={account.whatsapp ? 'tabular-nums' : 'text-muted-foreground'}>{account.whatsapp ?? t.notSet}</dd>
        <dt className="text-muted-foreground">{t.products}</dt>
        <dd className="flex flex-wrap gap-2">
          {account.products.length === 0 ? (
            <span className="text-muted-foreground">{t.noProducts}</span>
          ) : (
            account.products.map((p) => (
              <Badge key={p} variant="secondary">
                {productName[p]}
              </Badge>
            ))
          )}
        </dd>
      </dl>
    </div>
  )
}
