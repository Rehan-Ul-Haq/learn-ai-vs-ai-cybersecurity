// Adds what is in the plan but not yet in NetBox. It never changes or deletes anything, so it is safe to run again.
import { create, list, type Row } from "./netbox.ts";
import { findOverlaps } from "./overlap.ts";
import { readPlanFiles } from "./plan.ts";

const plan = readPlanFiles();
const overlaps = findOverlaps(plan.prefixes.filter((p) => p.status === "active").map((p) => p.prefix));
if (overlaps.length > 0) throw new Error(`The plan has overlaps, so nothing was loaded: ${overlaps.join("; ")}`);
console.log(`In the plan: ${plan.sites.length} sites, ${plan.roles.length} roles, ${plan.vlans.length} VLANs, ${plan.prefixes.length} prefixes, no overlaps.`);
if (process.argv.includes("--dry-run")) process.exit(0);

async function addMissing(path: string, label: string, keyOf: (row: Row) => string, wanted: Map<string, object>): Promise<Row[]> {
  const existing = new Set((await list(path)).map(keyOf));
  const missing = [...wanted].filter(([key]) => !existing.has(key)).map(([, item]) => item);
  await create(path, missing);
  console.log(`${label}: ${missing.length} added, ${wanted.size - missing.length} already there.`);
  return list(path);
}
const idIn = (rows: Row[], keyOf: (row: Row) => string) => new Map(rows.map((row) => [keyOf(row), row.id]));
const byName = (row: Row) => String(row["name"]);
const vlanKey = (row: Row) => `${(row["site"] as { name: string } | null)?.name}/${row["vid"]}`;

const sites = idIn(
  await addMissing("dcim/sites/", "Sites", byName, new Map(plan.sites.map((s) => [s.name, { ...s, status: "active" }]))),
  byName,
);
const roles = idIn(
  await addMissing("ipam/roles/", "Roles", byName, new Map(plan.roles.map((name) => [name, { name, slug: name.toLowerCase().replaceAll(" ", "-") }]))),
  byName,
);
const vlans = idIn(
  await addMissing("ipam/vlans/", "VLANs", vlanKey,
    new Map(plan.vlans.map((v) => [`${v.site}/${v.vid}`, { site: sites.get(v.site), vid: v.vid, name: v.name, role: roles.get(v.name), status: "active" }]))),
  vlanKey,
);
await addMissing("ipam/prefixes/", "Prefixes", (row) => String(row["prefix"]),
  new Map(plan.prefixes.map((p) => [p.prefix, {
    prefix: p.prefix,
    status: p.status,
    description: p.description,
    ...(p.site && { scope_type: "dcim.site", scope_id: sites.get(p.site) }),
    ...(p.role && { role: roles.get(p.role) }),
    ...(p.vid && { vlan: vlans.get(`${p.site}/${p.vid}`) }),
  }])));
