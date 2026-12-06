import { Header } from "@/components/layout/header"
import { auth } from "@/lib/auth"
import { ActionButton } from "@/components/home/action-button"
import { YanMark } from "@/components/ui/yan-logo"
import { getTranslations } from "next-intl/server"
import type { Locale } from "@/i18n/config"

export const runtime = "edge"

export default async function Home({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale: localeFromParams } = await params
  const locale = localeFromParams as Locale
  const session = await auth()
  const t = await getTranslations({ locale, namespace: "home" })

  return (
    <div className="bg-gradient-to-b from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 min-h-screen">
      <div className="container mx-auto px-4 lg:px-8 max-w-[1600px]">
        <Header />
        <main className="pt-16">
          <div className="min-h-[calc(100vh-4rem)] flex flex-col items-center justify-center text-center px-4 relative overflow-hidden">
            <div className="absolute inset-0 -z-10 bg-grid-primary/5" />

            <YanMark className="w-20 h-20 rounded-[22px] shadow-lg shadow-primary/20" />

            <h1 className="mt-7 text-4xl sm:text-5xl font-brand tracking-wide bg-clip-text text-transparent bg-gradient-to-r from-primary to-sky-500">
              {t("title")}
            </h1>

            <p className="mt-3 text-base sm:text-lg text-gray-600 dark:text-gray-300 tracking-wide">
              {t("subtitle")}
            </p>

            <div className="mt-9 flex flex-col sm:flex-row items-center justify-center gap-3">
              <ActionButton isLoggedIn={!!session} />
            </div>

            <p className="mt-8 text-xs sm:text-sm text-gray-400 dark:text-gray-500">
              {t("note")}
            </p>
          </div>
        </main>
      </div>
    </div>
  )
}
