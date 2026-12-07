import dotenv from "dotenv"
dotenv.config()


function requireEnv(variableName: string): string | never {
    if (!process.env[variableName]) {
        throw new Error(`Environment variable ${variableName} is required`)
    }
    return process.env[variableName]
}


interface Env {
    MONGO_URI: string
}

const ENV: Readonly<Env> = {
    MONGO_URI: requireEnv("MONGO_URI")
}

export default ENV