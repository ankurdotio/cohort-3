import { Router } from "express"
import type { ErrorRequestHandler } from "express"
import { createNote, deleteNote, getNote, listNotes, updateNote } from "../controller/note.controller.js"
import sendResponse from "../utils/response.utils.js"

const notesRouter = Router()

notesRouter.route("/")
    .get(listNotes)
    .post(createNote)

notesRouter.route("/:id")
    .get(getNote)
    .patch(updateNote)
    .delete(deleteNote)

const handleNotesError: ErrorRequestHandler = (error: unknown, _req, res, next) => {
    if (res.headersSent) {
        return next(error)
    }
    console.error("Notes API error:", error)
    sendResponse(res, 500, "Notes request failed")
}

notesRouter.use(handleNotesError)

export default notesRouter
