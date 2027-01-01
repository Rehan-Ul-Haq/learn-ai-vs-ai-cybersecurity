// Reads the plan back from NetBox, compares it with the plan files, and saves an export. It changes nothing in NetBox.
import { mkdirSync, writeFileSync } from "node:fs";
import { list } from "./netbox.ts";
import { findOverlaps } from "./overlap.ts";
import { readPlanFiles } from "./plan.ts";

type Named = { name: string } | null;
const rows = (await list("ipam/prefixes/")).map((row) => ({
  prefix: String(row["prefix"]),
  status: (row["status"] as { value: string }).value,
  site: (row["scope"] as Named)?.name ?? null,
  role: (row["role"] as Named)?.name ?? null,
  vlan: (row["vlan"] as { vid: number } | null)?.vid ?? null,
  description: String(row["description"]),
}));

const line = (p: { prefix: string; status: string; site?: string | null; role?: string | null }, vlan?: number | null) =>
  [p.prefix, p.status, p.site ?? "-", p.role ?? "-", vlan ?? "-"].join(" | ");
const inNetBox = new Set(rows.map((r) => line(r, r.vlan)));
const inPlan = new Set(readPlanFiles().prefixes.map((p) => line(p, p.vid)));
const missing = [...inPlan].filter((x) => !inNetBox.has(x));
const extra = [...inNetBox].filter((x) => !inPlan.has(x));
const overlaps = findOverlaps(rows.filter((r) => r.status === "active").map((r) => r.prefix));

const folder = new URL("../../../step-02-address-plan-and-subnetting/evidence/", import.meta.url);
mkdirSync(folder, { recursive: true });
writeFileSync(new URL("netbox-prefixes.json", folder), `${JSON.stringify(rows, null, 1)}\n`);

console.log(`Prefixes in NetBox: ${rows.length}, saved to evidence/netbox-prefixes.json`);
console.log(`In the plan but not in NetBox: ${missing.length}. In NetBox but not in the plan: ${extra.length}. Overlaps: ${overlaps.length}.`);
for (const problem of [...missing, ...extra, ...overlaps].slice(0, 20)) console.log(`  ${problem}`);

const site = process.argv[2];
if (site) console.table(rows.filter((r) => r.site === site).map(({ prefix, role, vlan, status }) => ({ prefix, role, vlan, status })));
if (missing.length + extra.length + overlaps.length > 0) process.exitCode = 1;
