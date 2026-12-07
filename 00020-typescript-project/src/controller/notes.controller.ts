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

export async function getNoteController(req: Request<{ id: string }, {}, {}>, res: Response) {
    const { id } = req.params

    const note = await NoteDao.getNoteById(id)

    if(!note){
        sendResponse(res, 404, "Note not found")
        return
    }

    sendResponse(res, 200, "Note retrieved successfully", note)
}