import express from "express";
import type { Request, Response } from "express";


const app = express();

type Note = { id: number; title: string; content: string }

const notes: Note[] = [];

app.use(express.json());


app.post("/api/notes", (req: Request<{}, {}, Note>, res: Response) => {

    const { title, content } = req.body;

    if(!content){
        res.status(400).json({ error: "Content is required" });
        return;
    }

    if(!title){
        res.status(400).json({ error: "title is required" });
        return;
    }

    const note: Note = {
        id: notes.length + 1,
        title,
        content
    }

    notes.push(note);

    res.status(201).json({ message: "Note created successfully", data: note });
})

export default app;