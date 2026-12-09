#!/usr/bin/env node
// Runs the backend and frontend dev servers together with prefixed output.
// Ctrl+C stops both. Docker services (DB + chat) are started if not running.
import { spawn, spawnSync } from "node:child_process";
import { existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const isWin = process.platform === "win32";

if (!existsSync(join(root, "backend", ".env")) || !existsSync(join(root, "backend", "node_modules"))) {
  console.error("Run `npm run setup` first.");
  process.exit(1);
}

// Make sure the database and chat containers are up (no-op if they already are).
if (isWin) spawnSync("docker compose up -d", { cwd: join(root, "backend"), stdio: "ignore", shell: true });
else spawnSync("docker", ["compose", "up", "-d"], { cwd: join(root, "backend"), stdio: "ignore" });

const apps = [
  { name: "backend ", color: "\x1b[35m", dir: "backend" },
  { name: "frontend", color: "\x1b[36m", dir: "frontend" },
];

const children = apps.map(({ name, color, dir }) => {
  const opts = { cwd: join(root, dir), env: process.env };
  const child = isWin ? spawn("npm run dev", { ...opts, shell: true }) : spawn("npm", ["run", "dev"], opts);
  const prefix = `${color}[${name}]\x1b[0m `;
  const pipe = (stream, out) => {
    let buf = "";
    stream.on("data", (chunk) => {
      buf += chunk;
      const lines = buf.split(/\r?\n/);
      buf = lines.pop();
      for (const line of lines) out.write(prefix + line + "\n");
    });
  };
  pipe(child.stdout, process.stdout);
  pipe(child.stderr, process.stderr);
  child.on("exit", (code) => {
    console.log(`${prefix}exited with code ${code}`);
    shutdown(code ?? 0);
  });
  return child;
});

let stopping = false;
function shutdown(code) {
  if (stopping) return;
  stopping = true;
  for (const child of children) {
    if (child.exitCode !== null) continue;
    if (isWin) spawnSync("taskkill", ["/pid", String(child.pid), "/T", "/F"], { stdio: "ignore" });
    else child.kill("SIGINT");
  }
  process.exit(code);
}
process.on("SIGINT", () => shutdown(0));
process.on("SIGTERM", () => shutdown(0));
