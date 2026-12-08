// /accounts/{accountId}/settings/languages: the languages the account's content is written in.
import { CircleAlert } from 'lucide-react'
import { Alert, AlertAction, AlertDescription } from '@/components/ui/alert'
import {
  AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription,
  AlertDialogFooter, AlertDialogHeader, AlertDialogTitle,
} from '@/components/ui/alert-dialog'
import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'
import { Field, FieldDescription, FieldGroup, FieldLabel, FieldLegend, FieldSet } from '@/components/ui/field'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { Spinner } from '@/components/ui/spinner'
import { Reference } from './cellar/Reference'
import type { Lang } from './text'

const words = {
  pt: {
    languages: 'Idiomas',
    hint: 'Os idiomas em que escreve os nomes e as notas dos seus vinhos. Com dois, os compradores escolhem.',
    main: 'Idioma principal',
    mainHint: 'Mostrado quando um texto não está no idioma do comprador, e aquele em que os carrinhos lhe são enviados.',
    removeTitle: (l: string) => `Remover ${l}?`,
    removeBody: (l: string) => `Os textos em ${l} são guardados, escondidos. Voltar a adicionar ${l} mostra-os de novo.`,
    remove: 'Remover',
    cancel: 'Cancelar',
    save: 'Guardar',
    discard: 'Descartar',
    saved: 'Guardado',
    stale: 'Isto foi alterado por outra pessoa desde que o abriu.',
    loadLatest: 'Carregar a versão mais recente',
    failed: 'Não foi possível guardar. Verifique a ligação e tente de novo.',
    drafted: (n: number, l: string) => n === 1 ? `${n} vinho publicado só tem nome em ${l} e volta a rascunho.` : `${n} vinhos publicados só têm nome em ${l} e voltam a rascunho.`,
  },
  en: {
    languages: 'Languages',
    hint: "The languages your wines' names and notes are written in. With two, buyers choose.",
    main: 'Main language',
    mainHint: "Shown when a text isn't in the buyer's language, and the one buyers' carts are sent in.",
    removeTitle: (l: string) => `Remove ${l}?`,
    removeBody: (l: string) => `Texts in ${l} are kept, hidden. Adding ${l} back shows them again.`,
    remove: 'Remove',
    cancel: 'Cancel',
    save: 'Save',
    discard: 'Discard',
    saved: 'Saved',
    stale: 'This was changed by someone else since you opened it.',
    loadLatest: 'Load the latest',
    failed: "Couldn't save. Check your connection and try again.",
    drafted: (n: number, l: string) => n === 1 ? `${n} published wine is named only in ${l} and goes back to drafts.` : `${n} published wines are named only in ${l} and go back to drafts.`,
  },
}
const names = { pt: 'Português', en: 'English' } as const

export type LanguagesState = 'one' | 'two' | 'removing' | 'counting' | 'drafted' | 'saving' | 'saved' | 'failed' | 'stale' | 'read-only' | 'read-only-two'

export function Languages({ lang, state }: { lang: Lang; state: LanguagesState }) {
  const w = words[lang]
  const ticked = { pt: true, en: !['one', 'removing', 'counting', 'drafted', 'read-only'].includes(state) }
  const both = ticked.pt && ticked.en
  const changed = ['removing', 'counting', 'drafted', 'saving', 'failed', 'stale'].includes(state)
  return (
    <div className="mx-auto flex w-full max-w-2xl flex-col gap-8 py-4">
      <div className="flex flex-col gap-1">
        <h1 className="text-2xl font-semibold tracking-tight">{w.languages}</h1>
        <p className="text-muted-foreground text-sm">{w.hint}</p>
      </div>
      {state === 'read-only' || state === 'read-only-two' ? (
        <dl className="grid grid-cols-[10rem_1fr] gap-x-6 gap-y-4 text-sm">
          <dt className="text-muted-foreground">{w.languages}</dt>
          <dd>{state === 'read-only' ? names.pt : `${names.pt}, ${names.en}`}</dd>
        </dl>
      ) : (
        <form onSubmit={(e) => e.preventDefault()}>
          <FieldGroup>
            <FieldSet>
              <FieldLegend variant="label">{w.languages}</FieldLegend>
              {(['pt', 'en'] as const).map((l) => (
                <Field key={l} orientation="horizontal">
                  <Checkbox id={`lang-${l}`} checked={ticked[l]} disabled={(!both && ticked[l]) || state === 'saving'} />
                  <FieldLabel htmlFor={`lang-${l}`} className="font-normal">{names[l]}</FieldLabel>
                </Field>
              ))}
            </FieldSet>
            {both && (
              <FieldSet>
                <FieldLegend variant="label">{w.main}</FieldLegend>
                <FieldDescription>{w.mainHint}</FieldDescription>
                <RadioGroup value="pt" disabled={state === 'saving'}>
                  {(['pt', 'en'] as const).map((l) => (
                    <Field key={l} orientation="horizontal">
                      <RadioGroupItem value={l} id={`main-${l}`} />
                      <FieldLabel htmlFor={`main-${l}`} className="font-normal">{names[l]}</FieldLabel>
                    </Field>
                  ))}
                </RadioGroup>
              </FieldSet>
            )}
            {state === 'stale' && (
              <Alert className="items-center has-[>svg]:grid-cols-[auto_1fr_auto]">
                <CircleAlert className="row-span-1! translate-y-0!" />
                <AlertDescription className="col-start-2">{w.stale}</AlertDescription>
                <AlertAction className="static col-start-3 row-start-1">
                  <Button size="sm" variant="outline">{w.loadLatest}</Button>
                </AlertAction>
              </Alert>
            )}
            {state === 'failed' && (
              <Alert variant="destructive">
                <CircleAlert />
                <AlertDescription className="flex flex-col items-start gap-1">
                  {w.failed}
                  <Reference lang={lang} id="5e0c7a1d9f2b4e6a8c0d2f4b6a8c0e1d" />
                </AlertDescription>
              </Alert>
            )}
            <Field orientation="horizontal">
              <Button type="submit" disabled={!changed || state === 'saving' || state === 'counting'}>
                {(state === 'saving' || state === 'counting') && <Spinner data-icon="inline-start" />}
                {w.save}
              </Button>
              {changed && <Button type="button" variant="ghost" disabled={state === 'saving'}>{w.discard}</Button>}
              {state === 'saved' && <span className="text-muted-foreground text-sm">{w.saved}</span>}
            </Field>
          </FieldGroup>
        </form>
      )}
      <AlertDialog open={state === 'removing' || state === 'drafted'}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>{w.removeTitle(names.en)}</AlertDialogTitle>
            <AlertDialogDescription>{w.removeBody(names.en)}</AlertDialogDescription>
            {state === 'drafted' && <AlertDialogDescription>{w.drafted(3, names.en)}</AlertDialogDescription>}
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>{w.cancel}</AlertDialogCancel>
            <AlertDialogAction variant="destructive">{w.remove}</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  )
}
