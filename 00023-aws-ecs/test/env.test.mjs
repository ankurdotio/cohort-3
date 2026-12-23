import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { mkdtempSync, rmSync, rmdirSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";

const configUrl = new URL("../dist/config/env.js", import.meta.url);
const settings = {
    PORT: "3000",
    MONGO_URL: "mongodb://127.0.0.1:27017/notes",
    LOG_LEVEL: "http",
};

function readConfig(cwd, env) {
    return spawnSync(process.execPath, ["--input-type=module", "--eval", `
        import { ENV } from ${JSON.stringify(configUrl.href)};
        console.log(JSON.stringify({ ENV, frozen: Object.isFrozen(ENV) }));
    `], { cwd, env, encoding: "utf8" });
}

test("startup configuration rejects missing, blank, and invalid settings", (t) => {
    const cwd = mkdtempSync(join(tmpdir(), "notes-env-"));
    t.after(() => rmdirSync(cwd));

    for (const name of Object.keys(settings)) {
        const env = { ...settings };
        delete env[name];
        const result = readConfig(cwd, env);
        assert.equal(result.status, 1);
        assert.match(result.stderr, new RegExp(`${name} is required`));
    }

    for (const [name, value, message] of [
        ["MONGO_URL", " ", /MONGO_URL is required/],
        ["PORT", "65536", /PORT must be an integer/],
        ["LOG_LEVEL", "verbosee", /LOG_LEVEL must be a valid Winston log level/],
    ]) {
        const result = readConfig(cwd, { ...settings, [name]: value });
        assert.equal(result.status, 1);
        assert.match(result.stderr, message);
    }
});

test("dotenv loads a frozen config without overriding injected variables", (t) => {
    const cwd = mkdtempSync(join(tmpdir(), "notes-env-"));
    const path = join(cwd, ".env");
    t.after(() => {
        rmSync(path, { force: true });
        rmdirSync(cwd);
    });
    writeFileSync(path, Object.entries(settings).map(([name, value]) => `${name}=${value}`).join("\n"));

    const result = readConfig(cwd, { PORT: "4000" });
    assert.equal(result.status, 0, result.stderr);
    assert.deepEqual(JSON.parse(result.stdout), {
        ENV: { ...settings, PORT: 4000 },
        frozen: true,
    });
});
