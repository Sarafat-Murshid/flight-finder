"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Plane, Clock, MapPin } from "lucide-react"

interface FlightResultsProps {
  searchParams: {
    origin: string
    destination: string
    departureDate: Date | undefined
    returnDate: Date | undefined
    passengers: string
    tripType: "one-way" | "round-trip"
  }
  flights: Array<{
    id: string
    airline: string
    flightNumber: string
    departure: { time: string; airport: string }
    arrival: { time: string; airport: string }
    duration: string
    stops: number
    price: number
    currency: string
    returnFlight?: {
      departure: { time: string; airport: string }
      arrival: { time: string; airport: string }
      duration: string
      stops: number
    }
  }>
}

export function FlightResults({ searchParams, flights }: FlightResultsProps) {
  const getAirlineLogo = (airlineCode: string) => {
    const logoMap: { [key: string]: string } = {
      AA: "/american-airlines-logo.png",
      DL: "/delta-airlines-logo.png",
      UA: "/united-airlines-logo.png",
      // Fallback to generic airline logo for other carriers
    }
    return logoMap[airlineCode] || "/abstract-airline-logo.png"
  }

  const getAirlineName = (airlineCode: string) => {
    const nameMap: { [key: string]: string } = {
      AA: "American Airlines",
      DL: "Delta Air Lines",
      UA: "United Airlines",
      WN: "Southwest Airlines",
      B6: "JetBlue Airways",
      AS: "Alaska Airlines",
      F9: "Frontier Airlines",
      NK: "Spirit Airlines",
    }
    return nameMap[airlineCode] || airlineCode
  }

  if (flights.length === 0) {
    return (
      <Card className="bg-yellow-50 dark:bg-yellow-950/20 border-yellow-200 dark:border-yellow-800">
        <CardContent className="p-6 text-center">
          <Plane className="h-12 w-12 text-yellow-600 dark:text-yellow-400 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-yellow-900 dark:text-yellow-100 mb-2">No flights found</h3>
          <p className="text-yellow-700 dark:text-yellow-200 mb-4">
            We couldn't find any flights for your search criteria. Try adjusting your dates or destinations.
          </p>
          <p className="text-sm text-yellow-600 dark:text-yellow-300">
            Make sure to use 3-letter airport codes (e.g., LAX, JFK, LHR) for best results.
          </p>
        </CardContent>
      </Card>
    )
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-foreground">{flights.length} flights found</h2>
        <div className="text-sm text-muted-foreground">
          {searchParams.origin} → {searchParams.destination}
        </div>
      </div>

      <div className="grid gap-4">
        {flights.map((flight) => (
          <Card key={flight.id} className="hover:shadow-lg transition-shadow">
            <CardContent className="p-6">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                {/* Flight Info */}
                <div className="flex-1">
                  <div className="flex items-center gap-4 mb-4">
                    <img
                      src={getAirlineLogo(flight.airline) || "/placeholder.svg"}
                      alt={`${getAirlineName(flight.airline)} logo`}
                      className="w-10 h-10 rounded"
                    />
                    <div>
                      <div className="font-semibold text-foreground">{getAirlineName(flight.airline)}</div>
                      <div className="text-sm text-muted-foreground">{flight.flightNumber}</div>
                    </div>
                  </div>

                  {/* Outbound Flight */}
                  <div className="flex items-center gap-6 mb-4">
                    {/* Departure */}
                    <div className="text-center">
                      <div className="text-2xl font-bold text-foreground">{flight.departure.time}</div>
                      <div className="text-sm text-muted-foreground">{flight.departure.airport}</div>
                    </div>

                    {/* Flight Path */}
                    <div className="flex-1 flex items-center justify-center">
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <div className="w-2 h-2 bg-muted-foreground rounded-full"></div>
                        <div className="flex-1 h-px bg-border relative">
                          <Plane className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                        </div>
                        <div className="w-2 h-2 bg-muted-foreground rounded-full"></div>
                      </div>
                    </div>

                    {/* Arrival */}
                    <div className="text-center">
                      <div className="text-2xl font-bold text-foreground">{flight.arrival.time}</div>
                      <div className="text-sm text-muted-foreground">{flight.arrival.airport}</div>
                    </div>
                  </div>

                  {flight.returnFlight && (
                    <div className="border-t border-border pt-4 mb-4">
                      <div className="text-sm text-muted-foreground mb-2">Return Flight</div>
                      <div className="flex items-center gap-6">
                        <div className="text-center">
                          <div className="text-xl font-bold text-foreground">{flight.returnFlight.departure.time}</div>
                          <div className="text-sm text-muted-foreground">{flight.returnFlight.departure.airport}</div>
                        </div>
                        <div className="flex-1 flex items-center justify-center">
                          <div className="flex items-center gap-2 text-muted-foreground">
                            <div className="w-2 h-2 bg-muted-foreground rounded-full"></div>
                            <div className="flex-1 h-px bg-border relative">
                              <Plane className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground rotate-180" />
                            </div>
                            <div className="w-2 h-2 bg-muted-foreground rounded-full"></div>
                          </div>
                        </div>
                        <div className="text-center">
                          <div className="text-xl font-bold text-foreground">{flight.returnFlight.arrival.time}</div>
                          <div className="text-sm text-muted-foreground">{flight.returnFlight.arrival.airport}</div>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Flight Details */}
                  <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <Clock className="h-4 w-4" />
                      {flight.duration}
                    </div>
                    <div className="flex items-center gap-1">
                      <MapPin className="h-4 w-4" />
                      {flight.stops === 0 ? "Nonstop" : `${flight.stops} stop${flight.stops > 1 ? "s" : ""}`}
                    </div>
                    {flight.returnFlight && (
                      <div className="flex items-center gap-1">
                        <Clock className="h-4 w-4" />
                        Return: {flight.returnFlight.duration}
                      </div>
                    )}
                  </div>
                </div>

                {/* Price and Book */}
                <div className="flex flex-col items-end gap-3 md:min-w-[120px]">
                  <div className="text-right">
                    <div className="text-2xl font-bold text-blue-600 dark:text-blue-400">
                      {flight.currency === "USD" ? "$" : flight.currency + " "}
                      {Math.round(flight.price)}
                    </div>
                    <div className="text-sm text-muted-foreground">per person</div>
                  </div>
                  <Button className="w-full md:w-auto">Select Flight</Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card className="bg-green-50 dark:bg-green-950/20 border-green-200 dark:border-green-800">
        <CardContent className="p-4">
          <div className="flex items-start gap-3">
            <div className="bg-green-100 dark:bg-green-900/50 p-2 rounded-full">
              <Plane className="h-5 w-5 text-green-600 dark:text-green-400" />
            </div>
            <div>
              <h3 className="font-semibold text-green-900 dark:text-green-100 mb-1">Live Flight Data</h3>
              <p className="text-sm text-green-700 dark:text-green-200">
                These are real flight offers from the Amadeus API. Prices and availability are current as of your
                search.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
