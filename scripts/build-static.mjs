// Builds the plain-HTML copy of the site (out/) for shared hosting such as GoDaddy.
// The admin panel needs a server, so it is set aside for this build and put back after.
import { execSync } from "node:child_process";
import { existsSync, renameSync } from "node:fs";

const aside = [
  ["src/app/admin", ".static-aside-admin"],
  ["src/app/api", ".static-aside-api"],
];
const moved = [];
try {
  for (const [from, to] of aside) if (existsSync(from)) { renameSync(from, to); moved.push([from, to]); }
  execSync("next build", { stdio: "inherit", env: { ...process.env, STATIC_EXPORT: "1" } });
} finally {
  for (const [from, to] of moved) renameSync(to, from);
}
