import express from "express";
import type { ErrorRequestHandler } from "express";
import morgan from "morgan";
import { notes } from "./routes/notes.ts";
import { logger } from "./utils/logger.ts";

export const app = express();

app.use(morgan(":method :url :status :response-time ms", {
    stream: { write: (message) => logger.http(message.trimEnd()) },
}));
app.use(express.json());

app.get('/api/health', (_req, res) => {
    res.status(200).json({ status: "ok" });
});

app.use("/api/notes", notes);

app.get("/hello", (_req, res) => {
    res.status(200).json({ message: "Hello, world!" });
});

app.use((_req, res) => {
    res.status(404).json({ error: "Route not found" });
});

const handleError: ErrorRequestHandler = (error: unknown, _req, res, next) => {
    if (res.headersSent) {
        next(error);
        return;
    }
    if (error instanceof Error && "status" in error && typeof error.status === "number"
        && Number.isInteger(error.status) && error.status >= 400 && error.status < 500) {
        res.status(error.status).json({ error: error.message });
        return;
    }

    logger.error(error instanceof Error ? (error.stack ?? error.message) : String(error));
    res.status(500).json({ error: "Internal server error" });
};

app.use(handleError);
