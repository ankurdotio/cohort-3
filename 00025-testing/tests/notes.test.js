import request from "supertest";
import app from "../src/app/app.js"
import { MongoMemoryServer } from "mongodb-memory-server";
import os from "os";
import mongoose from "mongoose";
import { Note } from "../src/model/notes.model.js"

let mongo;

beforeAll(async () => {
    mongo = await MongoMemoryServer.create();
    await mongoose.connect(mongo.getUri(), { runtimeAdapters: { os } });
})

afterAll(async () => {
    await mongoose.disconnect();
    await mongo.stop();
})

beforeEach(async () => {
    await Note.deleteMany({});
})

afterEach(async () => { })


/**
 * POST /api/notes
 */
describe("POST /api/notes", () => {
    test("Should create a new note", async () => {
        const response = await request(app)
            .post("/api/notes")
            .send({
                title: "Test Note",
                content: "This is a test note."
            })


        expect(response.status).toBe(201);
        expect(response.body.data).toHaveProperty("id");
        expect(response.body.data.title).toBe("Test Note");
        expect(response.body.data.content).toBe("This is a test note.");
    })

    test("Should Fail to create a new note without content", async () => {

        const response = await request(app)
            .post("/api/notes")
            .send({
                title: "Test Note"
            })

        expect(response.status).toBe(400);
        expect(response.body).toHaveProperty("error");
        expect(response.body.error).toBe("Content is required");
    })

    test("Should Fail to create a new note without title", async () => {

        const response = await request(app)
            .post("/api/notes")
            .send({
                content: "This is a test note without a title."
            })

        expect(response.status).toBe(400);
        expect(response.body).toHaveProperty("error");
        expect(response.body.error).toBe("title is required");
    })
})


/**
 * GET /api/notes
 */
describe("GET /api/notes", () => {
    test("Should get all notes", async () => {

        // create two notes
        await Note.create({ title: "Note 1", content: "Content 1" });
        await Note.create({ title: "Note 2", content: "Content 2" });


        const response = await request(app)
            .get("/api/notes")
        expect(response.status).toBe(200);
        expect(response.body.message).toBe("Notes retrieved successfully");
        expect(Array.isArray(response.body.data)).toBe(true);
        expect(response.body.data.length).toBe(2);
    })

    test("Should get an empty array when no notes exist", async () => {

        const response = await request(app)
            .get("/api/notes")


        expect(response.status).toBe(200);
        expect(Array.isArray(response.body.data)).toBe(true);
        expect(response.body.data.length).toBe(0);
    })
})