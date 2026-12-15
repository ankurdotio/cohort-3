import Note from "../models/note.model.js"
import type { NoteFields } from "../models/note.model.js"

export default class NoteDAO {
    static create(fields: NoteFields) {
        return Note.create(fields)
    }

    static list() {
        return Note.find().sort({ createdAt: -1, _id: -1 }).exec()
    }

    static findById(id: string) {
        return Note.findById(id).exec()
    }

    static update(id: string, fields: Partial<NoteFields>) {
        return Note.findByIdAndUpdate(id, { $set: fields }, {
            returnDocument: "after",
            runValidators: true,
        }).exec()
    }

    static async delete(id: string) {
        const result = await Note.deleteOne({ _id: id }).exec()
        return result.deletedCount === 1
    }
}
