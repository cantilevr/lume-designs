// Built from shadcn's sidebar-07 block: its page, team switcher, nav-main and nav-user, with Console's content.
import { Check, ChevronRight, ChevronsUpDown, ExternalLink, Home, Languages, List, LogOut, Settings, Wine } from 'lucide-react'
import type { ReactNode } from 'react'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import {
  Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator,
} from '@/components/ui/breadcrumb'
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible'
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuGroup, DropdownMenuItem, DropdownMenuLabel,
  DropdownMenuSeparator, DropdownMenuSub, DropdownMenuSubContent, DropdownMenuSubTrigger, DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { Separator } from '@/components/ui/separator'
import {
  Sidebar, SidebarContent, SidebarFooter, SidebarGroup, SidebarHeader, SidebarInset, SidebarMenu,
  SidebarMenuButton, SidebarMenuItem, SidebarMenuSub, SidebarMenuSubButton, SidebarMenuSubItem,
  SidebarProvider, SidebarRail, SidebarTrigger,
} from '@/components/ui/sidebar'
import { AccountLogo } from './AccountLogo'
import { type Account, me, productName } from './data'
import type { Lang, Text } from './text'

export type ShellPage = 'home' | 'details' | 'shared-link' | 'languages' | 'agents' | 'wines' | 'import' | 'other'

export type ShellProps = {
  t: Text
  lang: Lang
  account: Account
  otherAccounts: Account[]
  page: ShellPage
  importOn?: boolean
  crumbs: string[]
  open: boolean
  menu?: 'account' | 'person'
  children: ReactNode
}

export function Shell({ t, lang, account, otherAccounts, page, crumbs, open, menu, importOn = true, children }: ShellProps) {
  const cellar = account.products.includes('cellar')
  return (
    <SidebarProvider defaultOpen={open} key={String(open)}>
      <Sidebar collapsible="icon">
        <SidebarHeader>
          <AccountSwitcher t={t} account={account} otherAccounts={otherAccounts} open={menu === 'account'} />
        </SidebarHeader>
        <SidebarContent>
          <SidebarGroup>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton tooltip={t.home} isActive={page === 'home'}>
                  <Home />
                  <span>{t.home}</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
              {/* Products: one entry per module the account has on and you may use. */}
              {cellar && (
                <Collapsible asChild defaultOpen className="group/collapsible">
                  <SidebarMenuItem>
                    <CollapsibleTrigger asChild>
                      <SidebarMenuButton tooltip="Cellar">
                        <Wine />
                        <span>Cellar</span>
                        <ChevronRight className="ml-auto transition-transform duration-200 group-data-[state=open]/collapsible:rotate-90" />
                      </SidebarMenuButton>
                    </CollapsibleTrigger>
                    <CollapsibleContent>
                      <SidebarMenuSub>
                        <SidebarMenuSubItem>
                          <SidebarMenuSubButton asChild isActive={page === 'wines'}>
                            <a href="#wines"><span>{t.wines}</span></a>
                          </SidebarMenuSubButton>
                        </SidebarMenuSubItem>
                        {importOn && (
                          <SidebarMenuSubItem>
                            <SidebarMenuSubButton asChild isActive={page === 'import'}>
                              <a href="#new-import"><span>{t.import}</span></a>
                            </SidebarMenuSubButton>
                          </SidebarMenuSubItem>
                        )}
                      </SidebarMenuSub>
                    </CollapsibleContent>
                  </SidebarMenuItem>
                </Collapsible>
              )}
              <Collapsible asChild defaultOpen className="group/collapsible">
                <SidebarMenuItem>
                  <CollapsibleTrigger asChild>
                    <SidebarMenuButton tooltip={t.settings}>
                      <Settings />
                      <span>{t.settings}</span>
                      <ChevronRight className="ml-auto transition-transform duration-200 group-data-[state=open]/collapsible:rotate-90" />
                    </SidebarMenuButton>
                  </CollapsibleTrigger>
                  <CollapsibleContent>
                    <SidebarMenuSub>
                      <SidebarMenuSubItem>
                        <SidebarMenuSubButton asChild isActive={page === 'details'}>
                          <a href="#home"><span>{t.details}</span></a>
                        </SidebarMenuSubButton>
                      </SidebarMenuSubItem>
                      <SidebarMenuSubItem>
                        <SidebarMenuSubButton asChild isActive={page === 'shared-link'}>
                          <a href="#shared-link"><span>{t.sharedLink}</span></a>
                        </SidebarMenuSubButton>
                      </SidebarMenuSubItem>
                      <SidebarMenuSubItem>
                        <SidebarMenuSubButton asChild isActive={page === 'languages'}>
                          <a href="#languages"><span>{t.languages}</span></a>
                        </SidebarMenuSubButton>
                      </SidebarMenuSubItem>
                      <SidebarMenuSubItem>
                        <SidebarMenuSubButton asChild isActive={page === 'agents'}>
                          <a href="#agents"><span>{t.agents}</span></a>
                        </SidebarMenuSubButton>
                      </SidebarMenuSubItem>
                    </SidebarMenuSub>
                  </CollapsibleContent>
                </SidebarMenuItem>
              </Collapsible>
            </SidebarMenu>
          </SidebarGroup>
        </SidebarContent>
        <SidebarFooter>
          <NavUser t={t} lang={lang} open={menu === 'person'} />
        </SidebarFooter>
        <SidebarRail />
      </Sidebar>
      <SidebarInset>
        <header className="flex h-16 shrink-0 items-center gap-2 transition-[width,height] ease-linear group-has-data-[collapsible=icon]/sidebar-wrapper:h-12">
          <div className="flex items-center gap-2 px-4">
            <SidebarTrigger className="-ml-1" aria-label={t.toggleSidebar} />
            <Separator orientation="vertical" className="mr-2 data-vertical:h-4 data-vertical:self-auto" />
            <Breadcrumb>
              <BreadcrumbList>
                {crumbs.map((c, i) =>
                  i < crumbs.length - 1 ? (
                    <span key={c} className="contents">
                      <BreadcrumbItem><BreadcrumbLink href="#home">{c}</BreadcrumbLink></BreadcrumbItem>
                      <BreadcrumbSeparator />
                    </span>
                  ) : (
                    <BreadcrumbItem key={c}><BreadcrumbPage>{c}</BreadcrumbPage></BreadcrumbItem>
                  ),
                )}
              </BreadcrumbList>
            </Breadcrumb>
          </div>
        </header>
        <div className="flex flex-1 flex-col gap-4 overflow-auto p-4 pt-0">{children}</div>
      </SidebarInset>
    </SidebarProvider>
  )
}

function AccountSwitcher({ t, account, otherAccounts, open }: { t: Text; account: Account; otherAccounts: Account[]; open: boolean }) {
  const several = otherAccounts.length > 0
  const products = account.products.map((p) => productName[p]).join(', ')
  const button = (
    <SidebarMenuButton size="lg" className="data-[state=open]:bg-sidebar-accent data-[state=open]:text-sidebar-accent-foreground">
      <AccountLogo account={account} className="size-8 rounded-lg" />
      <div className="grid flex-1 text-left text-sm leading-tight">
        <span className="truncate font-medium">{account.name}</span>
        {products && <span className="truncate text-xs">{products}</span>}
      </div>
      {several && <ChevronsUpDown className="ml-auto" />}
    </SidebarMenuButton>
  )
  return (
    <SidebarMenu>
      <SidebarMenuItem>
        {!several ? button : (
          <DropdownMenu open={open || undefined} modal={false}>
            <DropdownMenuTrigger asChild>{button}</DropdownMenuTrigger>
            <DropdownMenuContent className="w-fit min-w-56" align="start" side="right" sideOffset={4}>
              <DropdownMenuLabel className="text-xs text-muted-foreground">{t.yourAccounts}</DropdownMenuLabel>
              {[account, ...otherAccounts].map((a) => (
                <DropdownMenuItem key={a.id} className="gap-2 p-2">
                  <AccountLogo account={a} className="size-6" />
                  {a.name}
                  {a.id === account.id && <Check className="ml-auto" />}
                </DropdownMenuItem>
              ))}
              <DropdownMenuSeparator />
              <DropdownMenuItem className="gap-2 p-2">
                <div className="flex size-6 items-center justify-center rounded-md border bg-transparent">
                  <List className="size-4" />
                </div>
                <div className="font-medium text-muted-foreground">{t.allAccounts}</div>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        )}
      </SidebarMenuItem>
    </SidebarMenu>
  )
}

function NavUser({ t, lang, open }: { t: Text; lang: Lang; open: boolean }) {
  const who = (
    <>
      <Avatar className="h-8 w-8 rounded-lg">
        <AvatarFallback className="rounded-lg">{me.initials}</AvatarFallback>
      </Avatar>
      <div className="grid flex-1 text-left text-sm leading-tight">
        <span className="truncate font-medium">{me.name}</span>
        <span className="truncate text-xs">{me.email}</span>
      </div>
    </>
  )
  return (
    <SidebarMenu>
      <SidebarMenuItem>
        <DropdownMenu open={open || undefined} modal={false}>
          <DropdownMenuTrigger asChild>
            <SidebarMenuButton size="lg" className="data-[state=open]:bg-sidebar-accent data-[state=open]:text-sidebar-accent-foreground">
              {who}
              <ChevronsUpDown className="ml-auto size-4" />
            </SidebarMenuButton>
          </DropdownMenuTrigger>
          <DropdownMenuContent className="w-fit min-w-56" side="right" align="end" sideOffset={4}>
            <DropdownMenuLabel className="p-0 font-normal">
              <div className="flex items-center gap-2 px-1 py-1.5 text-left text-sm">{who}</div>
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuGroup>
              <DropdownMenuSub open={open || undefined}>
                <DropdownMenuSubTrigger>
                  <Languages />
                  {t.language}
                </DropdownMenuSubTrigger>
                <DropdownMenuSubContent>
                  <DropdownMenuItem>Português{lang === 'pt' && <Check className="ml-auto" />}</DropdownMenuItem>
                  <DropdownMenuItem>English{lang === 'en' && <Check className="ml-auto" />}</DropdownMenuItem>
                </DropdownMenuSubContent>
              </DropdownMenuSub>
            </DropdownMenuGroup>
            <DropdownMenuSeparator />
            <DropdownMenuGroup>
              {[t.terms, t.privacy, t.dataProcessingAgreement].map((name) => (
                <DropdownMenuItem key={name}>
                  <ExternalLink />
                  {name}
                </DropdownMenuItem>
              ))}
            </DropdownMenuGroup>
            <DropdownMenuSeparator />
            <DropdownMenuItem>
              <LogOut />
              {t.signOut}
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </SidebarMenuItem>
    </SidebarMenu>
  )
}
