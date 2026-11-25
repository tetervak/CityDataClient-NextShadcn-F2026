import assert from "node:assert/strict"
import test from "node:test"

import { citySchema } from "./city-schema.ts"

const validCity = {
  cityId: "ottawa",
  name: "Ottawa",
  population: 1000000,
  capital: true,
  area: 2790.3,
  country: "Canada",
}

test("citySchema accepts city values and trims text fields", () => {
  const result = citySchema.safeParse({
    ...validCity,
    cityId: " ottawa ",
    name: " Ottawa ",
    country: " Canada ",
  })

  assert.equal(result.success, true)
  if (result.success) {
    assert.equal(result.data.cityId, "ottawa")
    assert.equal(result.data.name, "Ottawa")
    assert.equal(result.data.country, "Canada")
  }
})

test("citySchema rejects empty text and invalid numeric values", () => {
  const cityWithoutId = { ...validCity }
  delete cityWithoutId.cityId
  for (const invalidCity of [
    { ...validCity, cityId: " " },
    cityWithoutId,
    { ...validCity, name: " " },
    { ...validCity, country: " " },
    { ...validCity, population: Number.NaN },
    { ...validCity, area: Number.NaN },
    { ...validCity, population: -1 },
    { ...validCity, area: -1 },
    { ...validCity, population: 1.5 },
  ]) {
    assert.equal(citySchema.safeParse(invalidCity).success, false)
  }
})
