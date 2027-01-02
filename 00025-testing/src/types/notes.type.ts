import type {HydratedDocument,InferSchemaType} from "mongoose"
import { NoteSchema } from "../model/notes.model.js"

export type INote = InferSchemaType<typeof NoteSchema>
export type INoteDocument = HydratedDocument<INote>