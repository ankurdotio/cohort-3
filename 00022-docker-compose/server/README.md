# Notes API

With Docker Compose running, the base URL is `http://localhost:8080/api/notes`.

| Method | Path | Request body | Success |
| --- | --- | --- | --- |
| `POST` | `/api/notes` | `{"title":"Shopping","content":"Buy milk"}` | `201`, created note |
| `GET` | `/api/notes` | — | `200`, newest notes first |
| `GET` | `/api/notes/:id` | — | `200`, matching note |
| `PATCH` | `/api/notes/:id` | `{"content":"Buy milk and eggs"}` | `200`, updated note |
| `DELETE` | `/api/notes/:id` | — | `200`, deletion confirmation |

Send request bodies as `application/json`. On create, both fields are required;
on update, send one or both. Values must be non-empty strings and are trimmed.
Other fields are not accepted. Use the note's `_id` in item URLs. Invalid IDs
or fields return `400`; valid IDs that do not match a note return `404`.
Responses include a `message` and, for reads, creates, and updates, a `data` value.

From `server/`, run `node --import tsx --test test/notes.test.mjs` with MongoDB
running locally on port 27017, or set `TEST_MONGO_URL` to a test server.
The test creates and removes a uniquely named database.
