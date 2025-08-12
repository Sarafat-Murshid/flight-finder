"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { AirportInput } from "./airport-input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Calendar } from "@/components/ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { CalendarIcon, Search, ArrowLeftRight, Users } from "lucide-react"
import { format } from "date-fns"
import { cn } from "@/lib/utils"
import { FlightResults } from "./flight-results"

interface SearchParams {
  origin: string
  destination: string
  departureDate: Date | undefined
  returnDate: Date | undefined
  passengers: string
  tripType: "one-way" | "round-trip"
}

export function FlightSearch() {
  const [searchParams, setSearchParams] = useState<SearchParams>({
    origin: "",
    destination: "",
    departureDate: undefined,
    returnDate: undefined,
    passengers: "1",
    tripType: "round-trip",
  })
  const [isSearching, setIsSearching] = useState(false)
  const [showResults, setShowResults] = useState(false)
  const [flightResults, setFlightResults] = useState<any[]>([])
  const [searchError, setSearchError] = useState<string | null>(null)

  const handleSearch = async () => {
    if (!searchParams.origin || !searchParams.destination || !searchParams.departureDate) {
      return
    }

    setIsSearching(true)
    setSearchError(null)

    try {
      const response = await fetch("/api/flights", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          origin: searchParams.origin.toUpperCase(),
          destination: searchParams.destination.toUpperCase(),
          departureDate: searchParams.departureDate?.toISOString().split("T")[0],
          returnDate: searchParams.returnDate?.toISOString().split("T")[0],
          passengers: Number.parseInt(searchParams.passengers),
          tripType: searchParams.tripType,
        }),
      })

      const data = await response.json()

      if (data.success) {
        setFlightResults(data.flights)
        setShowResults(true)
      } else {
        setSearchError(data.error || "Failed to search flights")
      }
    } catch (error) {
      setSearchError("Network error occurred. Please try again.")
      console.error("Search error:", error)
    } finally {
      setIsSearching(false)
    }
  }

  const swapLocations = () => {
    setSearchParams((prev) => ({
      ...prev,
      origin: prev.destination,
      destination: prev.origin,
    }))
  }

  return (
    <div className="max-w-7xl mx-auto">
      <Card className="mb-12 backdrop-blur-xl bg-card/90 border-0 shadow-2xl shadow-primary/10">
        <CardContent className="p-8">
          <div className="flex gap-2 mb-8 p-1 bg-muted/50 rounded-2xl w-fit">
            <Button
              variant={searchParams.tripType === "round-trip" ? "default" : "ghost"}
              onClick={() => setSearchParams((prev) => ({ ...prev, tripType: "round-trip" }))}
              className={cn(
                "rounded-xl px-6 py-2 font-medium transition-all duration-300",
                searchParams.tripType === "round-trip"
                  ? "bg-primary text-primary-foreground shadow-lg"
                  : "text-muted-foreground hover:text-foreground hover:bg-background",
              )}
            >
              Round Trip
            </Button>
            <Button
              variant={searchParams.tripType === "one-way" ? "default" : "ghost"}
              onClick={() => setSearchParams((prev) => ({ ...prev, tripType: "one-way" }))}
              className={cn(
                "rounded-xl px-6 py-2 font-medium transition-all duration-300",
                searchParams.tripType === "one-way"
                  ? "bg-primary text-primary-foreground shadow-lg"
                  : "text-muted-foreground hover:text-foreground hover:bg-background",
              )}
            >
              One Way
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-6 mb-8">
            <div className="lg:col-span-2 space-y-3">
              <Label htmlFor="origin" className="text-sm font-semibold text-foreground/80 uppercase tracking-wide">
                From
              </Label>
              <div className="relative">
                <AirportInput
                  id="origin"
                  placeholder="City or airport code"
                  value={searchParams.origin}
                  onChange={(value) => setSearchParams((prev) => ({ ...prev, origin: value }))}
                  className="h-16 text-lg border-2 border-border focus:border-primary rounded-2xl px-4 bg-background text-foreground"
                />
              </div>
            </div>

            <div className="flex items-end justify-center lg:col-span-1">
              <Button
                variant="outline"
                size="icon"
                onClick={swapLocations}
                className="h-16 w-16 rounded-2xl border-2 border-border hover:border-primary hover:bg-primary/10 transition-all duration-300 group bg-background"
              >
                <ArrowLeftRight className="h-5 w-5 text-muted-foreground group-hover:text-primary transition-colors" />
              </Button>
            </div>

            <div className="lg:col-span-2 space-y-3">
              <Label htmlFor="destination" className="text-sm font-semibold text-foreground/80 uppercase tracking-wide">
                To
              </Label>
              <AirportInput
                id="destination"
                placeholder="City or airport code"
                value={searchParams.destination}
                onChange={(value) => setSearchParams((prev) => ({ ...prev, destination: value }))}
                className="h-16 text-lg border-2 border-border focus:border-primary rounded-2xl px-4 bg-background text-foreground"
              />
            </div>

            {searchParams.tripType === "round-trip" && (
              <>
                <div className="lg:col-span-2 space-y-3">
                  <Label className="text-sm font-semibold text-foreground/80 uppercase tracking-wide">Departure</Label>
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button
                        variant="outline"
                        className={cn(
                          "w-full h-16 justify-start text-left font-normal text-lg border-2 border-border hover:border-primary rounded-2xl bg-background px-4",
                          !searchParams.departureDate && "text-muted-foreground",
                        )}
                      >
                        <CalendarIcon className="mr-3 h-5 w-5 flex-shrink-0" />
                        <span className="flex-1 text-left">
                          {searchParams.departureDate
                            ? format(searchParams.departureDate, "MMM dd, yyyy")
                            : "Select departure date"}
                        </span>
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0 border-0 shadow-2xl rounded-2xl bg-popover">
                      <Calendar
                        mode="single"
                        selected={searchParams.departureDate}
                        onSelect={(date) => setSearchParams((prev) => ({ ...prev, departureDate: date }))}
                        disabled={(date) => date < new Date()}
                        initialFocus
                        className="rounded-2xl"
                      />
                    </PopoverContent>
                  </Popover>
                </div>

                <div className="lg:col-span-2 space-y-3">
                  <Label className="text-sm font-semibold text-foreground/80 uppercase tracking-wide">Return</Label>
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button
                        variant="outline"
                        className={cn(
                          "w-full h-16 justify-start text-left font-normal text-lg border-2 border-border hover:border-primary rounded-2xl bg-background px-4",
                          !searchParams.returnDate && "text-muted-foreground",
                        )}
                      >
                        <CalendarIcon className="mr-3 h-5 w-5 flex-shrink-0" />
                        <span className="flex-1 text-left">
                          {searchParams.returnDate
                            ? format(searchParams.returnDate, "MMM dd, yyyy")
                            : "Select return date"}
                        </span>
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0 border-0 shadow-2xl rounded-2xl bg-popover">
                      <Calendar
                        mode="single"
                        selected={searchParams.returnDate}
                        onSelect={(date) => setSearchParams((prev) => ({ ...prev, returnDate: date }))}
                        disabled={(date) => date < (searchParams.departureDate || new Date())}
                        initialFocus
                        className="rounded-2xl"
                      />
                    </PopoverContent>
                  </Popover>
                </div>

                <div className="lg:col-span-2 space-y-3">
                  <Label className="text-sm font-semibold text-foreground/80 uppercase tracking-wide">Passengers</Label>
                  <Select
                    value={searchParams.passengers}
                    onValueChange={(value) => setSearchParams((prev) => ({ ...prev, passengers: value }))}
                  >
                    <SelectTrigger className="h-16 text-lg border-2 border-border focus:border-primary rounded-2xl bg-background text-foreground">
                      <div className="flex items-center w-full">
                        <Users className="mr-3 h-5 w-5 text-muted-foreground flex-shrink-0" />
                        <SelectValue />
                      </div>
                    </SelectTrigger>
                    <SelectContent className="border-0 shadow-2xl rounded-2xl bg-popover">
                      {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((num) => (
                        <SelectItem key={num} value={num.toString()} className="text-lg py-3 text-foreground">
                          {num} {num === 1 ? "Passenger" : "Passengers"}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </>
            )}

            {searchParams.tripType === "one-way" && (
              <>
                <div className="lg:col-span-2 space-y-3">
                  <Label className="text-sm font-semibold text-foreground/80 uppercase tracking-wide">Departure</Label>
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button
                        variant="outline"
                        className={cn(
                          "w-full h-16 justify-start text-left font-normal text-lg border-2 border-border hover:border-primary rounded-2xl bg-background px-4",
                          !searchParams.departureDate && "text-muted-foreground",
                        )}
                      >
                        <CalendarIcon className="mr-3 h-5 w-5 flex-shrink-0" />
                        <span className="flex-1 text-left">
                          {searchParams.departureDate
                            ? format(searchParams.departureDate, "MMM dd, yyyy")
                            : "Select departure date"}
                        </span>
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0 border-0 shadow-2xl rounded-2xl bg-popover">
                      <Calendar
                        mode="single"
                        selected={searchParams.departureDate}
                        onSelect={(date) => setSearchParams((prev) => ({ ...prev, departureDate: date }))}
                        disabled={(date) => date < new Date()}
                        initialFocus
                        className="rounded-2xl"
                      />
                    </PopoverContent>
                  </Popover>
                </div>

                <div className="lg:col-span-1 space-y-3">
                  <Label className="text-sm font-semibold text-foreground/80 uppercase tracking-wide">Passengers</Label>
                  <Select
                    value={searchParams.passengers}
                    onValueChange={(value) => setSearchParams((prev) => ({ ...prev, passengers: value }))}
                  >
                    <SelectTrigger className="h-16 text-lg border-2 border-border focus:border-primary rounded-2xl bg-background text-foreground">
                      <div className="flex items-center w-full">
                        <Users className="mr-3 h-5 w-5 text-muted-foreground flex-shrink-0" />
                        <SelectValue />
                      </div>
                    </SelectTrigger>
                    <SelectContent className="border-0 shadow-2xl rounded-2xl bg-popover">
                      {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((num) => (
                        <SelectItem key={num} value={num.toString()} className="text-lg py-3 text-foreground">
                          {num} {num === 1 ? "Passenger" : "Passengers"}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </>
            )}
          </div>

          <div className="flex justify-center">
            <Button
              onClick={handleSearch}
              disabled={isSearching || !searchParams.origin || !searchParams.destination || !searchParams.departureDate}
              className="px-12 py-4 text-lg font-semibold bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 disabled:transform-none disabled:opacity-50"
            >
              {isSearching ? (
                <>
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-3"></div>
                  Searching Flights...
                </>
              ) : (
                <>
                  <Search className="mr-3 h-5 w-5" />
                  Search Flights
                </>
              )}
            </Button>
          </div>

          {searchError && (
            <div className="mt-6 p-6 bg-destructive/10 border-l-4 border-destructive rounded-2xl">
              <div className="flex">
                <div className="flex-shrink-0">
                  <div className="w-5 h-5 bg-destructive rounded-full flex items-center justify-center">
                    <span className="text-destructive-foreground text-xs font-bold">!</span>
                  </div>
                </div>
                <div className="ml-3">
                  <p className="font-semibold text-destructive">Search Error</p>
                  <p className="text-destructive/80 mt-1">{searchError}</p>
                  <p className="text-muted-foreground text-sm mt-2">
                    Tip: Start typing a city name or airport code to see suggestions, or{" "}
                    <a href="/airport-codes" className="text-primary hover:underline font-medium">
                      view all airport codes
                    </a>
                  </p>
                </div>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {showResults && <FlightResults searchParams={searchParams} flights={flightResults} />}
    </div>
  )
}
