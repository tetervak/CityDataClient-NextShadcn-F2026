import type { City } from "@/types/city"
import type { CityFormValues } from "@/lib/city-schema"

const API_URL = "/api/cities"

export async function getCities(): Promise<City[]> {
  const response = await fetch(API_URL, {
    cache: "no-store",
  })

  if (!response.ok) {
    throw new Error("Failed to fetch cities")
  }

  return response.json()
}

export async function getCity(id: string): Promise<City | null> {
  const response = await fetch(`${API_URL}/${encodeURIComponent(id)}`, {
    cache: "no-store",
  })

  if (response.status === 404) {
    return null
  }

  if (!response.ok) {
    throw new Error("Failed to fetch city")
  }

  return response.json()
}

async function mutateCity(
  url: string,
  method: "POST" | "PUT" | "DELETE",
  city?: City | CityFormValues
): Promise<void> {
  const response = await fetch(url, {
    method,
    ...(city && {
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(city),
    }),
  })

  if (!response.ok) {
    const action =
      method === "POST" ? "create" : method === "PUT" ? "update" : "delete"
    throw new Error(`Failed to ${action} city`)
  }
}

export function createCity(city: CityFormValues): Promise<void> {
  return mutateCity("/api/cities", "POST", city)
}

export function updateCity(id: string, city: CityFormValues): Promise<void> {
  return mutateCity(`/api/cities/${encodeURIComponent(id)}`, "PUT", {
    ...city,
    cityId: id,
  })
}

export function deleteCity(id: string): Promise<void> {
  return mutateCity(`/api/cities/${encodeURIComponent(id)}`, "DELETE")
}
