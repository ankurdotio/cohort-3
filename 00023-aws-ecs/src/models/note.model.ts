import { model, Schema } from "mongoose";

export interface NoteFields {
    title: string;
    content: string;
}

const noteSchema = new Schema<NoteFields>({
    title: { type: String, required: true, trim: true },
    content: { type: String, required: true, trim: true },
}, { timestamps: true, versionKey: false });

export const Note = model("Note", noteSchema);
