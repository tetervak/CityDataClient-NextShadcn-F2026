"use client"

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import { PencilIcon, TableIcon, Trash2Icon } from "lucide-react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { use, useState } from "react"

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { deleteCity, getCity } from "@/lib/cities"

interface CityDetailsPageProps {
  params: Promise<{ id: string }>
}

export default function CityDetailsPage({ params }: CityDetailsPageProps) {
  const { id } = use(params)
  const queryClient = useQueryClient()
  const router = useRouter()
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false)
  const deleteMutation = useMutation({ mutationFn: deleteCity })
  const {
    data: city,
    error,
    isError,
    isPending,
    isSuccess,
    refetch,
  } = useQuery({
    queryKey: ["city", id],
    queryFn: () => getCity(id),
  })

  const handleDelete = async () => {
    try {
      await deleteMutation.mutateAsync(id)
    } catch {
      return
    }

    setDeleteDialogOpen(false)
    await Promise.all([
      queryClient.invalidateQueries({ queryKey: ["cities"] }),
      queryClient.invalidateQueries({ queryKey: ["city", id] }),
    ])
    router.push("/")
  }

  return (
    <>
      <h1 className="my-4 text-3xl font-bold text-blue-500">City Details</h1>
      {isPending && (
        <p role="status" className="text-green-500 italic">
          Loading city...
        </p>
      )}
      {isError && (
        <div role="alert">
          <p className="text-red-500 italic">Error: {error.message}</p>
          <Button className="mt-2" onClick={() => void refetch()}>
            Retry
          </Button>
        </div>
      )}
      {isSuccess && city === null && (
        <div>
          <p role="status" className="text-red-500 italic">
            City not found.
          </p>
          <Link href="/">
            <Button className="mt-4">
              <TableIcon />
              List Cities
            </Button>
          </Link>
        </div>
      )}
      {isSuccess && city && (
        <>
          <Card className="max-w-md p-6">
            <CardHeader>
              <CardTitle className="text-3xl text-orange-500">
                {city.name}
              </CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col gap-4">
              <p>
                <span className="text-xl font-bold">Country:</span>
                <span className="ml-2 text-xl text-indigo-500 italic">
                  {city.country}
                </span>
              </p>
              <p>
                <span className="text-xl font-bold">Population:</span>
                <span className="ml-2 text-xl text-indigo-500 italic">
                  {city.population.toLocaleString()}
                </span>
              </p>
              <p>
                <span className="text-xl font-bold">Area:</span>
                <span className="ml-2 text-xl text-indigo-500 italic">
                  {city.area.toLocaleString()}
                </span>
              </p>
              <p>
                <span className="text-xl font-bold">Capital:</span>
                <span className="ml-2 text-xl text-indigo-500 italic">
                  {city.capital ? "Yes" : "No"}
                </span>
              </p>
            </CardContent>
          </Card>

          <div className="mt-8 flex items-center gap-3">
            <Link
              href={`/cities/edit?cityId=${encodeURIComponent(city.cityId)}`}
            >
              <Button>
                <PencilIcon aria-hidden="true" />
                Edit City
              </Button>
            </Link>
            <AlertDialog
              open={deleteDialogOpen}
              onOpenChange={(open) => {
                if (!deleteMutation.isPending) {
                  setDeleteDialogOpen(open)
                }
              }}
            >
              <AlertDialogTrigger
                render={
                  <Button
                    variant="destructive"
                    disabled={deleteMutation.isPending}
                  />
                }
              >
                <Trash2Icon aria-hidden="true" />
                Delete City
              </AlertDialogTrigger>
              <AlertDialogContent>
                <AlertDialogHeader>
                  <AlertDialogTitle>Delete {city.name}?</AlertDialogTitle>
                  <AlertDialogDescription>
                    This action cannot be undone. The city will be permanently
                    removed.
                  </AlertDialogDescription>
                </AlertDialogHeader>
                {deleteMutation.error && (
                  <p className="text-sm text-destructive" role="alert">
                    {deleteMutation.error.message}
                  </p>
                )}
                <AlertDialogFooter>
                  <AlertDialogCancel disabled={deleteMutation.isPending}>
                    Cancel
                  </AlertDialogCancel>
                  <AlertDialogAction
                    variant="destructive"
                    disabled={deleteMutation.isPending}
                    onClick={() => void handleDelete()}
                  >
                    {deleteMutation.isPending ? "Deleting..." : "Delete City"}
                  </AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
          </div>

          <Link href="/">
            <Button className="mt-4">
              <TableIcon />
              List Cities
            </Button>
          </Link>
        </>
      )}
    </>
  )
}
