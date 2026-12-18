// The duplicate wine refusal, on Add a wine and on a wine's page: only the part of WineForm it changes.
import { CircleAlert } from 'lucide-react'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { Button } from '@/components/ui/button'
import { Field, FieldGroup, FieldLabel } from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import type { Lang } from '../text'
import { agentsText } from './text'

export function DuplicateWine({ lang, page }: { lang: Lang; page: 'add' | 'wine' }) {
  const t = agentsText[lang]
  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col gap-6 py-4">
      <h1 className="text-2xl font-semibold tracking-tight">{page === 'add' ? t.addWine : 'Quinta do Crasto Reserva 2019'}</h1>
      <form onSubmit={(e) => e.preventDefault()}>
        <FieldGroup>
          <Field>
            <FieldLabel htmlFor="producer">{t.producer}</FieldLabel>
            <Input id="producer" defaultValue="Quinta do Crasto" />
          </Field>
          <Field>
            <FieldLabel htmlFor="name">{t.name}</FieldLabel>
            <Input id="name" defaultValue={page === 'add' ? 'Reserva' : 'Reserva Vinhas Velhas'} />
          </Field>
          <Field>
            <FieldLabel htmlFor="vintage">{t.vintage}</FieldLabel>
            <Input id="vintage" defaultValue="2019" className="w-32" />
          </Field>
          <Alert variant="destructive">
            <CircleAlert />
            <AlertDescription className="flex flex-wrap items-center gap-x-2">
              {t.duplicate}
              <a href="#" className="text-foreground font-medium underline underline-offset-4">{t.openDuplicate}</a>
            </AlertDescription>
          </Alert>
          <Field orientation="horizontal">
            {page === 'add' && <Button type="button" variant="outline">{t.cancel}</Button>}
            <Button type="submit">{t.save}</Button>
          </Field>
        </FieldGroup>
      </form>
    </div>
  )
}
