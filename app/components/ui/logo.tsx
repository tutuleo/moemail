"use client"

import Link from "next/link"
import { YanMark } from "./yan-logo"

export function Logo() {
  return (
    <Link
      href="/"
      className="flex items-center gap-2.5 hover:opacity-80 transition-opacity"
    >
      <YanMark className="w-8 h-8 rounded-[9px]" />
      <span className="font-brand text-xl leading-none bg-clip-text text-transparent bg-gradient-to-r from-primary to-sky-500">
        YanMail
      </span>
    </Link>
  )
}
