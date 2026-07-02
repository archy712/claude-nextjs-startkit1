import Link from "next/link"

import { ThemeToggle } from "@/components/theme-toggle"

export function Header() {
  return (
    <header className="border-b">
      <div className="mx-auto flex h-14 max-w-3xl items-center justify-between px-6">
        <Link href="/" className="font-semibold">
          Next.js Starter Kit
        </Link>
        <ThemeToggle />
      </div>
    </header>
  )
}
