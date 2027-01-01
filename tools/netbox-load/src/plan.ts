// Reads the two plan files. They are the input, so the loader holds no addresses of its own.
import { readFileSync } from "node:fs";

export type Site = { name: string; slug: string };
export type Vlan = { site: string; vid: number; name: string };
export type Prefix = {
  prefix: string;
  status: "active" | "container"; // a container only groups smaller prefixes, such as a summary route
  site?: string;
  role?: string;
  vid?: number;
  description: string;
};
export type Plan = { sites: Site[]; roles: string[]; vlans: Vlan[]; prefixes: Prefix[] };

const LINK = "Router link";
const isPrefix = (text: string) => /^[0-9a-f.:]+\/\d+$/.test(text);
const cellsOf = (line: string) =>
  line.startsWith("|") ? line.split("|").slice(1, -1).map((cell) => cell.trim().replaceAll("`", "")) : [];

export function readPlan(v4Text: string, v6Text: string): Plan {
  const vids = new Map<string, number>();
  const sites: Site[] = [];
  const vlans: Vlan[] = [];
  const prefixes: Prefix[] = [];
  const container = (prefix: string, description: string, site?: string) =>
    prefixes.push({ prefix, status: "container", description, ...(site && { site }) });

  const addSubnet = (site: string, role: string, prefix: string) => {
    const vid = vids.get(role);
    if (vid === undefined) throw new Error(`No VLAN number for ${role}`);
    prefixes.push({ prefix, status: "active", site, role, vid, description: `${site}, ${role}` });
  };
  const addLink = (branch: string, prefix: string) =>
    prefixes.push({ prefix, status: "active", role: LINK, description: `Link from Head office to ${branch}` });

  container("10.66.0.0/16", "All of Valmora, IPv4");
  container("fd66::/32", "All of Valmora, IPv6");
  container("10.66.254.0/23", "Links between routers, IPv4");
  container("fd66:0:254::/48", "Links between routers, IPv6");

  let site = "";
  for (const line of v4Text.split("\n")) {
    const heading = /^### (Head office|Branch \d+)$/.exec(line);
    if (heading?.[1]) {
      site = heading[1];
      sites.push({ name: site, slug: site.toLowerCase().replace(" ", "-") });
    }
    const summary = /Summary route: `([^`]+)`/.exec(line);
    if (summary?.[1]) container(summary[1], `${site}, summary route`, site);

    const [first = "", second = "", ...rest] = cellsOf(line);
    if (rest.length === 0 && /^\d+$/.test(second)) vids.set(first, Number(second));
    if (rest.length === 4 && isPrefix(second)) {
      if (first.startsWith("Branch ")) addLink(first, second);
      else addSubnet(site, first, second);
    }
  }

  const roles = [...vids.keys()];
  for (const { name } of sites) for (const role of roles) vlans.push({ site: name, vid: vids.get(role)!, name: role });

  let columns: string[] = [];
  for (const line of v6Text.split("\n")) {
    const [first = "", ...rest] = cellsOf(line);
    if (first === "Site") columns = rest.slice(1);
    if (!/^(Head office|Branch \d+)$/.test(first) || !rest.every(isPrefix)) continue;
    const [summary = "", ...subnets] = rest;
    if (subnets.length === 0) addLink(first, summary);
    else {
      container(summary, `${first}, summary route`, first);
      subnets.forEach((prefix, index) => addSubnet(first, columns[index] ?? "", prefix));
    }
  }
  return { sites, roles: [...roles, LINK], vlans, prefixes };
}

export function readPlanFiles(): Plan {
  const read = (name: string) =>
    readFileSync(new URL(`../../../step-02-address-plan-and-subnetting/${name}`, import.meta.url), "utf8");
  return readPlan(read("plan-ipv4.md"), read("plan-ipv6.md"));
}
