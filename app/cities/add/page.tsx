"use client"

import { useMutation, useQueryClient } from "@tanstack/react-query"
import Link from "next/link"
import { useRouter } from "next/navigation"

import { CityForm } from "@/components/city-form"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { createCity } from "@/lib/cities"
import type { CityFormValues } from "@/lib/city-schema"

export default function AddCityPage() {
  const queryClient = useQueryClient()
  const router = useRouter()
  const createMutation = useMutation({ mutationFn: createCity })

  return (
    <>
      <h1 className="my-4 text-3xl font-bold text-blue-500">Add a City</h1>
      <section className="max-w-xl space-y-4">
        <Card className="p-6">
          <CityForm
            showCityId
            submitLabel="Create City"
            onSubmit={async (values: CityFormValues) => {
              await createMutation.mutateAsync(values)
              await queryClient.invalidateQueries({ queryKey: ["cities"] })
              router.push("/cities")
            }}
          />
        </Card>
        <Link href="/cities">
          <Button variant="outline">Back to Cities</Button>
        </Link>
      </section>
    </>
  )
}
