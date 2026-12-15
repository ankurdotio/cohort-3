import assert from "node:assert/strict"
import { randomUUID } from "node:crypto"
import { once } from "node:events"
import test from "node:test"
import mongoose from "mongoose"
import app from "../src/app/app.ts"

test("notes CRUD through the mounted Express router", async (t) => {
    const dbName = `notes_test_${randomUUID()}`
    await mongoose.connect(process.env.TEST_MONGO_URL ?? "mongodb://127.0.0.1:27017", {
        dbName,
        serverSelectionTimeoutMS: 5000,
    })
    t.after(async () => {
        try {
            await mongoose.connection.dropDatabase()
        } finally {
            await mongoose.disconnect()
        }
    })

    const server = app.listen(0, "127.0.0.1")
    await once(server, "listening")
    t.after(() => new Promise(resolve => server.close(resolve)))
    const url = `http://127.0.0.1:${server.address().port}/api/notes`

    async function request(method, path, status, body) {
        const response = await fetch(url + path, {
            method,
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(body),
        })
        assert.equal(response.status, status, `${method} ${path}`)
        return (await response.json()).data
    }

    await request("POST", "", 400, { title: "Missing content" })
    await request("GET", "/invalid", 400)
    const note = await request("POST", "", 201, { title: " Shopping ", content: "Milk" })
    assert.equal(note.title, "Shopping")
    const path = `/${note._id}`
    assert.deepEqual(await request("GET", "", 200), [note])
    await request("PATCH", path, 400, { content: " " })
    const updated = await request("PATCH", path, 200, { content: "Eggs" })
    assert.equal(updated.title, note.title)
    assert.equal(updated.content, "Eggs")
    assert.deepEqual(await request("GET", path, 200), updated)
    await request("DELETE", path, 200)
    await request("GET", path, 404)
})
