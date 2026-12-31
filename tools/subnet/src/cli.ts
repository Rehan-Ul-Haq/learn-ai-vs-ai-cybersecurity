// One subnet: show its values. Two or more: say whether one route covers them.
import { subnet, summarise } from "./subnet.ts";

const cidrs = process.argv.slice(2);
if (cidrs.length === 0) {
  console.error("Usage: npm run calc -- <address/prefix> [more subnets to summarise]");
  process.exit(1);
}
try {
  if (cidrs.length === 1) console.table(subnet(cidrs[0]!));
  else {
    const result = summarise(cidrs);
    console.log(result.ok ? `One route covers them: ${result.route}` : `No single route: ${result.reason}`);
  }
} catch (error) {
  console.error(error instanceof Error ? error.message : error);
  process.exit(1);
}
