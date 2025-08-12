import Link from "next/link"
import { AirportCodesList } from "@/components/airport-codes-list"

export default function AirportCodesPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <Link href="/" className="inline-flex items-center text-blue-600 hover:text-blue-800 mb-4">
            ← Back to Flight Search
          </Link>
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Airport Codes Reference</h1>
          <p className="text-gray-600">
            Find the 3-letter IATA codes for major airports worldwide. Use these codes when searching for flights.
          </p>
        </div>

        <AirportCodesList />
      </div>
    </div>
  )
}
