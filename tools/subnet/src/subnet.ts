// An IPv4 address is one number of 32 bits, written as four numbers from 0 to 255.
// Everything below works on that one number, so it is right for every prefix, not only /24 to /32.

export type Subnet = {
  cidr: string;
  mask: string;
  network: string;
  firstUsable: string;
  lastUsable: string;
  broadcast: string;
  usableHosts: number;
};

export type Summary = { ok: true; route: string } | { ok: false; reason: string };

const ALL_ADDRESSES = 2 ** 32;

function toNumber(address: string): number {
  const parts = address.split(".");
  if (parts.length !== 4) throw new Error(`Not an IPv4 address: ${address}`);
  return parts.reduce((total, part) => {
    if (!/^\d{1,3}$/.test(part) || Number(part) > 255) throw new Error(`Not an IPv4 address: ${address}`);
    return total * 256 + Number(part);
  }, 0);
}

function toAddress(value: number): string {
  return [2 ** 24, 2 ** 16, 2 ** 8, 1].map((unit) => Math.floor(value / unit) % 256).join(".");
}

function parse(cidr: string): { start: number; size: number; prefix: number } {
  const [address, prefixText, ...rest] = cidr.trim().split("/");
  if (!address || !prefixText || rest.length > 0 || !/^\d{1,2}$/.test(prefixText) || Number(prefixText) > 32) {
    throw new Error(`Write a subnet as address/prefix, with a prefix from 0 to 32: ${cidr}`);
  }
  const prefix = Number(prefixText);
  // Steps 1 and 2 of the method: 32 minus the prefix, then 2 to that power.
  const size = 2 ** (32 - prefix);
  const value = toNumber(address);
  // A subnet starts at a multiple of its size, so any address inside it leads back to its start.
  return { start: value - (value % size), size, prefix };
}

export function subnet(cidr: string): Subnet {
  const { start, size, prefix } = parse(cidr);
  const broadcast = start + size - 1;
  // A /31 (a link between two routers, RFC 3021) and a /32 (one address) have no network or broadcast address to leave out.
  const small = prefix >= 31;
  return {
    cidr: `${toAddress(start)}/${prefix}`,
    mask: toAddress(ALL_ADDRESSES - size),
    network: toAddress(start),
    firstUsable: toAddress(small ? start : start + 1),
    lastUsable: toAddress(small ? broadcast : broadcast - 1),
    broadcast: toAddress(broadcast),
    usableHosts: small ? size : size - 2,
  };
}

// Can one route cover exactly these subnets, and nothing else?
export function summarise(cidrs: string[]): Summary {
  const blocks = cidrs.map(parse).sort((a, b) => a.start - b.start);
  const first = blocks[0];
  if (!first) return { ok: false, reason: "The list is empty." };

  let next = first.start;
  for (const block of blocks) {
    if (block.start < next) return { ok: false, reason: `Two subnets overlap at ${toAddress(block.start)}.` };
    if (block.start > next) return { ok: false, reason: `There is a gap at ${toAddress(next)}.` };
    next = block.start + block.size;
  }

  const size = next - first.start;
  const bits = Math.log2(size);
  if (!Number.isInteger(bits)) return { ok: false, reason: `${size} addresses together is not a power of 2.` };
  if (first.start % size !== 0) {
    return { ok: false, reason: `A block of ${size} addresses can't start at ${toAddress(first.start)}.` };
  }
  return { ok: true, route: `${toAddress(first.start)}/${32 - bits}` };
}
