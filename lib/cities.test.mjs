import assert from "node:assert/strict"
import { afterEach, test } from "node:test"

import {
  createCity,
  deleteCity,
  getCities,
  getCity,
  updateCity,
} from "./cities.ts"

const originalFetch = globalThis.fetch

afterEach(() => {
  globalThis.fetch = originalFetch
})

test("getCities returns the city list from the API", async () => {
  const cities = [{ cityId: "1", name: "Toronto" }]
  globalThis.fetch = async (url) => {
    assert.equal(url, "/api/cities")
    return Response.json(cities)
  }

  assert.deepEqual(await getCities(), cities)
})

test("getCities rejects unsuccessful API responses", async () => {
  globalThis.fetch = async () => new Response(null, { status: 500 })

  await assert.rejects(getCities(), /Failed to fetch cities/)
})

test("getCity returns null when the city does not exist", async () => {
  globalThis.fetch = async () => new Response(null, { status: 404 })

  assert.equal(await getCity("missing"), null)
})

test("getCity encodes the city ID in its API request", async () => {
  const city = { cityId: "north/east", name: "North East" }
  globalThis.fetch = async (url) => {
    assert.equal(url, "/api/cities/north%2Feast")
    return Response.json(city)
  }

  assert.deepEqual(await getCity("north/east"), city)
})

const cityValues = {
  cityId: "north/east",
  name: "North East",
  population: 1200,
  capital: false,
  area: 25.5,
  country: "Canada",
}

test("createCity posts city values without parsing an empty response", async () => {
  globalThis.fetch = async (url, options) => {
    assert.equal(url, "/api/cities")
    assert.equal(options.method, "POST")
    assert.equal(options.headers["Content-Type"], "application/json")
    assert.deepEqual(JSON.parse(options.body), cityValues)
    return new Response(null, { status: 201 })
  }

  await assert.doesNotReject(createCity(cityValues))
})

test("createCity rejects unsuccessful API responses", async () => {
  globalThis.fetch = async () => new Response(null, { status: 500 })

  await assert.rejects(createCity(cityValues), /Failed to create city/)
})

test("updateCity keeps the route ID in the PUT body", async () => {
  globalThis.fetch = async (url, options) => {
    assert.equal(url, "/api/cities/route%2Fid")
    assert.equal(options.method, "PUT")
    assert.deepEqual(JSON.parse(options.body), {
      ...cityValues,
      cityId: "route/id",
    })
    return new Response(null, { status: 204 })
  }

  await assert.doesNotReject(updateCity("route/id", cityValues))
})

test("updateCity rejects unsuccessful API responses", async () => {
  globalThis.fetch = async () => new Response(null, { status: 500 })

  await assert.rejects(updateCity("1", cityValues), /Failed to update city/)
})

test("deleteCity sends DELETE to the encoded city URL", async () => {
  globalThis.fetch = async (url, options) => {
    assert.equal(url, "/api/cities/north%2Feast")
    assert.equal(options.method, "DELETE")
    return new Response(null, { status: 204 })
  }

  await assert.doesNotReject(deleteCity("north/east"))
})

test("deleteCity rejects unsuccessful API responses", async () => {
  globalThis.fetch = async () => new Response(null, { status: 500 })

  await assert.rejects(deleteCity("1"), /Failed to delete city/)
})
