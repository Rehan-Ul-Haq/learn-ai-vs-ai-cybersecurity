import { expect, it } from "vitest";
import { findOverlaps } from "../src/overlap.ts";
import { readPlanFiles } from "../src/plan.ts";

const plan = readPlanFiles();

it("reads every part of the plan", () => {
  expect(plan.sites).toHaveLength(41);
  expect(plan.vlans).toHaveLength(41 * 6);
  expect(plan.prefixes.filter((p) => p.status === "active")).toHaveLength(2 * (41 * 6 + 40));
  expect(plan.prefixes.filter((p) => p.status === "container")).toHaveLength(2 * 41 + 4);
});

it("gives each subnet its site, role and VLAN", () => {
  expect(plan.prefixes).toContainEqual(expect.objectContaining({ prefix: "10.66.34.64/26", site: "Branch 17", role: "Guests", vid: 20 }));
  expect(plan.prefixes).toContainEqual(expect.objectContaining({ prefix: "fd66:0:17:6::/64", site: "Branch 17", role: "ATMs", vid: 60 }));
});

it("finds no overlap in the plan, and finds one when it is there", () => {
  const active = plan.prefixes.filter((p) => p.status === "active").map((p) => p.prefix);
  expect(findOverlaps(active)).toEqual([]);
  expect(findOverlaps([...active, "10.66.34.96/27"])).toHaveLength(1);
  expect(findOverlaps([...active, "fd66:0:17::/48"]).length).toBeGreaterThan(0);
});
