import { Router } from "express";
import { isObjectIdOrHexString } from "mongoose";
import { Note } from "../models/note.model.ts";
import type { NoteFields } from "../models/note.model.ts";

export const notes = Router();

function readNoteFields(body: unknown): Partial<NoteFields> | null {
    if (typeof body !== "object" || body === null || Array.isArray(body)) {
        return null;
    }

    const fields: Partial<NoteFields> = {};
    for (const [key, value] of Object.entries(body)) {
        if ((key !== "title" && key !== "content") || typeof value !== "string" || !value.trim()) {
            return null;
        }
        fields[key] = value.trim();
    }
    return fields;
}

notes.param("id", (_req, res, next, id: string) => {
    if (!isObjectIdOrHexString(id)) {
        res.status(400).json({ error: "Invalid note ID" });
        return;
    }
    next();
});

notes.post("/", async (req, res) => {
    const fields = readNoteFields(req.body);
    if (!fields?.title || !fields.content) {
        res.status(400).json({ error: "Provide a non-empty title and content and no other fields" });
        return;
    }

    const note = await Note.create({ title: fields.title, content: fields.content });
    res.status(201).json(note);
});

notes.get("/:id", async (req, res) => {
    const note = await Note.findById(req.params.id);
    if (!note) {
        res.status(404).json({ error: "Note not found" });
        return;
    }
    res.json(note);
});

notes.patch("/:id", async (req, res) => {
    const fields = readNoteFields(req.body);
    if (!fields || (!fields.title && !fields.content)) {
        res.status(400).json({ error: "Provide a non-empty title or content and no other fields" });
        return;
    }

    const note = await Note.findByIdAndUpdate(req.params.id, { $set: fields }, {
        returnDocument: "after",
        runValidators: true,
    });
    if (!note) {
        res.status(404).json({ error: "Note not found" });
        return;
    }
    res.json(note);
});

notes.delete("/:id", async (req, res) => {
    const result = await Note.deleteOne({ _id: req.params.id });
    if (result.deletedCount === 0) {
        res.status(404).json({ error: "Note not found" });
        return;
    }
    res.status(204).end();
});
