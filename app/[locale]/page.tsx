import { Header } from "@/components/layout/header"
import { auth } from "@/lib/auth"
import { ActionButton } from "@/components/home/action-button"
import { BrandMark } from "@/components/ui/brand-mark"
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

            <BrandMark className="w-20 h-20" />

            <h1 className="mt-7 text-4xl sm:text-5xl font-brand tracking-wide bg-clip-text text-transparent bg-gradient-to-r from-primary to-sky-500">
              {t("title")}
            </h1>

            <div className="mt-9 flex flex-col sm:flex-row items-center justify-center gap-3">
              <ActionButton isLoggedIn={!!session} />
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}
