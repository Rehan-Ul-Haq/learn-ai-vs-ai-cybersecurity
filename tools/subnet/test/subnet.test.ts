import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { subnet, summarise } from "../src/subnet.ts";
import { handAnswers } from "./hand-answers.ts";

describe("the learner's hand answers", () => {
  it.each(handAnswers)("$input", ({ input, answer }) => {
    expect(subnet(input)).toMatchObject(answer);
  });
});

describe("the address plan", () => {
  const file = new URL("../../../step-02-address-plan-and-subnetting/plan-ipv4.md", import.meta.url);
  const rows = readFileSync(file, "utf8")
    .split("\n")
    .map((line) => line.split("|").map((cell) => cell.trim().replaceAll("`", "")))
    .filter((cells) => cells.length === 8 && /^[\d.]+\/\d+$/.test(cells[2] ?? ""));

  it("has six subnets for each of 41 places, and 40 links", () => {
    expect(rows).toHaveLength(41 * 6 + 40);
  });

  it("agrees with the calculator on every line", () => {
    for (const [, , cidr = "", mask, firstUsable, lastUsable, broadcast] of rows) {
      expect(subnet(cidr)).toMatchObject({ cidr, mask, firstUsable, lastUsable, broadcast });
    }
  });
});

describe("subnet", () => {
  it("finds the subnet of an address in the middle of it", () => {
    expect(subnet("10.66.34.100/26").cidr).toBe("10.66.34.64/26");
  });

  it("works for blocks larger than one third number", () => {
    expect(subnet("10.66.6.0/23")).toMatchObject({ broadcast: "10.66.7.255", usableHosts: 510 });
  });

  it("keeps both addresses of a /31, and the one of a /32", () => {
    expect(subnet("10.66.254.0/31")).toMatchObject({ lastUsable: "10.66.254.1", usableHosts: 2 });
    expect(subnet("10.66.254.0/32").usableHosts).toBe(1);
  });

  it.each(["hello", "10.66.34/26", "10.66.34.64", "10.66.34.64/33", "10.66.34.64/"])("refuses %s", (text) => {
    expect(() => subnet(text)).toThrow();
  });
});

describe("summarise", () => {
  it("joins a real pair, in any order", () => {
    expect(summarise(["10.66.7.0/24", "10.66.6.0/24"])).toEqual({ ok: true, route: "10.66.6.0/23" });
  });

  it("refuses 7 and 8, which are neighbours but not a pair", () => {
    expect(summarise(["10.66.7.0/24", "10.66.8.0/24"]).ok).toBe(false);
  });

  it("refuses a gap, an overlap, a size that isn't a power of 2, and an empty list", () => {
    expect(summarise(["10.66.4.0/24", "10.66.6.0/24"]).ok).toBe(false);
    expect(summarise(["10.66.4.0/23", "10.66.5.0/24"]).ok).toBe(false);
    expect(summarise(["10.66.4.0/24", "10.66.5.0/24", "10.66.6.0/24"]).ok).toBe(false);
    expect(summarise([]).ok).toBe(false);
  });
});
