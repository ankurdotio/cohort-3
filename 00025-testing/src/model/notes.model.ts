import mongoose from "mongoose";


export const NoteSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },
    content: {
        type: String,
        required: true
    }
});

export const Note = mongoose.model("Note", NoteSchema);