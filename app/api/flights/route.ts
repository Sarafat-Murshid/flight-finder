import { type NextRequest, NextResponse } from "next/server"

const AMADEUS_API_KEY = "Zlxq282dHtYyGOMeqk9Ka2Nge2VlleyN"
const AMADEUS_API_SECRET = "0aoT1kUylFGyBUih"

// Get access token from Amadeus
async function getAccessToken() {
  const response = await fetch("https://test.api.amadeus.com/v1/security/oauth2/token", {
    method: "POST",
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body: new URLSearchParams({
      grant_type: "client_credentials",
      client_id: AMADEUS_API_KEY,
      client_secret: AMADEUS_API_SECRET,
    }),
  })

  if (!response.ok) {
    throw new Error("Failed to get access token")
  }

  const data = await response.json()
  return data.access_token
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { origin, destination, departureDate, returnDate, passengers, tripType } = body

    // Get access token
    const accessToken = await getAccessToken()

    // Build search parameters
    const searchParams = new URLSearchParams({
      originLocationCode: origin,
      destinationLocationCode: destination,
      departureDate: departureDate,
      adults: passengers.toString(),
      max: "10", // Limit results
    })

    if (tripType === "round-trip" && returnDate) {
      searchParams.append("returnDate", returnDate)
    }

    // Search for flight offers
    const flightResponse = await fetch(`https://test.api.amadeus.com/v2/shopping/flight-offers?${searchParams}`, {
      headers: {
        Authorization: `Bearer ${accessToken}`,
        "Content-Type": "application/json",
      },
    })

    if (!flightResponse.ok) {
      const errorData = await flightResponse.json()
      console.error("Amadeus API Error:", errorData)
      throw new Error(`Flight search failed: ${flightResponse.status}`)
    }

    const flightData = await flightResponse.json()

    // Transform the data to match our frontend format
    const transformedFlights =
      flightData.data?.map((offer: any) => {
        const outbound = offer.itineraries[0]
        const inbound = offer.itineraries[1] // For round trips

        const outboundSegments = outbound.segments
        const firstSegment = outboundSegments[0]
        const lastSegment = outboundSegments[outboundSegments.length - 1]

        return {
          id: offer.id,
          airline: firstSegment.carrierCode,
          flightNumber: `${firstSegment.carrierCode}${firstSegment.number}`,
          departure: {
            time: new Date(firstSegment.departure.at).toLocaleTimeString("en-US", {
              hour: "2-digit",
              minute: "2-digit",
            }),
            airport: firstSegment.departure.iataCode,
          },
          arrival: {
            time: new Date(lastSegment.arrival.at).toLocaleTimeString("en-US", {
              hour: "2-digit",
              minute: "2-digit",
            }),
            airport: lastSegment.arrival.iataCode,
          },
          duration: outbound.duration.replace("PT", "").toLowerCase(),
          stops: outboundSegments.length - 1,
          price: Number.parseFloat(offer.price.total),
          currency: offer.price.currency,
          // Add return flight info if available
          returnFlight: inbound
            ? {
                departure: {
                  time: new Date(inbound.segments[0].departure.at).toLocaleTimeString("en-US", {
                    hour: "2-digit",
                    minute: "2-digit",
                  }),
                  airport: inbound.segments[0].departure.iataCode,
                },
                arrival: {
                  time: new Date(inbound.segments[inbound.segments.length - 1].arrival.at).toLocaleTimeString("en-US", {
                    hour: "2-digit",
                    minute: "2-digit",
                  }),
                  airport: inbound.segments[inbound.segments.length - 1].arrival.iataCode,
                },
                duration: inbound.duration.replace("PT", "").toLowerCase(),
                stops: inbound.segments.length - 1,
              }
            : null,
        }
      }) || []

    return NextResponse.json({
      success: true,
      flights: transformedFlights,
      meta: {
        count: transformedFlights.length,
        currency: flightData.data?.[0]?.price?.currency || "USD",
      },
    })
  } catch (error) {
    console.error("Flight search error:", error)
    return NextResponse.json(
      {
        success: false,
        error: error instanceof Error ? error.message : "Unknown error occurred",
        flights: [],
      },
      { status: 500 },
    )
  }
}
