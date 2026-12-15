import ENV from "./env.js"
import mongoose from "mongoose"



export default async function () {
    try {
        await mongoose.connect(ENV.MONGO_URL)
        console.log("Connected to MongoDB successfully")
    } catch (err) {
        console.log("Failed to connect to MongoDB:", err)
        console.log("Shutting the server")
        process.exit(1)
    }
}