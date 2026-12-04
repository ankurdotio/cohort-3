import { Router } from "express"
import { createNoteController } from "../controller/notes.controller.js"


const router = Router()

/**
 * POST /api/notes
 * req.body: { title: string, content: string }
 */
router.post('/', createNoteController)

export default router