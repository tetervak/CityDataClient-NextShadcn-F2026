"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import { useState } from "react"
import { Controller, useForm } from "react-hook-form"

import { Button } from "@/components/ui/button"
import { Field, FieldError, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { citySchema, type CityFormValues } from "@/lib/city-schema"

interface CityFormProps {
  initialValues?: CityFormValues
  showCityId?: boolean
  submitLabel: string
  onSubmit: (values: CityFormValues) => Promise<void>
}

const emptyValues: CityFormValues = {
  cityId: "",
  name: "",
  population: 0,
  capital: false,
  area: 0,
  country: "",
}

export function CityForm({
  initialValues = emptyValues,
  showCityId = false,
  submitLabel,
  onSubmit,
}: CityFormProps) {
  const [submitError, setSubmitError] = useState<string | null>(null)
  const {
    control,
    handleSubmit,
    formState: { isSubmitting },
  } = useForm<CityFormValues>({
    resolver: zodResolver(citySchema),
    defaultValues: initialValues,
  })

  const submit = handleSubmit(async (values) => {
    setSubmitError(null)
    try {
      await onSubmit(values)
    } catch (error) {
      setSubmitError(
        error instanceof Error ? error.message : "Unable to save the city."
      )
    }
  })

  return (
    <form className="space-y-4" noValidate onSubmit={submit}>
      {showCityId && (
        <Controller
          name="cityId"
          control={control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor="cityId">City ID</FieldLabel>
              <Input
                {...field}
                id="cityId"
                aria-invalid={fieldState.invalid}
                aria-describedby={fieldState.error ? "cityId-error" : undefined}
              />
              <FieldError
                id="cityId-error"
                errors={fieldState.error ? [fieldState.error] : undefined}
              />
            </Field>
          )}
        />
      )}

      <Controller
        name="name"
        control={control}
        render={({ field, fieldState }) => (
          <Field data-invalid={fieldState.invalid}>
            <FieldLabel htmlFor="name">City name</FieldLabel>
            <Input
              {...field}
              id="name"
              autoComplete="address-level2"
              aria-invalid={fieldState.invalid}
              aria-describedby={fieldState.error ? "name-error" : undefined}
            />
            <FieldError
              id="name-error"
              errors={fieldState.error ? [fieldState.error] : undefined}
            />
          </Field>
        )}
      />

      <Controller
        name="country"
        control={control}
        render={({ field, fieldState }) => (
          <Field data-invalid={fieldState.invalid}>
            <FieldLabel htmlFor="country">Country</FieldLabel>
            <Input
              {...field}
              id="country"
              autoComplete="country-name"
              aria-invalid={fieldState.invalid}
              aria-describedby={fieldState.error ? "country-error" : undefined}
            />
            <FieldError
              id="country-error"
              errors={fieldState.error ? [fieldState.error] : undefined}
            />
          </Field>
        )}
      />

      <Controller
        name="population"
        control={control}
        render={({ field, fieldState }) => (
          <Field data-invalid={fieldState.invalid}>
            <FieldLabel htmlFor="population">Population</FieldLabel>
            <Input
              id="population"
              type="number"
              min="0"
              step="1"
              name={field.name}
              ref={field.ref}
              onBlur={field.onBlur}
              value={Number.isNaN(field.value) ? "" : field.value}
              onChange={(event) =>
                field.onChange(
                  event.target.value === ""
                    ? Number.NaN
                    : event.target.valueAsNumber
                )
              }
              aria-invalid={fieldState.invalid}
              aria-describedby={
                fieldState.error ? "population-error" : undefined
              }
            />
            <FieldError
              id="population-error"
              errors={fieldState.error ? [fieldState.error] : undefined}
            />
          </Field>
        )}
      />

      <Controller
        name="area"
        control={control}
        render={({ field, fieldState }) => (
          <Field data-invalid={fieldState.invalid}>
            <FieldLabel htmlFor="area">Area (km²)</FieldLabel>
            <Input
              id="area"
              type="number"
              min="0"
              step="any"
              name={field.name}
              ref={field.ref}
              onBlur={field.onBlur}
              value={Number.isNaN(field.value) ? "" : field.value}
              onChange={(event) =>
                field.onChange(
                  event.target.value === ""
                    ? Number.NaN
                    : event.target.valueAsNumber
                )
              }
              aria-invalid={fieldState.invalid}
              aria-describedby={fieldState.error ? "area-error" : undefined}
            />
            <FieldError
              id="area-error"
              errors={fieldState.error ? [fieldState.error] : undefined}
            />
          </Field>
        )}
      />

      <Controller
        name="capital"
        control={control}
        render={({ field, fieldState }) => (
          <Field orientation="horizontal" data-invalid={fieldState.invalid}>
            <FieldLabel htmlFor="capital">Is the capital city?</FieldLabel>
            <input
              id="capital"
              type="checkbox"
              className="size-4 accent-primary"
              name={field.name}
              ref={field.ref}
              onBlur={field.onBlur}
              checked={field.value}
              onChange={(event) => field.onChange(event.target.checked)}
              aria-invalid={fieldState.invalid}
              aria-describedby={fieldState.error ? "capital-error" : undefined}
            />
            <FieldError
              id="capital-error"
              errors={fieldState.error ? [fieldState.error] : undefined}
            />
          </Field>
        )}
      />

      {submitError && (
        <p className="text-sm text-destructive" role="alert">
          {submitError}
        </p>
      )}

      <Button type="submit" disabled={isSubmitting}>
        {isSubmitting ? "Saving..." : submitLabel}
      </Button>
    </form>
  )
}
