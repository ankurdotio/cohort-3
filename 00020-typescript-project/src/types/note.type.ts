import { noteSchema } from "../models/notes.model.js"
import type { InferSchemaType, HydratedDocument } from "mongoose"



export type Note = InferSchemaType<typeof noteSchema>
export type NoteDocument = HydratedDocument<Note>