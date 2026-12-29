"use client"

import { DownloadSimpleIcon } from "@phosphor-icons/react"
import * as React from "react"
import { useTheme } from "@/components/ui/theme"

type Variant = { theme: "dark" | "light"; lang: "en" | "tr" }

function language(): Variant["lang"] {
  const languages =
    navigator.languages.length > 0 ? navigator.languages : [navigator.language]
  return languages[0]?.toLowerCase().startsWith("tr") ? "tr" : "en"
}

export function DownloadButton({
  base,
  label,
}: {
  base: string
  label: string
}) {
  const { resolvedTheme } = useTheme()
  const [lang, setLang] = React.useState<Variant["lang"]>("en")
  React.useEffect(() => setLang(language()), [])
  const theme: Variant["theme"] = resolvedTheme === "light" ? "light" : "dark"

  return (
    <a
      href={`${base}-${theme}-${lang}.dmg`}
      className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-black transition-colors hover:bg-white/85 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
    >
      <DownloadSimpleIcon aria-hidden className="size-4" weight="bold" />
      {label}
    </a>
  )
}
