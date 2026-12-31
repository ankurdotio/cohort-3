import request from "supertest";
import app from "../src/app/app.js"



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
