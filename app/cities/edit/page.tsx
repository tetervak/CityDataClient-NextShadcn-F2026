"use client"

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import Link from "next/link"
import { useRouter, useSearchParams } from "next/navigation"
import { Suspense } from "react"

import { CityForm } from "@/components/city-form"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { getCity, updateCity } from "@/lib/cities"
import type { CityFormValues } from "@/lib/city-schema"

function EditCityForm() {
  const searchParams = useSearchParams()
  const cityId = searchParams.get("cityId")
  const queryClient = useQueryClient()
  const router = useRouter()
  const updateMutation = useMutation({
    mutationFn: (values: CityFormValues) => updateCity(cityId!, values),
  })
  const {
    data: city,
    error,
    isError,
    isPending,
    isSuccess,
    refetch,
  } = useQuery({
    queryKey: ["city", cityId],
    queryFn: () => getCity(cityId!),
    enabled: Boolean(cityId),
  })

  const backLink = cityId ? `/cities/${encodeURIComponent(cityId)}` : "/cities"

  return (
    <>
      <h1 className="my-4 text-3xl font-bold text-blue-500">Edit City</h1>
      <section className="max-w-xl space-y-4">
        {!cityId && (
          <p role="alert" className="text-red-500 italic">
            Choose a city from its details page to edit it.
          </p>
        )}
        {cityId && isPending && (
          <p role="status" className="text-green-500 italic">
            Loading city...
          </p>
        )}
        {cityId && isError && (
          <div role="alert">
            <p className="text-red-500 italic">Error: {error.message}</p>
            <Button className="mt-2" onClick={() => void refetch()}>
              Retry
            </Button>
          </div>
        )}
        {cityId && isSuccess && city === null && (
          <p role="status" className="text-red-500 italic">
            City not found.
          </p>
        )}
        {cityId && isSuccess && city && (
          <Card className="p-6">
            <CityForm
              key={city.cityId}
              initialValues={{
                cityId: city.cityId,
                name: city.name,
                population: city.population,
                capital: city.capital,
                area: city.area,
                country: city.country,
              }}
              submitLabel="Save Changes"
              onSubmit={async (values: CityFormValues) => {
                await updateMutation.mutateAsync(values)
                await Promise.all([
                  queryClient.invalidateQueries({ queryKey: ["cities"] }),
                  queryClient.invalidateQueries({ queryKey: ["city", cityId] }),
                ])
                router.push(backLink)
              }}
            />
          </Card>
        )}
        <Link href={backLink}>
          <Button variant="outline">
            {cityId ? "Back to City" : "Back to Cities"}
          </Button>
        </Link>
      </section>
    </>
  )
}

export default function EditCityPage() {
  return (
    <Suspense fallback={<p role="status">Loading edit form...</p>}>
      <EditCityForm />
    </Suspense>
  )
}
