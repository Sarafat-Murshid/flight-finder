import { Plane, Menu } from "lucide-react"
import Link from "next/link"
import { ThemeToggle } from "@/components/theme-toggle"

export function Header() {
  return (
    <header className="sticky top-0 z-50 backdrop-blur-xl bg-background/80 dark:bg-background/90 border-b border-border shadow-sm">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <Link href="/" className="flex items-center space-x-3 group">
            <div className="bg-gradient-to-br from-blue-600 to-indigo-600 p-3 rounded-2xl shadow-lg group-hover:shadow-xl transition-all duration-300 group-hover:scale-105">
              <Plane className="h-6 w-6 text-white" />
            </div>
            <span className="text-2xl font-bold gradient-text">FlightFinder</span>
          </Link>

          <nav className="hidden md:flex items-center space-x-8">
            <Link
              href="/"
              className="text-foreground/70 hover:text-blue-600 transition-colors font-medium relative group"
            >
              Flights
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-blue-600 transition-all duration-300 group-hover:w-full"></span>
            </Link>
            <Link
              href="/airport-codes"
              className="text-foreground/70 hover:text-blue-600 transition-colors font-medium relative group"
            >
              Airport Codes
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-blue-600 transition-all duration-300 group-hover:w-full"></span>
            </Link>
            <a href="#" className="text-foreground/70 hover:text-blue-600 transition-colors font-medium relative group">
              Hotels
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-blue-600 transition-all duration-300 group-hover:w-full"></span>
            </a>
            <a href="#" className="text-foreground/70 hover:text-blue-600 transition-colors font-medium relative group">
              Cars
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-blue-600 transition-all duration-300 group-hover:w-full"></span>
            </a>
          </nav>

          <div className="flex items-center space-x-4">
            <ThemeToggle />
            <button className="md:hidden p-2 rounded-lg hover:bg-muted transition-colors">
              <Menu className="h-6 w-6 text-foreground" />
            </button>
          </div>
        </div>
      </div>
    </header>
  )
}
