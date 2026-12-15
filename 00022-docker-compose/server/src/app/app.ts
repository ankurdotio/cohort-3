import express from "express"
import morgan from "morgan"
import notesRouter from "../routes/note.routes.js"
import sendResponse from "../utils/response.utils.js"

const app = express()

app.use(morgan("dev"))
app.use(express.json())

app.get("/api/health", (req, res) => {
    sendResponse(res, 200, "OK")
})

app.use("/api/notes", notesRouter)

export default app