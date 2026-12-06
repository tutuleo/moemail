"use client"

import Link from "next/link"
import { BrandMark } from "./brand-mark"

export function Logo() {
  return (
    <Link
      href="/"
      className="flex items-center gap-2 hover:opacity-80 transition-opacity"
    >
      <BrandMark className="w-8 h-8" />
      <span className="font-brand text-xl leading-none bg-clip-text text-transparent bg-gradient-to-r from-primary to-sky-500">
        YanMail
      </span>
    </Link>
  )
}
