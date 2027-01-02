import mongoose from "mongoose"
import ENV from "./env.js"


export default async function connectDB() {
    
    try{
        await mongoose.connect(ENV.MONGO_URI)
        console.log("Connected to MongoDB")
    }
    catch (error) {
        console.error("Failed to connect to MongoDB", error)
        process.exit(1)
    }
    
}