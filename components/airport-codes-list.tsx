"use client"

import { useState, useMemo } from "react"
import { airports } from "@/lib/airports"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Plane, Search } from "lucide-react"

export function AirportCodesList() {
  const [searchTerm, setSearchTerm] = useState("")

  const filteredAirports = useMemo(() => {
    if (!searchTerm) return airports

    const term = searchTerm.toLowerCase()
    return airports.filter(
      (airport) =>
        airport.code.toLowerCase().includes(term) ||
        airport.name.toLowerCase().includes(term) ||
        airport.city.toLowerCase().includes(term) ||
        airport.country.toLowerCase().includes(term),
    )
  }, [searchTerm])

  const groupedAirports = useMemo(() => {
    const groups: { [key: string]: typeof airports } = {}

    filteredAirports.forEach((airport) => {
      const firstLetter = airport.city[0].toUpperCase()
      if (!groups[firstLetter]) {
        groups[firstLetter] = []
      }
      groups[firstLetter].push(airport)
    })

    // Sort each group by city name
    Object.keys(groups).forEach((letter) => {
      groups[letter].sort((a, b) => a.city.localeCompare(b.city))
    })

    return groups
  }, [filteredAirports])

  return (
    <>
      <Card className="mb-8">
        <CardContent className="p-6">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
            <Input
              placeholder="Search airports by code, name, city, or country..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
        </CardContent>
      </Card>

      <div className="grid gap-6">
        {Object.keys(groupedAirports)
          .sort()
          .map((letter) => (
            <Card key={letter}>
              <CardHeader>
                <CardTitle className="text-2xl font-bold text-blue-600">{letter}</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {groupedAirports[letter].map((airport) => (
                    <div
                      key={airport.code}
                      className="flex items-center gap-3 p-3 rounded-lg border border-gray-200 hover:border-blue-300 hover:bg-blue-50 transition-colors"
                    >
                      <div className="flex-shrink-0">
                        <Plane className="h-5 w-5 text-blue-500" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="font-bold text-blue-600 text-lg">{airport.code}</span>
                          <span className="text-gray-600">{airport.city}</span>
                        </div>
                        <div className="text-sm text-gray-500 truncate">{airport.name}</div>
                        <div className="text-xs text-gray-400">{airport.country}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
      </div>

      {filteredAirports.length === 0 && (
        <Card>
          <CardContent className="p-8 text-center">
            <Plane className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-600 mb-2">No airports found</h3>
            <p className="text-gray-500">Try adjusting your search terms</p>
          </CardContent>
        </Card>
      )}
    </>
  )
}
