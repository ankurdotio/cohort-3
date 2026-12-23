import { config } from "dotenv";
import winston from "winston";

const { error } = config({ quiet: true });
if (error && (!("code" in error) || error.code !== "ENOENT")) {
    throw error;
}

function requireEnv(name: "PORT" | "MONGO_URL" | "LOG_LEVEL"): string {
    const value = process.env[name]?.trim();
    if (!value) {
        throw new Error(`Environment variable ${name} is required and must not be blank`);
    }
    return value;
}

const PORT = Number(requireEnv("PORT"));
if (!Number.isInteger(PORT) || PORT < 1 || PORT > 65535) {
    throw new Error("PORT must be an integer between 1 and 65535");
}

const MONGO_URL = requireEnv("MONGO_URL");
const LOG_LEVEL = requireEnv("LOG_LEVEL");
if (!Object.hasOwn(winston.config.npm.levels, LOG_LEVEL)) {
    throw new Error("LOG_LEVEL must be a valid Winston log level");
}

export const ENV = Object.freeze({ PORT, MONGO_URL, LOG_LEVEL });
