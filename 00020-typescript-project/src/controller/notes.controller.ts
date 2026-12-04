import type { Request, Response, NextFunction } from "express"
import type { Note } from "../types/note.type.js"
import NoteDao from "../dao/note.dao.js"
import sendResponse from "../utils/response.utils.js"


export async function createNoteController(req: Request<{}, {}, Note>, res: Response) {

    const { title, content } = req.body

    const newNote = await NoteDao.createNote({ title, content })

    sendResponse(res, 201, "Note created successfully", newNote)

    return
}