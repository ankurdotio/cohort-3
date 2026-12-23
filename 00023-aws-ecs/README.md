# Notes API

An Express and TypeScript API that stores notes in MongoDB via Mongoose. Morgan sends HTTP request logs to Winston.

## Run locally

Start MongoDB, then copy [`.env.example`](./.env.example) to `.env` and run:

```sh
cp .env.example .env
npm ci
npm run build
npm start
```

Use `npm run dev` for watch mode. `PORT`, `MONGO_URL`, and `LOG_LEVEL` are required and validated at startup. Existing environment variables take precedence over `.env`, so deployments can inject them without a file. Set `LOG_LEVEL=http` to include request logs, or `debug` for more verbose logging.

## Endpoints

| Method | Path | Request body | Success |
| --- | --- | --- | --- |
| `POST` | `/api/notes` | `{"title":"Shopping","content":"Milk"}` | `201` with the created note |
| `GET` | `/api/notes/:id` | None | `200` with the note |
| `PATCH` | `/api/notes/:id` | One or both fields, e.g. `{"content":"Eggs"}` | `200` with the updated note |
| `DELETE` | `/api/notes/:id` | None | `204` with no body |

Send JSON bodies with `Content-Type: application/json`. Notes include `_id`, `title`, `content`, `createdAt`, and `updatedAt`. Invalid IDs or bodies return `400`; a valid ID with no matching note returns `404`.

Run `npm test` with local MongoDB running, or supply `TEST_MONGO_URL` for a test MongoDB instance. The test creates and removes a uniquely named database.
