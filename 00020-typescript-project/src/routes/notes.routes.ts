import { Router } from "express"
import { createNoteController } from "../controller/notes.controller.js"
import { asyncHandler } from "../utils/error.utils.js"


const router = Router()

/**
 * POST /api/notes
 * req.body: { title: string, content: string }
 */
router.post('/', asyncHandler(createNoteController))

export default router