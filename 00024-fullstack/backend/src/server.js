import express from "express"

const app = express()
const PORT = 3000


app.get("/api/health", (req, res) => {
    res.status(200).json({ status: "ok" })
})

app.use(express.json())
app.use(express.static("dist"))

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`)
})