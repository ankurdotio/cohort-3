import dotenv from "dotenv"

dotenv.config()


function requireEnv(variable: string): string {

    if (!process.env[variable]) {
        throw new Error(`Environment variable ${variable} is required`)
    }

    return process.env[variable] as string
}


export default Object.freeze({
    MONGO_URI: requireEnv("MONGO_URI")
})