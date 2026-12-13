import { getMessages, resolveLocale } from "@rahoot/common/i18n"
import Toaster from "@rahoot/web/components/Toaster"
import { LocaleProvider } from "@rahoot/web/contexts/localeProvider"
import { SocketProvider } from "@rahoot/web/contexts/socketProvider"
import type { Metadata } from "next"
import { Montserrat } from "next/font/google"
import { PropsWithChildren } from "react"
import "./globals.css"

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
})

export const dynamic = "force-dynamic"

export function generateMetadata(): Metadata {
  return {
    title: getMessages(process.env.RAHOOT_LOCALE).pageTitle,
    icons: "/icon.svg",
  }
}

const RootLayout = ({ children }: PropsWithChildren) => {
  const locale = resolveLocale(process.env.RAHOOT_LOCALE)

  return (
    <html lang={locale} suppressHydrationWarning={true} data-lt-installed="true">
      <body className={`${montserrat.variable} bg-secondary antialiased`}>
        <LocaleProvider locale={locale}>
          <SocketProvider>
            <main className="text-base-[8px] flex flex-col">{children}</main>
            <Toaster />
          </SocketProvider>
        </LocaleProvider>
      </body>
    </html>
  )
}
export default RootLayout
