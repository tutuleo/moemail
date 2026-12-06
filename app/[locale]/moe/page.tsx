import { redirect } from "next/navigation"

export const runtime = "edge"

// 兼容旧链接：/moe 已重命名为 /yan
export default async function LegacyMoeRedirect({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  redirect(`/${locale}/yan`)
}
