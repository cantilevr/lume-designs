// The one layout both emails share, in React Email's components, with lume-tokens' values.
import { Body, Button, Container, Head, Heading, Hr, Html, Link, Preview, Section, Text } from '@react-email/components'
import type { Lang } from '@/console/text'
import { type EmailKind, emailText } from './text'
import { color, font, radius, size } from '@cantilevr/lume-tokens'

export const LINK = 'https://app.lume.example/sign-in#token=2b7f0c9e41d84a5f8a1e3c6b9d0f7a24'

export function Email({ kind, lang }: { kind: EmailKind; lang: Lang }) {
  const t = emailText[kind][lang]({ name: 'Ana', accountName: 'Casa Ferreira' })
  return (
    <Html lang={lang === 'pt' ? 'pt-PT' : 'en-GB'}>
      <Head />
      <Preview>{t.preview}</Preview>
      <Body style={{ backgroundColor: color.muted, fontFamily: font.sans, margin: 0, padding: '24px 0' }}>
        <Container style={{ backgroundColor: color.background, maxWidth: '480px', padding: '32px', borderRadius: radius.base, border: `1px solid ${color.border}` }}>
          <Text style={{ color: color.foreground, fontSize: '16px', fontWeight: 600, margin: '0 0 24px' }}>lume</Text>
          <Heading as="h1" style={{ color: color.foreground, fontSize: '22px', fontWeight: 600, margin: '0 0 12px' }}>{t.heading}</Heading>
          <Text style={{ color: color.foreground, fontSize: '15px', lineHeight: '24px', margin: '0 0 24px' }}>{t.body}</Text>
          <Section style={{ margin: '0 0 24px' }}>
            <Button
              href={LINK}
              style={{ backgroundColor: color.primary, color: color.primaryForeground, borderRadius: radius.base, fontSize: '15px', fontWeight: 600, lineHeight: size.controlTouch, padding: '0 20px', display: 'inline-block' }}
            >
              {t.button}
            </Button>
          </Section>
          <Text style={{ color: color.mutedForeground, fontSize: '13px', lineHeight: '20px', margin: '0 0 4px' }}>{t.fallback}</Text>
          <Link href={LINK} style={{ color: color.foreground, fontSize: '13px', lineHeight: '20px', wordBreak: 'break-all' }}>{LINK}</Link>
          <Text style={{ color: color.mutedForeground, fontSize: '13px', lineHeight: '20px', margin: '24px 0 0' }}>{t.safety}</Text>
          <Hr style={{ borderColor: color.border, margin: '24px 0 16px' }} />
          <Text style={{ color: color.mutedForeground, fontSize: '12px', lineHeight: '18px', margin: 0 }}>{t.footer}</Text>
        </Container>
      </Body>
    </Html>
  )
}
