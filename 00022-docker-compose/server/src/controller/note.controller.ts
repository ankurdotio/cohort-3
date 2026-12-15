import type { Request, Response } from "express"
import { isObjectIdOrHexString } from "mongoose"
import NoteDAO from "../DAO/note.dao.js"
import type { NoteFields } from "../models/note.model.js"
import sendResponse from "../utils/response.utils.js"

type NoteRequest = Request<{ id: string }>

function readNoteFields(body: unknown): Partial<NoteFields> | null {
    if (typeof body !== "object" || body === null || Array.isArray(body)) {
        return null
    }

    const fields: Partial<NoteFields> = {}
    for (const [key, value] of Object.entries(body)) {
        if ((key !== "title" && key !== "content") || typeof value !== "string" || !value.trim()) {
            return null
        }
        fields[key] = value.trim()
    }
    return fields
}

export async function createNote(req: Request, res: Response) {
    const fields = readNoteFields(req.body)
    if (!fields || fields.title === undefined || fields.content === undefined) {
        return sendResponse(res, 400, "Provide a non-empty title and content and no other fields")
    }

    const note = await NoteDAO.create({ title: fields.title, content: fields.content })
    sendResponse(res, 201, "Note created", note)
}

export async function listNotes(_req: Request, res: Response) {
    const notes = await NoteDAO.list()
    sendResponse(res, 200, "Notes retrieved", notes)
}

export async function getNote(req: NoteRequest, res: Response) {
    const { id } = req.params
    if (!isObjectIdOrHexString(id)) {
        return sendResponse(res, 400, "Invalid note ID")
    }

    const note = await NoteDAO.findById(id)
    if (!note) {
        return sendResponse(res, 404, "Note not found")
    }
    sendResponse(res, 200, "Note retrieved", note)
}

export async function updateNote(req: NoteRequest, res: Response) {
    const { id } = req.params
    if (!isObjectIdOrHexString(id)) {
        return sendResponse(res, 400, "Invalid note ID")
    }

    const fields = readNoteFields(req.body)
    if (!fields || (fields.title === undefined && fields.content === undefined)) {
        return sendResponse(res, 400, "Provide a non-empty title or content and no other fields")
    }

    const note = await NoteDAO.update(id, fields)
    if (!note) {
        return sendResponse(res, 404, "Note not found")
    }
    sendResponse(res, 200, "Note updated", note)
}

export async function deleteNote(req: NoteRequest, res: Response) {
    const { id } = req.params
    if (!isObjectIdOrHexString(id)) {
        return sendResponse(res, 400, "Invalid note ID")
    }

    const deleted = await NoteDAO.delete(id)
    if (!deleted) {
        return sendResponse(res, 404, "Note not found")
    }
    sendResponse(res, 200, "Note deleted")
}
