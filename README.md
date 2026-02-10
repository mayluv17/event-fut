# Event Backend API

Backend API for managing events and collecting date votes.

## Stack

- Node.js + TypeScript
- Express 5
- Prisma ORM (PostgreSQL)
- Zod validation
- Jest + Supertest

## Requirements

- Node.js 18+
- pnpm
- PostgreSQL

## Setup

1. Install dependencies:

```bash
pnpm install
```

2. Create `.env` in the project root:

```env
DATABASE_URL="postgresql://USER:PASSWORD@HOST:PORT/DATABASE?schema=public"
HTTP_PORT=3000
NODE_ENV=development
```

3. Generate Prisma client and push schema:

```bash
pnpm db:push
```

4. Run development server:

```bash
pnpm dev
```

Server runs at `http://localhost:3000`.

## Scripts

- `pnpm dev` - Run server in watch mode (`tsx watch`).
- `pnpm build` - Compile TypeScript to `dist/`.
- `pnpm start` - Run compiled server from `dist/server.js`.
- `pnpm test` - Run unit/integration tests once.
- `pnpm test:watch` - Run tests in watch mode.
- `pnpm db:push` - Generate Prisma client and push DB schema.

## API Base URL

`http://localhost:3000/api/v1`

## Endpoints

### 1. Create event

`POST /event`

Body:

```json
{
  "name": "Team Offsite",
  "description": "Pick a date",
  "dates": ["2026-03-01", "2026-03-02"]
}
```

Notes:

- `name` is required.
- `dates` must be a non-empty array of ISO date strings (`YYYY-MM-DD`).
- Prevents creating an active event with the same `name` and overlapping dates.

Success response:

```json
{
  "id": "evt12345"
}
```

Validation error response (`400`):

```json
{
  "success": false,
  "errors": {
    "name": "Name is required"
  }
}
```

### 2. Get events list

`GET /event/list?page=1&limit=25&search=offsite`

Notes:

- `page` minimum is `1`.
- `limit` is clamped between `25` and `100`.
- `search` filters by event `name` or `description` (case-insensitive).

Success response:

```json
{
  "events": [
    {
      "id": "evt12345",
      "name": "Team Offsite",
      "description": "Pick a date",
      "status": "ACTIVE",
      "createdAt": "2026-02-10T12:00:00.000Z"
    }
  ],
  "meta": {
    "isFirstPage": true,
    "isLastPage": false,
    "currentPage": 1,
    "previousPage": null,
    "nextPage": 2,
    "pageCount": 3,
    "totalCount": 60,
    "numberStarts": 1
  }
}
```

### 3. Get event by id

`GET /event/:id`

Success response:

```json
{
  "id": "evt12345",
  "name": "Team Offsite",
  "description": "Pick a date",
  "dates": ["2026-03-01", "2026-03-02"],
  "votes": [
    {
      "date": "2026-03-01",
      "people": ["Ibrahim"]
    }
  ],
  "status": "ACTIVE",
  "createdAt": "2026-02-10T12:00:00.000Z"
}
```

Not found response (`404`):

```json
{
  "message": "Event not found"
}
```

### 4. Vote on event dates

`POST /event/:id/vote`

Body:

```json
{
  "name": "Ibrahim",
  "votes": ["2026-03-01"]
}
```

Notes:

- `name` is required.
- `votes` must be a non-empty array of ISO date strings.
- Vote dates must exist in the event dates.
- Duplicate vote entries for same `eventId + name + date` are ignored.

Success response returns the updated event with grouped votes.

### 5. Get vote results

`GET /event/:id/results`

Success response:

```json
{
  "id": "evt12345",
  "name": "Team Offsite",
  "description": "Pick a date",
  "suitableDates": [
    {
      "date": "2026-03-01",
      "people": ["Ibrahim"]
    }
  ],
  "status": "ACTIVE",
  "createdAt": "2026-02-10T12:00:00.000Z"
}
```

### 6. Cancel event

`PATCH /event/:id`

Notes:

- Only `ACTIVE` events can be cancelled.

Success response:

```json
{
  "message": "Event cancelled successfully"
}
```

### 7. Delete event (soft delete)

`DELETE /event/:id`

Notes:

- Soft delete only (`status` becomes `DELETED`).
- Only `ACTIVE` events can be deleted.

Success response:

```json
{
  "message": "Event deleted successfully"
}
```

## Status values

Event status enum:

- `ACTIVE`
- `CANCELLED`
- `DELETED`

## Project structure

```text
prisma/
  schema/
src/
  __test__/
  lib/
  middleware/
  routes/
  v1/
    controllers/
    services/
  zod-schemas/
  app.ts
  server.ts
```

## Notes

- Requests currently pass through `authRequest` middleware, but auth logic is not implemented yet.
- API errors return a JSON shape:

```json
{
  "message": "..."
}
```
