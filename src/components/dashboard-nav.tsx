import Link from "next/link"
import { TenantSwitcher } from "./tenant-switcher"
import { Ghost, Bell, Search, Settings } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"

export function DashboardNav() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background/80 backdrop-blur-md">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <div className="flex items-center gap-8">
          <Link href="/" className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent text-accent-foreground">
              <Ghost className="h-5 w-5" />
            </div>
            <span className="font-headline text-xl font-bold tracking-tight">HALL OF DEV</span>
          </Link>

          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-muted-foreground">
            <Link href="/" className="text-foreground transition-colors hover:text-foreground">Graveyard</Link>
            <Link href="/analytics" className="transition-colors hover:text-foreground">Insights</Link>
            <Link href="/resurrect" className="transition-colors hover:text-accent font-bold text-accent/80">Resurrect Tool</Link>
          </nav>
        </div>

        <div className="flex items-center gap-4">
          <div className="relative hidden lg:block">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              type="search"
              placeholder="Search graves..."
              className="w-[200px] border-border bg-secondary/30 pl-8 focus-visible:ring-accent md:w-[300px]"
            />
          </div>
          
          <div className="h-6 w-px bg-border mx-2" />

          <TenantSwitcher />

          <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-foreground">
            <Settings className="h-5 w-5" />
          </Button>
        </div>
      </div>
    </header>
  )
}
