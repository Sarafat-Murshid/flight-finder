import { FlightSearch } from "@/components/flight-search"
import { Header } from "@/components/header"

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted/30 dark:from-background dark:via-background dark:to-muted/20">
      <Header />
      <main className="container mx-auto px-4 py-12">
        <div className="text-center mb-16">
          <div className="inline-flex items-center px-4 py-2 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 rounded-full text-sm font-medium mb-6">
            ✈️ Find the best flight deals worldwide
          </div>
          <h1 className="text-5xl md:text-7xl font-bold gradient-text mb-6 leading-tight">
            Your Journey
            <br />
            <span className="text-blue-600 dark:text-blue-400">Starts Here</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Search millions of flights from 1000+ airlines and travel sites to find the perfect trip at the best price
          </p>
        </div>
        <FlightSearch />
      </main>
    </div>
  )
}
