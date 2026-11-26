// The pages of their own from the errors pattern, the opening spinner, the skeletons and the toasts.
import { FileQuestion, Lock, RotateCw, ServerCrash, TriangleAlert, WifiOff } from 'lucide-react'
import { useEffect } from 'react'
import { toast } from 'sonner'
import { Button } from '@/components/ui/button'
import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from '@/components/ui/empty'
import { Skeleton } from '@/components/ui/skeleton'
import { Toaster } from '@/components/ui/sonner'
import { Spinner } from '@/components/ui/spinner'
import type { Text } from '../text'
import { Frame } from './OutsideAccount'
import { Reference } from './SignIn'

function Block({ icon, title, body, action, reference }: { icon: React.ReactNode; title: string; body?: string; action?: React.ReactNode; reference?: React.ReactNode }) {
  return (
    <Empty className="h-full">
      <EmptyHeader>
        <EmptyMedia variant="icon">{icon}</EmptyMedia>
        <EmptyTitle>{title}</EmptyTitle>
        {body && <EmptyDescription>{body}</EmptyDescription>}
      </EmptyHeader>
      {(action || reference) && (
        <EmptyContent>
          {action}
          {reference}
        </EmptyContent>
      )}
    </Empty>
  )
}

export function NotFound({ t }: { t: Text }) {
  return <Block icon={<FileQuestion />} title={t.notFoundTitle} body={t.notFoundBody} action={<Button variant="outline">{t.goToLume}</Button>} />
}

export function Unreachable({ t }: { t: Text }) {
  return <Block icon={<WifiOff />} title={t.unreachableTitle} body={t.checkConnection} action={<Button>{t.tryAgain}</Button>} />
}

export function AccountNoAccess({ t }: { t: Text }) {
  return (
    <Frame t={t}>
      <Block icon={<Lock />} title={t.accountNoAccessTitle} body={t.accountNoAccessBody} action={<Button variant="outline">{t.goToAccounts}</Button>} />
    </Frame>
  )
}

export function AccountFailed({ t }: { t: Text }) {
  return (
    <Frame t={t}>
      <Block icon={<ServerCrash />} title={t.accountFailedTitle} body={t.checkConnection} action={<Button>{t.tryAgain}</Button>} reference={<Reference t={t} id="4bf92f35" />} />
    </Frame>
  )
}

export function PageFailed({ t }: { t: Text }) {
  return <Block icon={<TriangleAlert />} title={t.pageFailed} body={t.checkConnection} action={<Button>{t.tryAgain}</Button>} reference={<Reference t={t} id="4bf92f35" />} />
}

export function PageBug({ t }: { t: Text }) {
  return <Block icon={<RotateCw />} title={t.pageBug} action={<Button>{t.reload}</Button>} />
}

export function Opening() {
  return (
    <div className="flex h-full items-center justify-center">
      <Spinner className="size-6" />
    </div>
  )
}

export function HomeSkeleton() {
  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col gap-8 py-4">
      <div className="flex items-center gap-4">
        <Skeleton className="size-16 rounded-lg" />
        <Skeleton className="h-7 w-56" />
      </div>
      <div className="flex flex-col gap-4 border-t pt-6">
        <Skeleton className="h-4 w-80" />
        <Skeleton className="h-4 w-64" />
      </div>
    </div>
  )
}

export function DetailsSkeleton() {
  return (
    <div className="mx-auto flex w-full max-w-2xl flex-col gap-8 py-4">
      <div className="flex flex-col gap-2">
        <Skeleton className="h-7 w-40" />
        <Skeleton className="h-4 w-80" />
      </div>
      <div className="flex items-center gap-4">
        <Skeleton className="size-20 rounded-lg" />
        <Skeleton className="h-9 w-40" />
      </div>
      <div className="flex flex-col gap-3">
        <Skeleton className="h-4 w-16" />
        <Skeleton className="h-9 w-full" />
        <Skeleton className="h-4 w-20" />
        <Skeleton className="h-9 w-full" />
      </div>
    </div>
  )
}

export function AccountsSkeleton({ t }: { t: Text }) {
  return (
    <Frame t={t}>
      <div className="mx-auto flex max-w-xl flex-col gap-6 pt-10">
        <Skeleton className="h-7 w-56" />
        {[0, 1, 2].map((i) => (
          <Skeleton key={i} className="h-16 w-full rounded-lg" />
        ))}
      </div>
    </Frame>
  )
}

// A toast over a page, raised once when the state is shown.
export function WithToast({ message, kind, children }: { message: string; kind: 'info' | 'error'; children: React.ReactNode }) {
  useEffect(() => {
    const id = kind === 'error' ? toast.error(message, { duration: Infinity }) : toast(message, { duration: Infinity })
    return () => {
      toast.dismiss(id)
    }
  }, [message, kind])
  return (
    <>
      {children}
      <Toaster position="bottom-right" />
    </>
  )
}
