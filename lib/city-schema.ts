import { z } from "zod"

export const citySchema = z.object({
  cityId: z.string().trim().min(1, "City ID is required."),
  name: z.string().trim().min(1, "City name is required."),
  population: z
    .number({ error: "Population must be a number." })
    .int("Population must be a whole number.")
    .min(0, "Population must be zero or greater."),
  capital: z.boolean(),
  area: z
    .number({ error: "Area must be a number." })
    .min(0, "Area must be zero or greater."),
  country: z.string().trim().min(1, "Country is required."),
})

export type CityFormValues = z.infer<typeof citySchema>
