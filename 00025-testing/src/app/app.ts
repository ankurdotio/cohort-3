import express from "express";
import type { Request, Response } from "express";
import { Note } from "../model/notes.model.js"
import type { INote } from "../types/notes.type.js";


const app = express();


app.use(express.json());


app.post("/api/notes", async (req: Request<{}, {}, INote>, res: Response) => {

    const { title, content } = req.body;

    if (!content) {
        res.status(400).json({ error: "Content is required" });
        return;
    }

    if (!title) {
        res.status(400).json({ error: "title is required" });
        return;
    }   

    const note = await Note.create({ title, content });

    res.status(201).json({ message: "Note created successfully", data: {
        id: note._id,
        title: note.title,
        content: note.content
    } });
})


app.get("/api/notes",async (req: Request, res: Response) => {
    const notes = await Note.find();
    res.status(200).json({ message: "Notes retrieved successfully", data: notes });
})

export default app;