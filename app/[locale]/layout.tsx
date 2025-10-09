import type {Metadata} from "next"
import {NextIntlClientProvider} from "next-intl"
import "../globals.css"

export const metadata: Metadata = {
  title: "Back2Top.fun",
  description: "Motion effects playground with Next.js, TailwindCSS, Framer Motion and next-intl"
}

async function loadMessages(locale: string) {
  const msgs = (await import(`../../messages/${locale}.json`)).default;
  return msgs;
}

export default async function LocaleLayout({
  children,
  params
}: {
  children: React.ReactNode
  params: Promise<{locale: string}>
}) {
  const {locale} = await params
  const messages = await loadMessages(locale)
  return (
    <NextIntlClientProvider messages={messages} locale={locale}>
      <div className="flex min-h-dvh flex-col" suppressHydrationWarning>
        {children}
      </div>
    </NextIntlClientProvider>
  )
}

export function generateStaticParams() {
  return [{locale: "en"}]
}
