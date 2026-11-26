import { ChevronRight, LogOut, UserX } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from '@/components/ui/empty'
import { Item, ItemActions, ItemContent, ItemDescription, ItemGroup, ItemMedia, ItemTitle } from '@/components/ui/item'
import { AccountLogo } from '../AccountLogo'
import { type Account, me, productName } from '../data'
import type { Text } from '../text'

// The pages a signed-in person sees outside any account: no sidebar, since no account is in view.
export function Frame({ t, children }: { t: Text; children: React.ReactNode }) {
  return (
    <div className="flex h-full flex-col">
      <header className="flex h-14 items-center justify-between border-b px-6">
        <span className="font-semibold tracking-tight">lume</span>
        <span className="flex items-center gap-3 text-sm">
          <span className="text-muted-foreground">{me.email}</span>
          <Button variant="ghost">
            <LogOut data-icon="inline-start" />
            {t.signOut}
          </Button>
        </span>
      </header>
      <main className="flex-1 overflow-auto p-6">{children}</main>
    </div>
  )
}

export function ChooseAccount({ t, accounts }: { t: Text; accounts: Account[] }) {
  return (
    <Frame t={t}>
      <div className="mx-auto flex max-w-xl flex-col gap-6 pt-10">
        <div className="flex flex-col gap-1">
          <h1 className="text-2xl font-semibold tracking-tight">{t.chooseAccount}</h1>
          <p className="text-muted-foreground text-sm">{t.chooseAccountHint}</p>
        </div>
        <ItemGroup className="gap-2">
          {accounts.map((a) => (
            <Item key={a.id} variant="outline" asChild>
              <a href="#choose-account">
                <ItemMedia>
                  <AccountLogo account={a} className="size-10" />
                </ItemMedia>
                <ItemContent>
                  <ItemTitle>{a.name}</ItemTitle>
                  <ItemDescription className="flex gap-1.5">
                    {a.products.map((p) => (
                      <Badge key={p} variant="secondary">{productName[p]}</Badge>
                    ))}
                  </ItemDescription>
                </ItemContent>
                <ItemActions>
                  <ChevronRight className="size-4" />
                </ItemActions>
              </a>
            </Item>
          ))}
        </ItemGroup>
      </div>
    </Frame>
  )
}

export function NoAccount({ t }: { t: Text }) {
  return (
    <Frame t={t}>
      <Empty className="h-full">
        <EmptyHeader>
          <EmptyMedia variant="icon"><UserX /></EmptyMedia>
          <EmptyTitle>{t.noAccountTitle}</EmptyTitle>
          <EmptyDescription>{t.noAccountBody}</EmptyDescription>
        </EmptyHeader>
        <EmptyContent>
          <Button variant="outline">
            <LogOut data-icon="inline-start" />
            {t.signOut}
          </Button>
        </EmptyContent>
      </Empty>
    </Frame>
  )
}
