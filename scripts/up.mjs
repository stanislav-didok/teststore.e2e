// One-command local start: .env -> dependencies -> seed -> dev server.
import { spawn, spawnSync } from "node:child_process";
import { copyFileSync, existsSync, statSync } from "node:fs";
import { connect } from "node:net";
import { fileURLToPath } from "node:url";

process.chdir(fileURLToPath(new URL("..", import.meta.url)));

function fail(message) {
  console.error("\n" + message);
  process.exit(1);
}

// A single command string with shell: true also works with npm.cmd on Windows.
function npm(command) {
  const { status } = spawnSync("npm " + command, {
    shell: true,
    stdio: "inherit",
  });
  if (status !== 0) fail(`Команда "npm ${command}" завершилася з помилкою.`);
}

const [major, minor] = process.versions.node.split(".").map(Number);
if (major < 22 || (major === 22 && minor < 17))
  fail(`Потрібен Node.js 22.17.0 або новіший, зараз ${process.version}.`);

if (!existsSync(".env")) {
  copyFileSync(".env.example", ".env");
  console.log("Створено .env з .env.example");
}
process.loadEnvFile(".env");

const appUrl = new URL(process.env.APP_URL || "http://localhost:3000");
const port = Number(appUrl.port || 3000);

const portBusy = await new Promise((resolve) => {
  const socket = connect({ port, host: appUrl.hostname });
  socket.once("connect", () => {
    socket.destroy();
    resolve(true);
  });
  socket.once("error", () => resolve(false));
});

// Checked before installing: npm ci must not replace a running server's modules.
if (portBusy) {
  const healthy = await fetch(new URL("/api/health", appUrl), {
    signal: AbortSignal.timeout(15000),
  })
    .then(async (response) => (await response.json()).status === "ok")
    .catch(() => false);
  if (!healthy)
    fail(
      `Порт ${port} зайнятий іншим процесом. Звільніть його або змініть порт в APP_URL у .env.`,
    );
  console.log(`LMS уже запущена: ${appUrl.origin}`);
  process.exit(0);
}

// npm writes node_modules/.package-lock.json on every install.
const installed = "node_modules/.package-lock.json";
if (
  !existsSync(installed) ||
  statSync("package-lock.json").mtimeMs > statSync(installed).mtimeMs
)
  npm("ci");

npm("run db:seed");

console.log(`\nLMS: ${appUrl.origin} (зупинити: Ctrl+C)\n`);
const server = spawn(`npm run dev -- --port ${port}`, {
  shell: true,
  stdio: "inherit",
});
server.on("exit", (code) => process.exit(code ?? 0));
