# Next.js template

This is a Next.js template with shadcn/ui.

## Adding components

To add components to your app, run the following command:

```bash
npx shadcn@latest add button
```

This will place the ui components in the `components` directory.

## Using components

To use the components in your app, import them as follows:

```tsx
import { Button } from "@/components/ui/button"
```

## Running the app

The city pages fetch data in the browser through the same-origin `/api/cities`
path. Next.js proxies those requests to the backend at `http://localhost:8080`
by default. Set `CITY_API_URL` to another backend base URL before starting
Next.js if the API is running elsewhere.

Run the app with `npm run dev` and run the client tests with `npm test`.

## City forms and API contract

The city list links to the create form at `/cities/add`. Each city details page
links to the edit form at `/cities/edit?cityId=:cityId` and includes a
confirmed-delete action. React Hook Form manages field state, Zod validates
the values, and the inputs and buttons use shadcn/ui components. Successful
mutations invalidate the TanStack Query city list and details queries.

The backend is expected to expose these JSON endpoints:

- `GET /api/cities` returns an array of cities.
- `GET /api/cities/:cityId` returns a city, or `404` if it does not exist.
- `POST /api/cities` accepts `cityId`, `name`, `population`, `capital`,
  `area`, and `country`.
- `PUT /api/cities/:cityId` accepts those same fields; the URL's `cityId` is
  authoritative.
- `DELETE /api/cities/:cityId` removes the city.

City records use a string `cityId`, string `name` and `country`, numeric
`population` and `area`, and boolean `capital`. Mutation responses may be empty;
the client uses GET requests to refresh the cached data after successful writes.
