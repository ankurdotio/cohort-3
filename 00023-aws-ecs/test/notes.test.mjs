import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";
import { once } from "node:events";
import test from "node:test";
import mongoose from "mongoose";

test("notes CRUD persists changes and logs requests", async (t) => {
    const mongoUrl = process.env.TEST_MONGO_URL ?? "mongodb://127.0.0.1:27017";
    process.env.MONGO_URL = mongoUrl;
    process.env.PORT = "3000";
    process.env.LOG_LEVEL = "http";
    const { app } = await import("../dist/app.js");
    const { logger } = await import("../dist/utils/logger.js");

    await mongoose.connect(mongoUrl, {
        dbName: `notes_test_${randomUUID()}`,
        serverSelectionTimeoutMS: 5000,
    });
    t.after(async () => {
        try {
            await mongoose.connection.dropDatabase();
        } finally {
            await mongoose.disconnect();
        }
    });

    const httpLog = t.mock.method(logger, "http");
    const server = app.listen(0, "127.0.0.1");
    t.after(() => new Promise((resolve, reject) => {
        server.close((error) => error ? reject(error) : resolve());
    }));
    await once(server, "listening");
    const url = `http://127.0.0.1:${server.address().port}/api/notes`;

    async function request(method, path, status, body) {
        const response = await fetch(url + path, {
            method,
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(body),
        });
        assert.equal(response.status, status, `${method} ${path}`);
        return status === 204 ? response.text() : response.json();
    }

    assert.match((await request("POST", "", 400, { title: "Shopping" })).error, /title and content/);
    const note = await request("POST", "", 201, { title: " Shopping ", content: "Milk" });
    assert.equal(note.title, "Shopping");
    assert.equal(note.content, "Milk");
    assert.match(note._id, /^[a-f0-9]{24}$/);
    assert.ok(Date.parse(note.createdAt));
    const path = `/${note._id}`;

    await request("GET", "/invalid-id", 400);
    assert.deepEqual(await request("GET", path, 200), note);
    await request("PATCH", path, 400, { content: " " });
    await request("PATCH", path, 400, { $unset: { title: 1 } });
    assert.deepEqual(await request("GET", path, 200), note);

    const updated = await request("PATCH", path, 200, { content: "Eggs" });
    assert.equal(updated.title, note.title);
    assert.equal(updated.content, "Eggs");
    assert.deepEqual(await request("GET", path, 200), updated);
    assert.equal(await request("DELETE", path, 204), "");
    await request("GET", path, 404);
    await request("PATCH", path, 404, { content: "Oranges" });
    await request("DELETE", path, 404);

    const messages = httpLog.mock.calls.map(({ arguments: [message] }) => message);
    for (const prefix of ["POST /api/notes 201", `GET /api/notes${path} 404`,
        `PATCH /api/notes${path} 200`, `DELETE /api/notes${path} 204`]) {
        assert.ok(messages.some((message) => message.startsWith(`${prefix} `)), prefix);
    }
});
