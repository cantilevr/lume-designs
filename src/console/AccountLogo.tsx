import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { cn } from '@/lib/utils'
import { type Account, logoUrl } from './data'

export function AccountLogo({ account, className }: { account: Account; className?: string }) {
  return (
    <Avatar className={cn('rounded-md', className)}>
      {account.logo && <AvatarImage src={logoUrl} alt="" />}
      <AvatarFallback className="rounded-md">{account.initials}</AvatarFallback>
    </Avatar>
  )
}
