import { once } from "node:events";
import { app } from "./app.ts";
import { connectDatabase, disconnectDatabase } from "./config/db.ts";
import { ENV } from "./config/env.ts";
import { logger } from "./utils/logger.ts";

try {
    await connectDatabase();
    logger.info("Connected to MongoDB");

    await once(app.listen(ENV.PORT), "listening");
    logger.info(`Notes API listening on port ${ENV.PORT}`);
} catch (error) {
    logger.error(`Server failed to start: ${error instanceof Error ? error.message : String(error)}`);
    process.exitCode = 1;
    await disconnectDatabase();
}
