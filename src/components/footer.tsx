import { Separator } from "@/components/ui/separator"

export function Footer() {
  return (
    <footer className="mt-auto">
      <div className="mx-auto max-w-3xl px-6">
        <Separator />
        <p className="py-6 text-center text-sm text-muted-foreground">
          © {new Date().getFullYear()} Next.js Starter Kit
        </p>
      </div>
    </footer>
  )
}
