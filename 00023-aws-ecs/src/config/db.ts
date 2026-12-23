import mongoose from "mongoose";
import { ENV } from "./env.ts";

export async function connectDatabase(): Promise<void> {
    await mongoose.connect(ENV.MONGO_URL, { serverSelectionTimeoutMS: 5000 });
}

export async function disconnectDatabase(): Promise<void> {
    await mongoose.disconnect();
}
