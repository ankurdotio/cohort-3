import { Redis } from "ioredis"
import ENV from "./env.js"

const redis = new Redis(ENV.REDIS_URL)

redis.once("connect", () => {
    console.log("Connected to Redis successfully")
})

redis.on("connecting", () => {
    console.log("Connecting to Redis...")
})

redis.on("error", (err) => {
    console.log("Redis error:", err)
})

export default redis