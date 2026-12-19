// Runs every test and checks both built-in packs.  node local/test-all.mjs
import { spawnSync } from "node:child_process";
const run = (args) => { const r = spawnSync("node", args, { encoding: "utf8" }); const out = (r.stdout + r.stderr).trim().split("\n").filter((l) => l && !l.startsWith("  warn")).slice(-2).join(" | "); console.log(`${r.status === 0 ? "ok  " : "FAIL"} ${args.join(" ")}  ${r.status === 0 ? "" : out}`); return r.status; };
let bad = 0;
for (const t of ["test-pack-data", "test-ui", "test-newpack", "test-mukurtu", "test-elan", "test-lift", "test-training"]) bad += run([`local/${t}.mjs`]) ? 1 : 0;
for (const f of ["packs/es-pa", "packs/ms-sg"]) bad += run(["local/check-pack.mjs", f]) ? 1 : 0;
process.exit(bad ? 1 : 0);
