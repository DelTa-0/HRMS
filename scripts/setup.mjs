#!/usr/bin/env node
// One-time setup for a fresh clone:
//   1. checks Node and Docker
//   2. installs backend + frontend dependencies
//   3. creates backend/.env with generated secrets (keeps any existing values)
//   4. starts PostgreSQL + Tinode chat in Docker
//   5. runs database migrations and seeds the first HR admin
// Safe to run again: it never overwrites existing .env values or data.
import { spawnSync } from "node:child_process";
import { randomBytes, createHmac } from "node:crypto";
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const backend = join(root, "backend");
const frontend = join(root, "frontend");
const envPath = join(backend, ".env");
const examplePath = join(backend, ".env.example");

const step = (msg) => console.log(`\n\x1b[36m==> ${msg}\x1b[0m`);
const fail = (msg) => {
  console.error(`\n\x1b[31mSetup failed: ${msg}\x1b[0m`);
  process.exit(1);
};

// On Windows, npm/docker are .cmd shims that need a shell; pass one command string
// (all arguments here are fixed literals) to avoid Node's DEP0190 warning.
const isWin = process.platform === "win32";
const sh = (cmd, args, opts) =>
  isWin ? spawnSync([cmd, ...args].join(" "), { shell: true, ...opts }) : spawnSync(cmd, args, opts);

function run(cmd, args, opts = {}) {
  return sh(cmd, args, { stdio: "inherit", ...opts }).status === 0;
}

function quiet(cmd, args) {
  const res = sh(cmd, args, { encoding: "utf8" });
  return res.status === 0 ? res.stdout.trim() : null;
}

// ---------------------------------------------------------------- prerequisites
step("Checking prerequisites");
const nodeMajor = Number(process.versions.node.split(".")[0]);
if (nodeMajor < 22) fail(`Node.js 22 or newer is required (found ${process.versions.node}).`);
console.log(`Node.js ${process.versions.node}`);
const dockerVersion = quiet("docker", ["version", "--format", isWin ? '"{{.Server.Version}}"' : "{{.Server.Version}}"]);
if (!dockerVersion) fail("Docker is not running. Install Docker Desktop, start it, and run `npm run setup` again.");
console.log(`Docker ${dockerVersion}`);

// ---------------------------------------------------------------- dependencies
for (const [name, dir] of [["backend", backend], ["frontend", frontend]]) {
  step(`Installing ${name} dependencies`);
  if (!run("npm", ["ci", "--no-audit", "--no-fund"], { cwd: dir })) {
    console.log("npm ci failed, falling back to npm install");
    if (!run("npm", ["install", "--no-audit", "--no-fund"], { cwd: dir })) fail(`npm install failed in ${name}/`);
  }
}

// ---------------------------------------------------------------- backend/.env
step("Preparing backend/.env");
const b64 = (n) => randomBytes(n).toString("base64");
const token = (n) => randomBytes(n).toString("base64url");

// Same algorithm as Tinode's keygen: [1:version][4:appid][2:sequence][1:isRoot][16:HMAC-MD5]
function tinodeApiKey(saltB64) {
  const data = Buffer.alloc(24);
  data[0] = 1;
  data.writeUInt32LE(0, 1);
  data.writeUInt16LE(1, 5);
  data[7] = 0;
  createHmac("md5", Buffer.from(saltB64, "base64")).update(data.subarray(0, 8)).digest().copy(data, 8);
  return data.toString("base64url");
}

const parseEnv = (text) =>
  Object.fromEntries(
    text
      .split(/\r?\n/)
      .map((l) => l.match(/^\s*([A-Za-z_][A-Za-z0-9_]*)\s*=(.*)$/))
      .filter(Boolean)
      .map((m) => [m[1], m[2].trim()]),
  );

const exampleText = readFileSync(examplePath, "utf8");
const existingText = existsSync(envPath) ? readFileSync(envPath, "utf8") : null;
const current = existingText ? parseEnv(existingText) : {};
const salt = current.TINODE_API_KEY_SALT || b64(32);
const generators = {
  JWT_SECRET: () => token(48),
  DB_PASSWORD: () => token(24),
  SEED_ADMIN_PASSWORD: () => `Admin-${token(9)}`,
  TINODE_API_KEY_SALT: () => salt,
  TINODE_API_KEY: () => tinodeApiKey(salt),
  TINODE_PASSWORD_SECRET: () => randomBytes(32).toString("hex"),
  TINODE_AUTH_TOKEN_KEY: () => b64(32),
  TINODE_UID_ENCRYPTION_KEY: () => b64(16),
  TINODE_DB_PASSWORD: () => token(24),
};
const resolve = (key, exampleValue) =>
  exampleValue === "<generated>" ? (generators[key] ? generators[key]() : token(24)) : exampleValue;

if (!existingText) {
  const out = exampleText.replace(/^([A-Za-z_][A-Za-z0-9_]*)=(.*)$/gm, (_, k, v) => `${k}=${resolve(k, v.trim())}`);
  writeFileSync(envPath, out);
  console.log("Created backend/.env with freshly generated secrets.");
} else {
  // Keep everything the developer already has; only append keys that are missing.
  const missing = Object.entries(parseEnv(exampleText)).filter(([k]) => !(k in current));
  if (missing.length) {
    const lines = missing.map(([k, v]) => `${k}=${resolve(k, v)}`);
    writeFileSync(envPath, existingText.replace(/\s*$/, "\n") + "\n# Added by npm run setup\n" + lines.join("\n") + "\n");
    console.log(`Added missing keys to backend/.env: ${missing.map(([k]) => k).join(", ")}`);
  } else {
    console.log("backend/.env already complete, left unchanged.");
  }
}
const env = parseEnv(readFileSync(envPath, "utf8"));

// ---------------------------------------------------------------- docker services
step("Starting PostgreSQL and Tinode chat (Docker)");
if (!run("docker", ["compose", "up", "-d", "--wait"], { cwd: backend })) {
  fail("docker compose could not start the services. Check the output above (is a port already in use?).");
}

// ---------------------------------------------------------------- database
step("Running database migrations");
if (!run("npm", ["run", "db:migrate"], { cwd: backend })) fail("migrations failed (see output above).");

step("Seeding initial data");
if (!run("npm", ["run", "db:seed"], { cwd: backend })) fail("seeding failed (see output above).");

// ---------------------------------------------------------------- done
console.log(`
\x1b[32mSetup complete.\x1b[0m

  Start the app:   npm run dev
  Frontend:        http://localhost:5173
  Backend API:     http://localhost:${env.PORT || 3000}/api/v1
  Chat (Tinode):   ${env.TINODE_URL || "http://localhost:6060"}

  On a freshly created database, log in as the seeded HR admin:
    email:    ${env.SEED_ADMIN_EMAIL}
    password: see SEED_ADMIN_PASSWORD in backend/.env
  (An existing database keeps its own users; the seeder doesn't touch it.)
`);
