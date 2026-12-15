import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Field, FieldGroup, FieldLabel } from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import type { Lang, Text } from '../text'

function Legal({ children }: { children: string }) {
  return <a href="#" className="hover:text-foreground underline underline-offset-4">{children}</a>
}

export function SignIn({ t, lang }: { t: Text; lang: Lang }) {
  return (
    <div className="bg-muted flex min-h-[inherit] flex-col items-center justify-center gap-6 p-6">
      <div className="flex w-full max-w-sm flex-col gap-6">
        <Card>
          <CardHeader>
            <CardTitle>{t.signInTitle}</CardTitle>
            <CardDescription>{t.signInHint}</CardDescription>
          </CardHeader>
          <CardContent>
            <FieldGroup>
              <Field>
                <FieldLabel htmlFor="email">{t.email}</FieldLabel>
                <Input id="email" type="email" placeholder={t.emailPlaceholder} />
              </Field>
              <Button>{t.emailMe}</Button>
            </FieldGroup>
          </CardContent>
        </Card>
        <p className="text-muted-foreground px-6 text-center text-xs text-balance">
          {t.acceptBefore}<Legal>{t.terms}</Legal>{t.acceptAnd}<Legal>{t.dataProcessingAgreement}</Legal>. <Legal>{t.privacy}</Legal>.
        </p>
        <p className="text-muted-foreground text-center text-sm">
          {lang === 'pt' ? <>Português · <a href="#" className="underline underline-offset-4">English</a></> : <><a href="#" className="underline underline-offset-4">Português</a> · English</>}
        </p>
      </div>
    </div>
  )
}
